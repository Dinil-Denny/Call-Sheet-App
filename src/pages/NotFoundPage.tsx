import { Link } from 'react-router';
import { buttonVariants } from '@/components/ui/button';

export function NotFoundPage({ message = 'Page not found.' }: { message?: string }) {
  return (
    <div className="space-y-4 py-16 text-center">
      <p className="text-lg font-semibold">{message}</p>
      <Link to="/" className={buttonVariants()}>
        Back to Shoot Days
      </Link>
    </div>
  );
}