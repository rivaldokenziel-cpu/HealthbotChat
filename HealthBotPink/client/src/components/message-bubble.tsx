import { type Message } from "@shared/schema";
import { Heart, User } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { id as localeId } from "date-fns/locale";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const formattedTime = formatDistanceToNow(message.timestamp, {
    addSuffix: true,
    locale: localeId,
  });

  return (
    <div
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
      data-testid={`message-${message.role}-${message.id}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isUser ? "bg-primary" : "bg-card"
        }`}
      >
        {isUser ? (
          <User className="h-5 w-5 text-primary-foreground" />
        ) : (
          <Heart className="h-5 w-5 text-primary" fill="currentColor" />
        )}
      </div>

      <div className={`flex max-w-[85%] flex-col gap-1 sm:max-w-2xl ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "rounded-br-sm bg-primary text-primary-foreground"
              : "rounded-bl-sm bg-card text-card-foreground"
          }`}
        >
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed sm:text-base">
            {message.content}
          </p>
        </div>
        <span className="px-1 text-xs text-muted-foreground">{formattedTime}</span>
      </div>
    </div>
  );
}
