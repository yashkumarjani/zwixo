// FILE: app/api/members/route.ts
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import type { MemberFormInput, MemberRecord } from "../../../types";
import {
  getTodayIsoDate,
  normalizeWhatsAppKey,
  validateMemberInput,
} from "../../../lib/members";
import {
  isLocalDevAllowed,
  readMembersFromDisk,
  writeMembersToDisk,
} from "../../../lib/membersFileStore";

function devForbiddenResponse() {
  return NextResponse.json(
    { error: "Private members API is disabled outside local development." },
    { status: 403 }
  );
}

/** Lists all members stored in the local git-ignored JSON file. */
export async function GET() {
  if (!isLocalDevAllowed()) return devForbiddenResponse();

  try {
    const members = await readMembersFromDisk();
    return NextResponse.json({ members });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to read members.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** Adds a single member or imports a JSON backup array into data/members.json. */
export async function POST(request: Request) {
  if (!isLocalDevAllowed()) return devForbiddenResponse();

  try {
    const body = (await request.json()) as
      | ({ action: "import"; mode?: "merge" | "replace"; members: unknown[] })
      | Partial<MemberFormInput>;

    const existing = await readMembersFromDisk();

    if ("action" in body && body.action === "import") {
      if (!Array.isArray(body.members)) {
        return NextResponse.json(
          { error: "Import payload must contain a members array." },
          { status: 400 }
        );
      }

      const baseList = body.mode === "replace" ? [] : [...existing];
      const seenKeys = new Set(baseList.map((m) => normalizeWhatsAppKey(m.whatsapp)));
      let importedCount = 0;
      let skippedCount = 0;

      for (const rawItem of body.members) {
        if (!rawItem || typeof rawItem !== "object") {
          skippedCount += 1;
          continue;
        }
        const item = rawItem as Partial<MemberRecord>;
        const validation = validateMemberInput(item);
        if (!validation.valid || !validation.cleaned) {
          skippedCount += 1;
          continue;
        }

        const key = normalizeWhatsAppKey(validation.cleaned.whatsapp);
        if (seenKeys.has(key)) {
          skippedCount += 1;
          continue;
        }

        seenKeys.add(key);
        const now = new Date().toISOString();
        baseList.unshift({
          id: typeof item.id === "string" && item.id.trim() ? item.id.trim() : randomUUID(),
          ...validation.cleaned,
          joinedAt: validation.cleaned.joinedAt || getTodayIsoDate(),
          createdAt: typeof item.createdAt === "string" ? item.createdAt : now,
          updatedAt: now,
        });
        importedCount += 1;
      }

      await writeMembersToDisk(baseList);
      return NextResponse.json({
        members: baseList,
        importedCount,
        skippedCount,
      });
    }

    const validation = validateMemberInput(body as Partial<MemberFormInput>);
    if (!validation.valid || !validation.cleaned) {
      return NextResponse.json(
        { error: "Please check the form fields.", fieldErrors: validation.errors },
        { status: 400 }
      );
    }

    const incomingKey = normalizeWhatsAppKey(validation.cleaned.whatsapp);
    const duplicate = existing.find(
      (m) => normalizeWhatsAppKey(m.whatsapp) === incomingKey
    );
    if (duplicate) {
      return NextResponse.json(
        {
          error: `This WhatsApp number is already registered under ${duplicate.firstName} ${duplicate.lastName}.`,
          fieldErrors: {
            whatsapp: `Already registered (${duplicate.firstName} ${duplicate.lastName}).`,
          },
        },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const newMember: MemberRecord = {
      id: randomUUID(),
      ...validation.cleaned,
      createdAt: now,
      updatedAt: now,
    };

    const updated = [newMember, ...existing];
    await writeMembersToDisk(updated);

    return NextResponse.json({ member: newMember, members: updated }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to save member.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** Updates an existing member record by id in data/members.json. */
export async function PUT(request: Request) {
  if (!isLocalDevAllowed()) return devForbiddenResponse();

  try {
    const body = (await request.json()) as Partial<MemberFormInput> & { id?: string };
    const id = (body.id ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "Member id is required." }, { status: 400 });
    }

    const existing = await readMembersFromDisk();
    const index = existing.findIndex((m) => m.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Member not found." }, { status: 404 });
    }

    const validation = validateMemberInput(body);
    if (!validation.valid || !validation.cleaned) {
      return NextResponse.json(
        { error: "Please check the form fields.", fieldErrors: validation.errors },
        { status: 400 }
      );
    }

    const incomingKey = normalizeWhatsAppKey(validation.cleaned.whatsapp);
    const duplicate = existing.find(
      (m) => m.id !== id && normalizeWhatsAppKey(m.whatsapp) === incomingKey
    );
    if (duplicate) {
      return NextResponse.json(
        {
          error: `This WhatsApp number is already used by ${duplicate.firstName} ${duplicate.lastName}.`,
          fieldErrors: {
            whatsapp: `Already registered (${duplicate.firstName} ${duplicate.lastName}).`,
          },
        },
        { status: 409 }
      );
    }

    const updatedMember: MemberRecord = {
      id: existing[index].id,
      ...validation.cleaned,
      createdAt: existing[index].createdAt,
      updatedAt: new Date().toISOString(),
    };

    const updated = [...existing];
    updated[index] = updatedMember;
    await writeMembersToDisk(updated);

    return NextResponse.json({ member: updatedMember, members: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update member.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** Deletes a member record by id from data/members.json. */
export async function DELETE(request: Request) {
  if (!isLocalDevAllowed()) return devForbiddenResponse();

  try {
    const url = new URL(request.url);
    let id = url.searchParams.get("id")?.trim() ?? "";

    if (!id) {
      const body = (await request.json().catch(() => null)) as { id?: string } | null;
      id = body?.id?.trim() ?? "";
    }

    if (!id) {
      return NextResponse.json({ error: "Member id is required." }, { status: 400 });
    }

    const existing = await readMembersFromDisk();
    const filtered = existing.filter((m) => m.id !== id);
    if (filtered.length === existing.length) {
      return NextResponse.json({ error: "Member not found." }, { status: 404 });
    }

    await writeMembersToDisk(filtered);
    return NextResponse.json({ members: filtered });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete member.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
