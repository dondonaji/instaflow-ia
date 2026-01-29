# ⚡ InstaFlow - AI Carousel Studio

> A content creation powerhouse that turns raw ideas into viral Instagram carousels in seconds, powered by **Google Gemini**.

![React 19](https://img.shields.io/badge/React-19.2-blue)
![Vite](https://img.shields.io/badge/Build-Vite-purple)
![AI](https://img.shields.io/badge/AI-Google_Gemini-orange)
![Status](https://img.shields.io/badge/Status-Beta-yellow)

## 🎨 Overview

**InstaFlow** is a modern web application designed for creators who want to stop fighting the algorithm and start building community. It uses Generative AI to structure raw thoughts into engaging, swipeable narratives, and provides a real-time studio to style and export them.

Built with the cutting-edge **React 19** and **Vite**, it delivers a native-app-like experience directly in the browser.

## ✨ Key Features

-   **🧠 AI Content Generation**: Integrates `google/genai` to transform scattered notes into structured, viral-ready hooks and slides.
-   **📱 Mobile Studio**: A touch-first interface ("Split Studio") inspired by pro editing tools like Pixelmator.
-   **🎨 Real-time Canvas**: WYSIWYG editor with support for gradients, custom typography (Inter), and branding presets.
-   **💾 Auto-Save**: Local storage persistence ensures you never lose a draft.
-   **📤 One-Click Export**: Generates high-quality images ready for Instagram upload using `html-to-image`.

## 🛠️ Tech Stack

-   **Core**: React 19, TypeScript, Vite.
-   **AI**: Google GenAI SDK (Gemini Models).
-   **Styling**: Tailwind CSS v4, Lucide React.
-   **Utils**: `uuid`, `html-to-image`.

## 🚀 Getting Started

### Prerequisites
-   Node.js 18+
-   A [Google Gemini API Key](https://aistudio.google.com/)

### 1. Clone & Install
```bash
git clone https://github.com/dondonaji/instaflow.git
cd instaflow
npm install
```

### 2. Configure Environment
Create a `.env.local` file:
```env
VITE_GEMINI_API_KEY=your_api_key_here
```

### 3. Run Studio
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to start creating.

## 📄 License
MIT
