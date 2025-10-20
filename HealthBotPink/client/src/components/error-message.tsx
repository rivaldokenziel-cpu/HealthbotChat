import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-xl border border-destructive/20 bg-destructive/5 p-6 text-center"
      data-testid="error-message"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="h-6 w-6 text-destructive" />
      </div>
      <div>
        <h3 className="mb-1 font-semibold text-foreground">Terjadi Kesalahan</h3>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" size="sm" data-testid="button-retry">
          Coba Lagi
        </Button>
      )}
    </div>
  );
}
