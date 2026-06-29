# YouTube Video Summarizer AI ⚡

A premium, state-of-the-art Single Page Application (SPA) that summarizes YouTube videos in seconds. The application provides clean, structured notes (Executive Summary, Key Takeaways, chronological Chapters) and features a clickable **Interactive Transcript** alongside an **"Ask Video" AI Chat Console** to let users converse directly with the video content.

Built with a fast, database-less architecture using a Node.js/Express backend and an elegant dark-theme glassmorphic frontend powered by **Gemini 1.5 Flash**.

---

## ✨ Features

- 🎨 **Sleek Glassmorphic UI**: High-fidelity dark mode with neon accents, custom cursor tracking, hovering micro-animations, and glowing aurora background blobs.
- ⚡ **Instant native transcript parser**: Custom scraper extracts captions directly from YouTube page players in seconds without official YouTube API keys.
- 🤖 **Structured AI Summarization**: Invokes Gemini 1.5 Flash to automatically organize summaries into:
  - **Executive Summary (TL;DR)**: A concise core summary paragraph.
  - **Key Takeaways & Action Items**: Bullet points with high-impact insights.
  - **Chronological Chapters**: Chronological breakdown showing time and segment descriptions.
- 🕒 **Seekable interactive timeline**: Click on any chapter or transcript segment timestamp to automatically seek the embedded YouTube video player to that exact time.
- 💬 **Ask Video Chat (Context-Bound)**: A ChatGPT-like floating interface to ask questions about the video. The model answers using only the video's transcript.
- 🗂 **Local History list**: Automatically caches recently summarized videos in `localStorage` for rapid switching without re-triggering API calls.
- 📄 **Export Actions**: Copy summaries as formatted Markdown, download raw `.md` files, or use the print-ready CSS sheets to print/save beautiful PDFs.

---

## 🚀 Quickstart

### 1. Installation
Install project dependencies:
```bash
npm install
```

### 2. Configuration
Create a `.env` file in the root directory (or use the pre-configured one) and add your Gemini API Key:
```env
PORT=5000
GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
NODE_ENV=development
```
> **Note:** If you don't configure a backend API key, you can still paste your Gemini API key in the frontend UI **Settings** panel (top right) and it will save in your browser's local cache.

### 3. Run the App
Launch the Express server:
```bash
npm start
```
For hot-reloading development mode:
```bash
npm run dev
```

Open your browser and navigate to: **`http://localhost:5000`**

---

## 🛠 Tech Stack

- **Frontend**: Vanilla HTML5, CSS3 (variables, transitions, print styles), Javascript (YouTube IFrame API, theme manager, clipboard copy)
- **Backend**: Express, CORS, dotenv, JSON parsers
- **AI Integrations**: Gemini 1.5 Flash via Generative Language REST APIs
