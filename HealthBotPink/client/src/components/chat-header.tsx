import { Heart } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function ChatHeader() {
  return (
    <header className="border-b bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Heart className="h-6 w-6 text-primary-foreground" fill="currentColor" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">HealthBot</h1>
            <p className="text-xs text-muted-foreground">Asisten Kesehatan AI</p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
