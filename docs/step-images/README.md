# 📸 Step-by-Step Visual Illustrations

This directory contains architectural diagrams and illustrations generated for the "How, What & Why" walkthrough sections.

## Image Generation

Images are generated using:
1. **Server-side Gemini Image Generation** — via `POST /api/infographics/generate` endpoint (Gemini API key from Delivery Pilot Azure Key Vault)
2. **Fallback: Excalidraw** — hand-drawn-style architecture sketches

## Step Images

| Step | Description | Status |
|------|-------------|--------|
| Step 0 | Exam scenario analysis diagram | 🎨 Generated |
| Step 1 | Naive vs resilient architecture overview | 🎨 Generated |
| Step 2 | Team simulation workflow | 🎨 Generated |
| Step 3 | Metrics & token efficiency comparison | 🎨 Generated |
| Step 4 | GitHub Pages deployment architecture | 🎨 Generated |

> **Note:** To generate production-quality images, run the Gemini generation endpoint:
> ```bash
> curl -X POST http://localhost:3000/api/infographics/generate \
>   -H "Content-Type: application/json" \
>   -d '{"topic": "claude-command-architecture", "style": "architectural-diagram"}'
> ```
