# HealthBot Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by ChatGPT's conversational UI combined with wellness apps like Calm and Headspace for soothing aesthetics. The interface prioritizes trust, clarity, and emotional comfort essential for health-related conversations.

**Core Principle**: Create a safe, calming space for health discussions through gentle colors, clear typography, and intuitive chat interactions.

---

## Color Palette

### Light Mode (Primary)
- **Background**: 330 100% 98% (soft blush white)
- **Surface**: 330 60% 95% (light pink card backgrounds)
- **Primary**: 330 70% 75% (medium pink pastel for accents)
- **Secondary**: 340 60% 85% (lighter rose for hover states)
- **Text Primary**: 330 30% 25% (warm dark for readability)
- **Text Secondary**: 330 20% 50% (muted pink-gray)
- **Border**: 330 40% 90% (subtle pink borders)
- **Success**: 150 50% 75% (soft mint green for positive health indicators)
- **Warning**: 30 80% 85% (soft peach for cautions)

### Dark Mode
- **Background**: 330 20% 12% (deep burgundy-black)
- **Surface**: 330 15% 18% (slightly lighter cards)
- **Primary**: 330 60% 65% (brighter pink for visibility)
- **Text**: 330 20% 90% (light pink-white)

---

## Typography

**Font Families**:
- Primary: 'Inter' (Google Fonts) - clean, modern, highly readable for health content
- Accent: 'DM Sans' (Google Fonts) - friendly warmth for headings

**Scale**:
- Headings: text-2xl to text-4xl, font-semibold
- Body: text-base (16px), font-normal
- Chat messages: text-sm to text-base
- Timestamps: text-xs, text-secondary
- Input: text-base

---

## Layout System

**Spacing Units**: Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 20 for predictable rhythm

**Chat Layout Structure**:
- Full-height viewport (h-screen) with flex column
- Header: Fixed top, h-16 with logo and settings
- Chat area: flex-1 with overflow-y-auto
- Input area: Fixed bottom, p-4 to p-6

**Responsive Breakpoints**:
- Mobile: Single column, full-width chat
- Desktop: Optional sidebar (w-64 to w-80) for conversation history + main chat area

---

## Component Library

### Chat Interface
**Message Bubbles**:
- User messages: Aligned right, bg-primary (pink), text-white, rounded-2xl with rounded-br-sm (tail effect), max-w-lg to max-w-2xl
- Bot messages: Aligned left, bg-surface, text-primary, rounded-2xl with rounded-bl-sm, max-w-lg to max-w-2xl
- Spacing: space-y-4 between messages, px-4 py-3 internal padding
- Avatar: Small circular icons (w-8 h-8) next to bot messages

**Input Area**:
- Container: bg-surface/80 backdrop-blur-sm with border-t
- Textarea: rounded-full bg-white dark:bg-surface, border-2 border-primary/20, focus:border-primary, p-4, resize-none
- Send button: Circular (w-10 h-10), bg-primary, absolute right-2 positioning with Heroicons paper-airplane icon
- Character/token counter: text-xs text-secondary below input

### Navigation & Header
**Top Header**:
- bg-surface/90 backdrop-blur-md, border-b
- Logo/branding on left with medical cross + "HealthBot" text
- Right side: Settings icon button, theme toggle, user menu
- All interactive elements use rounded-lg hover:bg-primary/10 transitions

**Sidebar (Desktop)**:
- bg-surface with border-r
- "New Chat" button at top (full-width, bg-primary)
- Conversation history list with scrollable area
- Each history item: hover:bg-primary/5, truncated title, timestamp below
- Delete/rename actions on hover

### Cards & Information Panels
**Health Tip Cards** (optional feature):
- rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10
- border border-primary/20
- p-6 spacing
- Icon at top (Heroicons heart, shield-check)
- Title + brief description

### Buttons & Interactive Elements
**Primary Actions**:
- bg-primary hover:bg-primary/90 text-white
- rounded-full for main CTAs
- rounded-lg for secondary actions
- px-6 py-2.5 sizing

**Icon Buttons**:
- w-10 h-10 rounded-full
- hover:bg-primary/10 transition-colors
- Use Heroicons (outline style)

### Forms & Inputs
**Text Inputs**:
- rounded-lg border-2 border-primary/20
- focus:border-primary focus:ring-2 focus:ring-primary/20
- bg-white dark:bg-surface
- px-4 py-2.5

### Loading States
**Typing Indicator**:
- Three animated dots (animate-pulse with staggered delays)
- Inside bot message bubble
- Subtle bounce animation

**Skeleton Loaders**:
- rounded rectangles with bg-primary/10
- animate-pulse for loading messages

---

## Animations

**Minimal, Purpose-Driven**:
- Message appearance: Fade-in with slide-up (translate-y-2 opacity-0 to translate-y-0 opacity-100), duration-200
- Button hovers: Simple scale-105 or bg color transitions
- Typing indicator: Subtle pulse animation
- NO complex scroll animations or distracting effects

---

## Icons

**Library**: Heroicons (outline variant) via CDN
**Common Icons**:
- paper-airplane (send)
- cog-6-tooth (settings)
- heart (health/favorites)
- shield-check (trust/security)
- user-circle (profile)
- moon/sun (theme toggle)
- trash (delete conversation)

---

## Images

**No Hero Image Required** - This is a utility chat application, not a marketing page.

**Avatar/Icons Only**:
- Bot avatar: Simple medical cross icon or friendly bot illustration in pink tones
- User avatar: Initials or uploaded profile picture (circular, w-8 h-8)
- Optional: Small decorative medical illustrations in empty states

---

## Accessibility & Quality

- Maintain WCAG AA contrast ratios (pink on white tested)
- Keyboard navigation for all chat functions (Tab, Enter to send)
- Screen reader labels for icon buttons
- Clear focus states (ring-2 ring-primary)
- Consistent dark mode throughout including form inputs
- Auto-scroll to latest message
- Clear visual hierarchy in conversation flow