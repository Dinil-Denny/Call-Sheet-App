import type { CallSheet } from "@/types";
import { storedSheetsSchema } from "./schema";

const STORAGE_KEY = "callSheetData";

export function loadSheets(): CallSheet[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const result = storedSheetsSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : [];
  } catch {
    return []; // broken JSON or blocked storage
  }
}

export function saveSheets(sheets: CallSheet[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sheets));
  } catch {
    // storage full or disabled: the app still works for this session
  }
}
