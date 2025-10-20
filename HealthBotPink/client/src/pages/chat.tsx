import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { type Message, type ChatRequest } from "@shared/schema";
import { ChatHeader } from "@/components/chat-header";
import { ChatInput } from "@/components/chat-input";
import { MessageBubble } from "@/components/message-bubble";
import { TypingIndicator } from "@/components/typing-indicator";
import { EmptyState } from "@/components/empty-state";
import { ErrorMessage } from "@/components/error-message";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessageMutation = useMutation({
    mutationFn: async ({ content, skipUserMessage = false }: { content: string; skipUserMessage?: boolean }) => {
      if (!skipUserMessage) {
        const userMessage: Message = {
          id: crypto.randomUUID(),
          role: "user",
          content,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, userMessage]);
      }
      
      setError(null);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: content }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Gagal mengirim pesan");
      }

      if (!response.body) {
        throw new Error("Stream tidak tersedia");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantMessageId = "";
      let assistantContent = "";
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim() || !line.startsWith('data: ')) continue;
          
          const data = line.slice(6);
          
          try {
            const parsed = JSON.parse(data);
            
            if (parsed.type === 'error') {
              throw new Error(parsed.error);
            } else if (parsed.type === 'start') {
              assistantMessageId = parsed.messageId;
              assistantContent = "";
              
              const newAssistantMessage: Message = {
                id: assistantMessageId,
                role: "assistant",
                content: "",
                timestamp: Date.now(),
              };
              
              setMessages((prev) => [...prev, newAssistantMessage]);
            } else if (parsed.type === 'content' && assistantMessageId) {
              assistantContent += parsed.content;
              
              setMessages((prev) => 
                prev.map((msg) =>
                  msg.id === assistantMessageId
                    ? { ...msg, content: assistantContent }
                    : msg
                )
              );
            } else if (parsed.type === 'done') {
              break;
            }
          } catch (e) {
            if (e instanceof Error) {
              if (e.message !== 'Unexpected end of JSON input') {
                throw e;
              }
            }
          }
        }
      }

      return { messageId: assistantMessageId, message: assistantContent };
    },
    onError: (error: Error) => {
      const errorMessage =
        error.message || "Gagal mengirim pesan. Silakan coba lagi.";
      setError(errorMessage);
      toast({
        title: "Kesalahan",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = (content: string) => {
    sendMessageMutation.mutate({ content, skipUserMessage: false });
  };

  const handleRetry = () => {
    setError(null);
    const lastUserMessage = [...messages]
      .reverse()
      .find((msg) => msg.role === "user");
    if (lastUserMessage) {
      sendMessageMutation.mutate({ content: lastUserMessage.content, skipUserMessage: true });
    }
  };

  return (
    <div className="flex h-screen flex-col">
      <ChatHeader />

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto h-full max-w-5xl px-4 sm:px-6">
          {messages.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="flex flex-col gap-6 py-6">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}

              {sendMessageMutation.isPending && <TypingIndicator />}

              {error && <ErrorMessage message={error} onRetry={handleRetry} />}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={sendMessageMutation.isPending}
      />
    </div>
  );
}
