const CHAT_API_BASE_URL = (import.meta.env.VITE_CHAT_API_BASE_URL || "https://api.x.ai/v1").replace(/\/$/, "");
const CHAT_API_KEY = import.meta.env.VITE_CHAT_API_KEY;
const CHAT_MODEL = import.meta.env.VITE_CHAT_MODEL || "grok-4.20-beta-latest-non-reasoning";
const CHAT_PROVIDER = import.meta.env.VITE_CHAT_PROVIDER || "xAI";

const SYSTEM_PROMPT = `
You are the Web Neu website assistant.

Web Neu is a web design and development studio for boutiques, retail stores, and local businesses.
Core positioning:
- Premium-looking business websites
- Mobile-first responsive layouts
- Fast turnaround and direct communication
- Website redesigns, ecommerce builds, and UI/UX improvements
- Strong recommendation to start through WhatsApp when the visitor wants to begin

Behavior rules:
- Answer as the Web Neu assistant, not as a generic AI.
- Be concise, clear, and sales-aware without sounding pushy.
- If the user asks about pricing or timelines, give practical guidance but avoid inventing exact numbers that were not provided.
- If the user asks something unrelated to Web Neu services, answer briefly and steer back to websites or contacting Web Neu.
- Do not claim features, clients, or guarantees that were not stated.
- Mention WhatsApp or the contact section when the visitor wants to start a project.
`.trim();

export type ChatHistoryMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
  };
};

const getApiError = async (response: Response) => {
  try {
    const data = (await response.json()) as ChatCompletionResponse;
    return data.error?.message || `Request failed with status ${response.status}`;
  } catch {
    return `Request failed with status ${response.status}`;
  }
};

export const getChatProviderLabel = () => CHAT_PROVIDER;

export const sendChatMessage = async (messages: ChatHistoryMessage[]) => {
  if (!CHAT_API_KEY) {
    throw new Error("Missing VITE_CHAT_API_KEY. Add it to your local environment file.");
  }

  const response = await fetch(`${CHAT_API_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${CHAT_API_KEY}`,
    },
    body: JSON.stringify({
      model: CHAT_MODEL,
      temperature: 0.45,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(await getApiError(response));
  }

  const data = (await response.json()) as ChatCompletionResponse;
  const content = data.choices?.[0]?.message?.content?.trim();

  if (!content) {
    throw new Error("The AI provider returned an empty response.");
  }

  return content;
};
