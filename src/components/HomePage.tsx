import { Link } from "react-router";
import { CalendarDays, Clock, MapPin, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { CallSheet } from "@/types";
import { formatDate, formatTime } from "@/lib/time";
import { cn } from "@/lib/utils";

interface HomePageProps {
  sheets: CallSheet[];
  onDelete: (id: string) => void;
}

export function HomePage({ sheets, onDelete }: HomePageProps) {
  // ISO dates ("2026-12-15") sort correctly as plain strings
  const sorted = [...sheets].sort((a, b) => a.date.localeCompare(b.date));

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this call sheet?")) onDelete(id);
  };

  return (
    <div className="space-y-8">
      <img
        src="/Pauly-Jr-pictures-logo.svg"
        alt="Pauly Jr. Pictures"
        className="mx-auto h-32 w-auto"
      />

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">Shoot Days</h1>
          <p className="text-muted-foreground">
            Select a call sheet to view the timeline or create a new call sheet.
          </p>
        </div>
        <Link to="/new" className={cn(buttonVariants(), "w-full md:w-auto")}>
          Create Call Sheet +
        </Link>
      </div>

      {sorted.length === 0 ? (
        <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
          No call sheets yet. Create your first one.
        </p>
      ) : (
        <ul className="space-y-4">
          {sorted.map((sheet) => (
            <li
              key={sheet.id}
              className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-md sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
                  <span className="flex items-center gap-2 font-medium">
                    <CalendarDays className="size-5" /> {formatDate(sheet.date)}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="size-5" /> {formatTime(sheet.generalCall)}
                  </span>
                </div>
                <p className="flex items-center gap-2">
                  <MapPin className="size-5 shrink-0" /> {sheet.location}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2">
                <Link to={`/sheet/${sheet.id}`} className={buttonVariants()}>
                  View Sheet
                </Link>
                <Link
                  to={`/edit/${sheet.id}`}
                  className={buttonVariants({ variant: "outline" })}
                >
                  Edit
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Delete call sheet"
                  onClick={() => handleDelete(sheet.id)}
                >
                  <Trash2 className="size-5" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
