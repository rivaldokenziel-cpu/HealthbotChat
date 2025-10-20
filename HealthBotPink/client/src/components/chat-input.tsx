import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSendMessage, disabled = false }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [message]);

  const charCount = message.length;
  const maxChars = 2000;
  const isNearLimit = charCount > maxChars * 0.8;

  return (
    <div className="border-t bg-card/80 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 sm:py-6">
        <form onSubmit={handleSubmit} className="relative">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ketik pertanyaan kesehatan Anda di sini..."
            disabled={disabled}
            data-testid="input-message"
            className="min-h-[56px] resize-none rounded-2xl border-2 border-primary/20 pr-14 text-base focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            rows={1}
            maxLength={maxChars}
          />

          <Button
            type="submit"
            size="icon"
            disabled={!message.trim() || disabled}
            data-testid="button-send"
            className="absolute bottom-2 right-2 h-10 w-10 rounded-full"
          >
            <Send className="h-5 w-5" />
            <span className="sr-only">Kirim pesan</span>
          </Button>
        </form>

        {isNearLimit && (
          <p className="mt-2 text-right text-xs text-muted-foreground" data-testid="text-char-count">
            {charCount} / {maxChars} karakter
          </p>
        )}
      </div>
    </div>
  );
}
