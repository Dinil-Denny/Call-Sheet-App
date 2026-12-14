import { z } from "zod";
import { isValidTime } from "./time";

const requiredText = (label: string) =>
  z.string().trim().min(1, `${label} is required`);
const noNumbersText = (label: string) =>
  requiredText(label).refine(
    (value) => !/\d/.test(value),
    `${label} cannot contain numbers`,
  );
const timeField = z.string().refine(isValidTime, "Enter a valid time");

const sceneSchema = z.object({
  sceneNumber: requiredText("Scene number"),
  description: requiredText("Description"),
  time: timeField,
});

const castSchema = z.object({
  name: requiredText("Name"),
  character: requiredText("Character"),
  callTime: timeField,
});

// Form-only cast rules: disallow digits in actor and character names without
// breaking storedSheetsSchema for any legacy sheets already in localStorage.
const formCastSchema = z.object({
  name: noNumbersText("Actor name"),
  character: noNumbersText("Character"),
  callTime: timeField,
});

// Base shape: no date-range or form-only rules. Used for the stored data.
export const callSheetBaseSchema  = z.object({
  date: requiredText("Date"),
  location: requiredText("Location"),
  generalCall: timeField,
  scenes: z.array(sceneSchema),
  cast: z.array(castSchema),
});

export type CallSheetFormValues = z.infer<typeof callSheetBaseSchema>;

// Form schema: same shape, plus form-only rules (no past dates, one sheet per
// date, and no numbers in cast actor/character names).
export const createCallSheetFormSchema = (
  minDate: string,
  takenDates: string[] = [],
) =>
  callSheetBaseSchema.extend({
    date: requiredText('Date')
      .refine(
        (value) => value >= minDate, // ISO dates compare correctly as strings
        'Date cannot be in the past',
      )
      .refine(
        (value) => !takenDates.includes(value),
        'A call sheet already exists for this date',
      ),
    cast: z.array(formCastSchema),
  });

// Stored sheets: base shape plus id (old past-dated sheets still load fine)
export const storedSheetsSchema = z.array(callSheetBaseSchema.extend({ id: z.string() }));
