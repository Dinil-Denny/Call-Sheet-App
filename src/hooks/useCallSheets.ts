import { useEffect, useState } from "react";
import type { CallSheet } from "@/types";
import type { CallSheetFormValues } from "@/lib/schema";
import { loadSheets, saveSheets } from "@/lib/storage";

export function useCallSheets() {
  const [sheets, setSheets] = useState<CallSheet[]>(loadSheets);
  useEffect(() => {
    saveSheets(sheets);
  }, [sheets]);

  const addSheet = (values: CallSheetFormValues) =>
    setSheets((prev) => [...prev, { ...values, id: crypto.randomUUID() }]);

  const updateSheet = (id: string, values: CallSheetFormValues) =>
    setSheets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...values } : s)),
    );

  const deleteSheet = (id: string) =>
    setSheets((prev) => prev.filter((s) => s.id !== id));

  return { sheets, addSheet, updateSheet, deleteSheet };
}
