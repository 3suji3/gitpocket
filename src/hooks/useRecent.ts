import { useState } from "react";

export type RecentItem = {
  type: "git" | "error";
  id: string;
  title: string;
  at: number;
};

const KEY = "gitpocket_recent";
const MAX = 6;

function load(): RecentItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function save(items: RecentItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
}

export function useRecent() {
  const [recent, setRecent] = useState<RecentItem[]>(load);

  const addRecent = (item: Omit<RecentItem, "at">) => {
    setRecent((prev) => {
      const filtered = prev.filter((r) => !(r.type === item.type && r.id === item.id));
      const next = [{ ...item, at: Date.now() }, ...filtered].slice(0, MAX);
      save(next);
      return next;
    });
  };

  const clearRecent = () => {
    setRecent([]);
    save([]);
  };

  return { recent, addRecent, clearRecent };
}
