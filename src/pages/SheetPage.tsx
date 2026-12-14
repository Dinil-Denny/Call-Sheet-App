import { useParams } from "react-router";
import { CallSheetView } from "@/components/CallSheetView";
import { NotFoundPage } from "@/pages/NotFoundPage";
import type { CallSheet } from "@/types";

export function SheetPage({ sheets }: { sheets: CallSheet[] }) {
  const { id } = useParams(); // the ":id" part of /sheet/:id
  const sheet = sheets.find((s) => s.id === id);

  if (!sheet) {
    return (
      <NotFoundPage message="Call sheet not found. It may have been deleted, or it was created in another browser." />
    );
  }
  return <CallSheetView sheet={sheet} />;
}
