import { Link } from "react-router";

export function Header() {
  return (
    <header className="bg-neutral-800 print:hidden">
      <div className="mx-auto flex h-16 max-w-3xl items-center px-4">
        <Link to="/" className="text-xl font-bold text-primary">
          Call Sheet App
        </Link>
      </div>
    </header>
  );
}
