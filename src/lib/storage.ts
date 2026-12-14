import type { CallSheet } from "@/types";
import { storedSheetSchema } from "./schema";

const STORAGE_KEY = "callSheetData";

export const createEmptySheet = (): CallSheet => ({
  date: "",
  location: "",
  generalCall: "",
  scenes: [],
  cast: [],
});

export function loadSheet(): CallSheet {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptySheet();
    const result = storedSheetSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : createEmptySheet();
  } catch {
    return createEmptySheet();
  }
}

export function saveSheet(sheet: CallSheet): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sheet));
  } catch {
    // storage full or disabled (private mode): the app still works for this session
  }
}
