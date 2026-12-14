import { z } from "zod";
import { isValidTime } from "./time";

const requiredText = (label: string) =>
  z.string().trim().min(1, `${label} is required`);
const timeField = z.string().refine(isValidTime, "Enter a valid time");

export const shootDayFormSchema = z.object({
  date: requiredText("Date"),
  location: requiredText("Location"),
  generalCall: timeField,
});

export const sceneFormSchema = z.object({
  sceneNumber: requiredText("Scene number"),
  description: requiredText("Description"),
  time: timeField,
});

export const castFormSchema = z.object({
  name: requiredText("Name"),
  character: requiredText("Character"),
  callTime: timeField,
});

export type ShootDayFormValues = z.infer<typeof shootDayFormSchema>;
export type SceneFormValues = z.infer<typeof sceneFormSchema>;
export type CastFormValues = z.infer<typeof castFormSchema>;

// Used when loading from localStorage (checks the SHAPE only; the top-level fields may be empty strings on a brand-new sheet)
export const storedSheetSchema = z.object({
  date: z.string(),
  location: z.string(),
  generalCall: z.string(),
  scenes: z.array(sceneFormSchema.extend({ id: z.string() })),
  cast: z.array(castFormSchema.extend({ id: z.string() })),
});
