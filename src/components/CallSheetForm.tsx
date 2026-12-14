//This one file handles both create and edit.
import type { ReactNode } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type { CallSheet } from '@/types';
import { createCallSheetFormSchema, type CallSheetFormValues } from '@/lib/schema';
import { todayISO } from '@/lib/time';

interface CallSheetFormProps {
  initial?: CallSheet; // present = edit mode, missing = create mode
  takenDates?: string[]; // dates already used by other call sheets
  onSubmit: (values: CallSheetFormValues) => void;
  onCancel: () => void;
}

// Label + input + error message. The input sits inside the label,
// so clicking the label text focuses it.
function Field({
  label, error, className, children,
}: { label: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <Label className="flex-col items-stretch gap-1.5">
        {label}
        {children}
      </Label>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

const sectionClass = 'space-y-4 rounded-xl border bg-card p-5 shadow-sm';
const sectionTitleClass = 'text-sm font-bold tracking-wide text-muted-foreground uppercase';
const rowClass = 'space-y-3 rounded-lg border bg-muted/40 p-4';

export function CallSheetForm({
  initial,
  takenDates = [],
  onSubmit,
  onCancel,
}: CallSheetFormProps) {
// New sheet: earliest allowed date is today.
  // Editing an older sheet: its original date stays allowed.
  const today = todayISO();
  const minDate = initial && initial.date < today ? initial.date : today;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CallSheetFormValues>({
    // Validate on change so invalid inputs (like duplicate dates or digits in
    // cast names) show errors immediately before clicking Save.
    mode: 'onChange',
    resolver: zodResolver(createCallSheetFormSchema(minDate, takenDates)),
    defaultValues: initial
      ? {
          date: initial.date,
          location: initial.location,
          generalCall: initial.generalCall,
          scenes: initial.scenes,
          cast: initial.cast,
        }
      : { date: '', location: '', generalCall: '', scenes: [], cast: [] },
  });

  // useFieldArray manages a list of rows: append, remove, and stable keys
  const scenes = useFieldArray({ control, name: 'scenes' });
  const cast = useFieldArray({ control, name: 'cast' });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <h1 className="text-2xl font-bold">
        {initial ? 'Edit Call Sheet' : 'Create Call Sheet'}
      </h1>

      {/* 1. Shoot day */}
      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>1. Shoot day details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Date" error={errors.date?.message}>
            <Input type="date" min={minDate} aria-invalid={!!errors.date} {...register('date')} />
          </Field>
          <Field label="General call time" error={errors.generalCall?.message}>
            <Input type="time" aria-invalid={!!errors.generalCall} {...register('generalCall')} />
          </Field>
        </div>
        <Field label="Location" error={errors.location?.message}>
          <Input
            placeholder="Old Harbour Café, Fort Kochi"
            aria-invalid={!!errors.location}
            {...register('location')}
          />
        </Field>
      </section>

      {/* 2. Scenes */}
      <section className={sectionClass}>
        <div className="flex items-center justify-between">
          <h2 className={sectionTitleClass}>2. Scenes ({scenes.fields.length})</h2>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => scenes.append({ sceneNumber: '', description: '', time: '' })}
          >
            <Plus /> Add Scene
          </Button>
        </div>

        {scenes.fields.length === 0 && (
          <p className="text-sm text-muted-foreground">No scenes yet.</p>
        )}

        {scenes.fields.map((field, index) => {
          const rowErrors = errors.scenes?.[index];
          return (
            <div key={field.id} className={rowClass}>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-[7rem_11rem_1fr]">
                <Field label="Scene #" error={rowErrors?.sceneNumber?.message}>
                  <Input
                    aria-invalid={!!rowErrors?.sceneNumber}
                    {...register(`scenes.${index}.sceneNumber`)}
                  />
                </Field>
                <Field label="Time" error={rowErrors?.time?.message}>
                  <Input
                    type="time"
                    aria-invalid={!!rowErrors?.time}
                    {...register(`scenes.${index}.time`)}
                  />
                </Field>
                <div className="col-span-2 flex justify-end sm:col-span-1 sm:self-start sm:pt-6">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    aria-label={`Delete scene ${index + 1}`}
                    onClick={() => scenes.remove(index)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
              <Field label="Description" error={rowErrors?.description?.message}>
                <Input
                  aria-invalid={!!rowErrors?.description}
                  {...register(`scenes.${index}.description`)}
                />
              </Field>
            </div>
          );
        })}
      </section>

      {/* 3. Cast */}
      <section className={sectionClass}>
        <div className="flex items-center justify-between">
          <h2 className={sectionTitleClass}>3. Cast ({cast.fields.length})</h2>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => cast.append({ name: '', character: '', callTime: '' })}
          >
            <Plus /> Add Cast
          </Button>
        </div>

        {cast.fields.length === 0 && (
          <p className="text-sm text-muted-foreground">No cast yet.</p>
        )}

        {cast.fields.map((field, index) => {
          const rowErrors = errors.cast?.[index];
          return (
            <div key={field.id} className={rowClass}>
              <div className="grid gap-3 sm:grid-cols-[1fr_1fr_9rem]">
                <Field label="Actor name" error={rowErrors?.name?.message}>
                  <Input
                    aria-invalid={!!rowErrors?.name}
                    {...register(`cast.${index}.name`)}
                  />
                </Field>
                <Field label="Character" error={rowErrors?.character?.message}>
                  <Input
                    aria-invalid={!!rowErrors?.character}
                    {...register(`cast.${index}.character`)}
                  />
                </Field>
                <Field label="Call time" error={rowErrors?.callTime?.message}>
                  <Input
                    type="time"
                    aria-invalid={!!rowErrors?.callTime}
                    {...register(`cast.${index}.callTime`)}
                  />
                </Field>
              </div>
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  aria-label={`Delete cast member ${index + 1}`}
                  onClick={() => cast.remove(index)}
                >
                  Delete
                </Button>
              </div>
            </div>
          );
        })}
      </section>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save Call Sheet</Button>
      </div>
    </form>
  );
}