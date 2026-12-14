import { useState, useEffect } from "react";
import type { CallSheet, Scene, CastMember } from "@/types";
import { loadSheet, saveSheet } from "@/lib/storage";

type ShootDay = Pick<CallSheet, "date" | "location" | "generalCall">;

export function useCallSheet() {
  const [sheet, setSheet] = useState<CallSheet>(loadSheet);
  //save whenever the sheet changes
  useEffect(() => {
    saveSheet(sheet);
  }, [sheet]);

  const updateShootDay = (details: ShootDay) =>
    setSheet((prev) => ({ ...prev, ...details }));

  const addScene = (scene: Omit<Scene, "id">) =>
    setSheet((prev) => ({
      ...prev,
      scenes: [...prev.scenes, { ...scene, id: crypto.randomUUID() }],
    }));

  const updateScene = (id: string, changes: Omit<Scene, "id">) =>
    setSheet((prev) => ({
      ...prev,
      scenes: prev.scenes.map((s) => (s.id === id ? { ...s, ...changes } : s)),
    }));

  const removeScene = (id: string) =>
    setSheet((prev) => ({
      ...prev,
      scenes: prev.scenes.filter((s) => s.id !== id),
    }));

  const addCast = (castMember: Omit<CastMember, "id">) =>
    setSheet((prev) => ({
      ...prev,
      cast: [...prev.cast, { ...castMember, id: crypto.randomUUID() }],
    }));

  const updateCast = (id: string, changes: Omit<CastMember, "id">) =>
    setSheet((prev) => ({
      ...prev,
      cast: prev.cast.map((c) => (c.id === id ? { ...c, ...changes } : c)),
    }));

  const removeCast = (id: string) =>
    setSheet((prev) => ({
      ...prev,
      cast: prev.cast.filter((c) => c.id !== id),
    }));

  return {
    sheet,
    updateShootDay,
    addScene,
    updateScene,
    removeScene,
    addCast,
    updateCast,
    removeCast,
  };
}
