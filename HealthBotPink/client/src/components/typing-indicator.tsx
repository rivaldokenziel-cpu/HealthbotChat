import { Heart } from "lucide-react";

export function TypingIndicator() {
  return (
    <div className="flex gap-3" data-testid="typing-indicator">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-card">
        <Heart className="h-5 w-5 text-primary" fill="currentColor" />
      </div>

      <div className="flex items-center rounded-2xl rounded-bl-sm bg-card px-5 py-4">
        <div className="flex gap-1">
          <div
            className="h-2 w-2 animate-pulse rounded-full bg-primary"
            style={{ animationDelay: "0ms" }}
          />
          <div
            className="h-2 w-2 animate-pulse rounded-full bg-primary"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="h-2 w-2 animate-pulse rounded-full bg-primary"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
}
