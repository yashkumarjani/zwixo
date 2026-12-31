"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import Loader from "./Loader";

export default function LoaderWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoaderVisible, setIsLoaderVisible] = useState(() => pathname === "/");

  useEffect(() => {
    if (!isLoaderVisible && typeof window !== "undefined") {
      (window as unknown as { __zwixo_loader_done?: boolean }).__zwixo_loader_done = true;
      window.dispatchEvent(new Event("zwixo_loader_completed"));
    }
  }, [isLoaderVisible]);

  const handleLoaderComplete = () => {
    setIsLoaderVisible(false);
    if (typeof window !== "undefined") {
      (window as unknown as { __zwixo_loader_done?: boolean }).__zwixo_loader_done = true;
      window.dispatchEvent(new Event("zwixo_loader_completed"));
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoaderVisible && (
          <Loader onComplete={handleLoaderComplete} />
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
