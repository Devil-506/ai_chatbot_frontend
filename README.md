**[Portfolio de génie biomédical · Biomedical engineering projects](PORTFOLIO.md)**

[SafeWatch](https://github.com/Devil-506/safewatch) · [E-Nose Digital Twin](https://github.com/Devil-506/Enose-Digital-Twin-Pro) · [CardioSignal AI](https://github.com/Devil-506/CardioSignal-AI)

[Explorer les erreurs du modèle de radiographie](https://ai-chatbot-frontend-bay.vercel.app/labs/seuil.html) · [Simuler une perte de signal](https://ai-chatbot-frontend-bay.vercel.app/labs/mouvement.html) · [Comparer les capteurs](https://ai-chatbot-frontend-bay.vercel.app/labs/capteurs.html)

# ConnectCare

A French-language React chat interface for exploring health communication with fictional examples. Try the local demo without an account, a backend or an API key.

[Try ConnectCare in your browser](https://ai-chatbot-frontend-bay.vercel.app/?demo)

<img align="right" width="235" src="docs/chat.png" alt="ConnectCare on mobile with two preset questions and a message field">

## Try it locally

Use Node.js 22.12 or newer and npm.

```bash
npm ci
npm run dev -- --host 127.0.0.1
```

Open [the local demo](http://127.0.0.1:5173/?demo). If Vite chooses another port, append `?demo` to the URL it prints.

1. Open the robot button in the upper-right corner.
2. Choose **Vocabulaire** for a scripted ECG example.
3. Type a fictional message and press Enter. The local demo acknowledges free text with a fixed reply.
4. Use the menu to download a transcript or start again.

<br clear="right">

## How the two modes work

- **Local demo** with `?demo` skips the health request and Socket.IO connection. Replies come from the [chat component](src/components/FloatingChatBubble.jsx). Reloading clears the conversation.
- **Connected mode** without the query parameter contacts the configured remote service. Messages leave the browser. The backend is maintained separately and availability can vary. Use only invented examples.

To supply a different backend, set `VITE_API_URL` in an untracked `.env.local` and restart Vite. The server must expose `GET /api/health`, accept the Socket.IO event `send_message` with `{ message }` and return `streaming_response` with `{ text, partial }`. The client expects cumulative text until the final response. Vite settings are public, so keep secrets out of them.

## Production build

Run `npm run build` and then `npm run preview`. Open the printed URL with `?demo` to check the built application locally.

This interface is an educational prototype. It does not provide diagnosis, emergency support or medical advice. Never enter personal health information.
