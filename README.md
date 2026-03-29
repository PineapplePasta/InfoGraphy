# infography - Next-Gen Autonomous AI Slide Generator

<div align="center">

**infography** is an intelligent slide generation tool powered by Generative AI. 
Simply type your topic, and the AI will autonomously decide the optimal number of slides, choose the best data visualization templates, and render them in real-time.

<img src="public/logo.png" alt="infography icon" width="100" />

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

</div>

---

## 🎯 Product Features

### 🎨 Core Capabilities

- **🤖 Fully Autonomous AI**: Enter a prompt and let the AI automatically determine the number of slides and the best layouts.
- **⚡ Real-Time Streaming**: Watch slides render in real-time natively utilizing the `@antv/infographic` renderer.
- **🎯 Intelligent Templating**: The AI intelligently selects from over 30+ visual templates (charts, diagrams, swots, grids) to present your information perfectly based on your context.
- **📄 Multi-Slide Streams**: Generate cohesive, multi-page slide decks from a single seamless streamed AI request.
- **🧠 OpenRouter Integration**: First-class support for OpenRouter, allowing you to seamlessly swap out models (Anthropic, Google, Meta, OpenAI) for slide generation.
- **📤 Easy Export**: One-click export your generated beautiful slides to PNG, SVG, or PDF.

### 🎨 Visual Experience

- **Modern UI**: Built with Shadcn Vue and Tailwind CSS for a premium, minimal, distraction-free environment.
- **Live Code Editor**: Tweak the underlying `infographic` syntax directly with immediate live updates.
- **Theme Customization**: Beautiful Light and Dark modes with responsive scalable canvas views.
- **Premium Design Aesthetics**: Vibrant color palettes and beautiful modern typography.

---

## 🏗️ Project Architecture

### Overall Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                     infography                              │
│                   (Vue 3 + TypeScript)                      │
├─────────────────────────────────────────────────────────────┤
│  UI Layer                                                   │
│  ├── App.vue (Main Container)                               │
│  ├── Layout Components                                      │
│  │   ├── Header (Navigation & Settings)                     │
│  │   └── ResizablePanel (Split View)                        │
│  │       ├── Left Panel (Input & Code)                      │
│  │       │   ├── PromptInput (Chat Input)                   │
│  │       │   ├── ControlBar (Generation Logic)              │
│  │       │   └── CodeEditor (Live Syntax Editor)            │
│  │       └── Right Panel (Preview & Navigation)             │
│  │           ├── SlidesContainer                            │
│  │           │   ├── SlideThumbnail (Page Navigation)       │
│  │           │   └── SlidesCanvas                           │
│  │           │       ├── SlidesHeader (Toolbar & Zoom)      │
│  │           │       └── SlidePreview (Canvas rendering)    │
│  └── Dialog Components                                      │
│      └── SettingsDialog (OpenRouter/API Configuration)      │
├─────────────────────────────────────────────────────────────┤
│  Business Logic Layer                                       │
│  ├── useSlideGenerator (Autonomous Streaming Logic)         │
│  │   ├── Cross-slide Streaming Response Handling            │
│  │   ├── Markdown Cleaning & Chunk Separator Parsing        │
│  │   └── Autonomous Engine (Multi-Page Expansion)           │
│  └── useI18n (Internationalization - English Default)       │
├─────────────────────────────────────────────────────────────┤
│  State Management (Pinia Store)                             │
│  └── useAppStore                                            │
│      ├── Slides State (slides array, slide indices)         │
│      ├── Theme State (dark/light, palette, custom styles)   │
│      ├── API Configuration (apiKey, URL, Model)             │
│      ├── UI State (isStreaming, canvasScale)                │
│      └── Export State (exportRequest queues)                │
├─────────────────────────────────────────────────────────────┤
│  Integration Layer                                          │
│  ├── useAI (OpenAI API spec pointing to OpenRouter)         │
│  │   ├── SSE Streaming Chunk Yielding                       │
│  │   └── Automated Template Ingestion via SYSTEM_PROMPT     │
│  └── @antv/infographic (Visualization Engine)               │
│      ├── Slide Interpretation & Rendering                   │
│      └── Direct Format Conversions (PNG/SVG/PDF)            │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

```text
User Input (Prompt)
       ↓
┌─────────────────────────────────────────┐
│ 1. Request Intention Analysis           │
│    - User hits "Generate"               │
│    - Store state locks into stream mode │
│    - Prompt aggregates into SYSTEM      │
└─────────────────────────────────────────┘
       ↓
┌─────────────────────────────────────────┐
│ 2. AI Logic via OpenRouter              │
│    - Evaluates semantic intent          │
│    - Decides optimal slide count (N)    │
│    - Maps each section to a Template    │
│    - Streams back raw Markdown code     │
└─────────────────────────────────────────┘
       ↓
┌─────────────────────────────────────────┐
│ 3. Streaming Chunk Processing           │
│    - Detects `---SLIDE---` markers      │
│    - Separates stream strings locally   │
│    - Triggers throttled UI updates      │
└─────────────────────────────────────────┘
       ↓
┌─────────────────────────────────────────┐
│ 4. State Update (Pinia Store)           │
│    - Creates independent Slide Objects  │
│    - Overrides internal slide indices   │
│    - Forces Reactivity down the tree    │
└─────────────────────────────────────────┘
       ↓
┌─────────────────────────────────────────┐
│ 5. Real-Time Rendering                  │
│    - Translates grammar via @antv       │
│    - Fills Canvas with dynamic palettes │
│    - Mirrors Syntax directly to left UX │
└─────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js >= 20.x
- pnpm >= 8.x
- **OpenRouter API Key** (or an OpenAI API key)

### Local Development

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` or just run the application. By default, the application is configured to hit OpenRouter.

3. **Start development server**
   ```bash
   pnpm dev
   ```
   Access the application at `http://localhost:5173`.

4. **Add Settings in Browser**
   Click the gear icon in the top right to verify your OpenRouter credentials. Ensure the Base URL is set to `https://openrouter.ai/api/v1` and your model exists on OpenRouter. Add your API Key.

---

## 📖 Usage Guide

1. **Describe your needs**: Type your requirements in the primary input bar (e.g., "Create a presentation on startup scaling").
2. **Auto-Generate**: Hit Generate. The AI will intelligently synthesize your prompt, structure an outline, map the sections to diagram schemas, and stream the results back sequentially.
3. **Manual Editing**: Need to fix a typo or swap an icon? Simply edit the syntax in the code panel directly below.
4. **Export**: Download your final presentation directly through the canvas toolbar.

---

## 🛠️ Technology Stack

- **Frontend**: Vue 3, TypeScript, Vite
- **UI & Styling**: Tailwind CSS, Shadcn Vue, Lucide Icons
- **Visualization Engine**: `@antv/infographic`
- **AI Integration**: OpenAI Node API SDK (Routed to OpenRouter)
- **State Management**: Pinia

---

## 📝 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.
