import { Link } from "react-router";
import { ArrowLeft, MapPin, Pencil, Printer } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { CallSheet } from "@/types";
import { formatDate, formatTime, sortByTime } from "@/lib/time";

interface CallSheetViewProps {
  sheet: CallSheet;
}

const headingClass =
  "mb-2 text-xs font-semibold tracking-widest text-muted-foreground uppercase";

export function CallSheetView({ sheet }: CallSheetViewProps) {
  const scenes = sortByTime(sheet.scenes, (s) => s.time);
  const cast = sortByTime(sheet.cast, (c) => c.callTime);
  return (
    <div className="space-y-6">
      {/* Action bar: hidden when printing */}
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <Link to="/" className={buttonVariants({ variant: "ghost" })}>
          <ArrowLeft /> Back
        </Link>
        <div className="flex gap-2">
          <Link
            to={`/edit/${sheet.id}`}
            className={buttonVariants({ variant: "outline" })}
          >
            <Pencil /> Edit
          </Link>
          <Button onClick={() => window.print()}>
            <Printer /> Print
          </Button>
        </div>
      </div>

      <header className="rounded-xl bg-neutral-800 p-5 text-white print:border print:bg-white print:text-black">
        <p className="text-xl font-bold tracking-widest text-primary print:text-black">
          CALL SHEET
        </p>
        <h1 className="mt-2 text-2xl font-extrabold">
          {formatDate(sheet.date)}
        </h1>
        <p className="mt-1 flex items-center gap-1.5 text-lg">
          <MapPin className="size-4 shrink-0" /> {sheet.location}
        </p>
        <div className="mt-4 flex items-center justify-between rounded-lg bg-primary px-4 py-3 text-primary-foreground print:border print:bg-white print:text-black">
          <span className="text-sm font-semibold">General call</span>
          <span className="text-4xl font-extrabold tabular-nums">
            {formatTime(sheet.generalCall)}
          </span>
        </div>
      </header>

      <section>
        <h2 className={headingClass}>Scenes</h2>
        {scenes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No scenes added.</p>
        ) : (
          <ul className="divide-y rounded-xl border bg-card">
            {scenes.map((scene, i) => (
              <li key={i} className="flex gap-4 p-4">
                <span className="w-20 shrink-0 font-bold text-amber-700 tabular-nums">
                  {formatTime(scene.time)}
                </span>
                <p>
                  <span className="font-semibold">{scene.sceneNumber}</span>{" "}
                  : {scene.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className={headingClass}>Cast</h2>
        {cast.length === 0 ? (
          <p className="text-sm text-muted-foreground">No cast added.</p>
        ) : (
          <ul className="divide-y rounded-xl border bg-card">
            {cast.map((member, i) => (
              <li key={i} className="flex gap-4 p-4">
                <span className="w-20 shrink-0 font-bold text-amber-700 tabular-nums">
                  {formatTime(member.callTime)}
                </span>
                <div>
                  <p className="font-semibold">{member.name}</p>
                  <p className="text-sm text-muted-foreground">
                    as {member.character}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
