import { Route, Routes } from "react-router";
import { useCallSheets } from "@/hooks/useCallSheets";
import { Header } from "@/components/Header";
import { HomePage } from "@/components/HomePage";
import { NewSheetPage } from "@/pages/NewSheetPage";
import { EditSheetPage } from "@/pages/EditSheetPage";
import { SheetPage } from "@/pages/SheetPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import "./App.css";

function App() {
  // The data lives HERE, above the routes, so it survives page changes
  const { sheets, addSheet, updateSheet, deleteSheet } = useCallSheets();

  return (
    <div className="min-h-screen bg-muted/40 print:bg-white">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage sheets={sheets} onDelete={deleteSheet} />} />
          <Route path="/new" element={<NewSheetPage sheets={sheets} onAdd={addSheet} />} />
          <Route path="/sheet/:id" element={<SheetPage sheets={sheets} />} />
          <Route path="/edit/:id" element={<EditSheetPage sheets={sheets} onUpdate={updateSheet}/>}/>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
