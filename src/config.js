export const apiUrl = (import.meta.env.VITE_API_URL || 'https://ai-chatbot-backend-ouvg.onrender.com').replace(/\/+$/, '');
export const demo = new URLSearchParams(window.location.search).has('demo');
