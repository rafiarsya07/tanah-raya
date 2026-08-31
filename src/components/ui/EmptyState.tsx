import { SearchX } from "lucide-react";
import { Button } from "./Button";

/** Shown when a filter returns nothing. An empty screen is an invitation to act. */
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="surface-sunken flex flex-col items-center px-6 py-16 text-center">
      <SearchX aria-hidden="true" className="size-6 text-muted" />
      <p className="mt-4 text-h3 text-primary">{title}</p>
      <p className="mt-2 max-w-sm text-small text-secondary">{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" className="mt-6" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
