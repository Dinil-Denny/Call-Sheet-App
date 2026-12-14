import { useNavigate, useParams } from "react-router";
import { CallSheetForm } from "@/components/CallSheetForm";
import { NotFoundPage } from "@/pages/NotFoundPage";
import type { CallSheetFormValues } from "@/lib/schema";
import type { CallSheet } from "@/types";

interface EditSheetPageProps {
  sheets: CallSheet[];
  onUpdate: (id: string, values: CallSheetFormValues) => void;
}

export function EditSheetPage({ sheets, onUpdate }: EditSheetPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const sheet = sheets.find((s) => s.id === id);

  if (!sheet) {
    return (
      <NotFoundPage message="Call sheet not found. It may have been deleted, or it was created in another browser." />
    );
  }

  const backToSheet = () => navigate(`/sheet/${sheet.id}`);
  // Allow this sheet's own date, but block dates already used by other sheets.
  const takenDates = sheets.filter((s) => s.id !== sheet.id).map((s) => s.date);

  return (
    <CallSheetForm
      key={sheet.id}
      initial={sheet}
      takenDates={takenDates}
      onSubmit={(values) => {
        onUpdate(sheet.id, values);
        backToSheet(); // after saving, show the updated call sheet
      }}
      onCancel={backToSheet}
    />
  );
}
