"use client";
import React, { useEffect, useState } from "react";
import ReactQueryProvider from "@/providers/react-query-provider";
import { ActiveThemeProvider } from "@/components/active-theme";
import { STORAGE_KEYS } from "@/constants/storage-key";
import usePageLogger from "@/hooks/usePageLogger";
import { useActivityStore } from "@/store";
import { loadDB } from "@/api/mock/db";
import { usePathname } from "next/navigation";

export default function Providers({
  activeThemeValue,
  children,
}: {
  activeThemeValue: string;
  children: React.ReactNode;
}) {
  const store = useActivityStore();
  const pathName = usePathname();
  const [email, setEmail] = useState("");
  usePageLogger(email);
  useEffect(() => {
    store.initFromLocalStorage();

    const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER)!);
    setEmail(user?.email);
  }, [pathName]);
  useEffect(() => {
    loadDB();
  }, []);
  return (
    <ReactQueryProvider>
      <ActiveThemeProvider initialTheme={activeThemeValue}>
        {children}
      </ActiveThemeProvider>
    </ReactQueryProvider>
  );
}
