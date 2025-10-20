# HealthBot - Asisten Kesehatan AI

## Overview
HealthBot adalah aplikasi chat kesehatan berbasis AI yang terhubung ke OpenRouter API. Aplikasi ini menyediakan antarmuka percakapan interaktif dengan desain pink pastel yang menenangkan untuk membantu pengguna mendapatkan informasi seputar kesehatan.

## Tech Stack
- **Frontend**: React + TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js + Node.js
- **API**: OpenRouter API untuk AI chat
- **State Management**: TanStack Query
- **Styling**: Pink pastel theme dengan dark mode support

## Project Structure
```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── theme-provider.tsx     # Dark/light mode management
│   │   │   ├── theme-toggle.tsx       # Theme toggle button
│   │   │   ├── chat-header.tsx        # App header with logo
│   │   │   ├── chat-input.tsx         # Message input with send button
│   │   │   ├── message-bubble.tsx     # Chat message display
│   │   │   ├── typing-indicator.tsx   # Typing animation
│   │   │   ├── empty-state.tsx        # Welcome screen
│   │   │   └── error-message.tsx      # Error display
│   │   ├── pages/
│   │   │   └── chat.tsx               # Main chat page
│   │   └── App.tsx
├── server/
│   ├── routes.ts                      # API endpoints
│   └── storage.ts                     # In-memory storage
├── shared/
│   └── schema.ts                      # TypeScript schemas
└── design_guidelines.md               # Design system documentation
```

## Features
- Interactive chat interface with AI responses
- Pink pastel themed UI (light & dark mode)
- Real-time typing indicators
- Beautiful empty states and error handling
- Responsive design for mobile and desktop
- Character count for long messages
- Auto-scrolling to latest messages

## API Integration
- Uses OpenRouter API for AI chat completions
- API key stored securely in environment variables
- Error handling for API failures

## Recent Changes
- 2025-10-20: Initial project setup with complete frontend components
- Created chat interface with pink pastel theme
- Implemented dark mode support
- Set up OpenRouter API integration structure

## Environment Variables
- `OPENROUTER_API_KEY`: API key for OpenRouter (required)
- `SESSION_SECRET`: Session secret for Express

## Development
Run `npm run dev` to start both frontend and backend servers.
