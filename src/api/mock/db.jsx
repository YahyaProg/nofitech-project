'use client'

import { STORAGE_KEYS } from "@/constants/storage-key";

export const DB = {
  users: []
}

export function loadDB() {
  if (typeof window === "undefined") return;

  const data = localStorage.getItem(STORAGE_KEYS.REGISTERED);
  DB.users = data ? JSON.parse(data) : [];
}

export function saveDB() {
  localStorage.setItem(
    STORAGE_KEYS.REGISTERED,
    JSON.stringify(DB.users)
  );
}