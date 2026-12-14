import { useNavigate } from 'react-router';
import { CallSheetForm } from '@/components/CallSheetForm';
import type { CallSheetFormValues } from '@/lib/schema';
import type { CallSheet } from '@/types';

interface NewSheetPageProps {
  sheets: CallSheet[];
  onAdd: (values: CallSheetFormValues) => void;
}

export function NewSheetPage({ sheets, onAdd }: NewSheetPageProps) {
  const navigate = useNavigate();
  // Every existing sheet date is blocked when creating a new call sheet.
  const takenDates = sheets.map((s) => s.date);

  return (
    <CallSheetForm
      takenDates={takenDates}
      onSubmit={(values) => {
        onAdd(values);
        navigate('/');
      }}
      onCancel={() => navigate('/')}
    />
  );
}