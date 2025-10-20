import type { Express } from "express";
import { createServer, type Server } from "http";
import { chatRequestSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/chat", async (req, res) => {
    try {
      const validation = chatRequestSchema.safeParse(req.body);
      
      if (!validation.success) {
        const validationError = fromZodError(validation.error);
        return res.status(400).json({ 
          error: validationError.message 
        });
      }

      const { message } = validation.data;
      const apiKey = process.env.OPENROUTER_API_KEY;

      if (!apiKey) {
        return res.status(500).json({ 
          error: "OpenRouter API key tidak dikonfigurasi" 
        });
      }

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.REPLIT_DOMAINS || "http://localhost:5000",
          "X-Title": "HealthBot",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: "Anda adalah HealthBot, asisten kesehatan AI yang ramah dan informatif. Berikan informasi kesehatan yang akurat, mudah dipahami, dan selalu ingatkan pengguna untuk berkonsultasi dengan profesional kesehatan untuk diagnosis dan pengobatan yang tepat. Jawab dalam Bahasa Indonesia dengan nada yang hangat dan mendukung."
            },
            {
              role: "user",
              content: message
            }
          ],
          temperature: 0.7,
          max_tokens: 1000,
          stream: true,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("OpenRouter API error:", errorData);
        
        if (response.status === 401) {
          return res.status(500).json({ 
            error: "API key tidak valid. Silakan periksa konfigurasi." 
          });
        }
        
        if (response.status === 429) {
          return res.status(429).json({ 
            error: "Terlalu banyak permintaan. Silakan coba lagi sebentar." 
          });
        }
        
        return res.status(500).json({ 
          error: "Gagal mendapatkan respons dari AI. Silakan coba lagi." 
        });
      }

      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const messageId = crypto.randomUUID();
      res.write(`data: ${JSON.stringify({ type: 'start', messageId })}\n\n`);

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        res.write(`data: ${JSON.stringify({ type: 'error', error: 'Stream tidak tersedia' })}\n\n`);
        res.end();
        return;
      }

      try {
        let buffer = '';
        
        while (true) {
          const { done, value } = await reader.read();
          
          if (done) break;
          
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';
          
          for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine || !trimmedLine.startsWith('data: ')) continue;
            
            const data = trimmedLine.slice(6);
            if (data === '[DONE]') continue;
            
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              
              if (content) {
                res.write(`data: ${JSON.stringify({ type: 'content', content })}\n\n`);
              }
            } catch (e) {
              console.error('Error parsing SSE data:', e);
            }
          }
        }
        
        res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
        res.end();
      } catch (streamError) {
        console.error('Stream error:', streamError);
        res.write(`data: ${JSON.stringify({ type: 'error', error: 'Terjadi kesalahan saat streaming' })}\n\n`);
        res.end();
      }
    } catch (error) {
      console.error("Chat endpoint error:", error);
      res.status(500).json({ 
        error: "Terjadi kesalahan server. Silakan coba lagi." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
