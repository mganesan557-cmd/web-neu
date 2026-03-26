import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, LoaderCircle, MessageCircle, Minimize2, Send, User } from "lucide-react";
import { getChatProviderLabel, sendChatMessage, type ChatHistoryMessage } from "@/lib/chatbot";

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

const quickPrompts = [
  "Tell me about Web Neu",
  "How fast can you build my site?",
  "Can you redesign my website?",
];

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    role: "assistant",
    text: "Hi, I'm the Web Neu assistant. Ask about services, redesigns, responsive websites, or how to start your project.",
  },
];

const toHistory = (messages: ChatMessage[]): ChatHistoryMessage[] =>
  messages.map((message) => ({
    role: message.role,
    content: message.text,
  }));

const SiteChatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const nextIdRef = useRef(initialMessages.length + 1);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const providerLabel = getChatProviderLabel();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const createMessage = (role: ChatMessage["role"], text: string): ChatMessage => ({
    id: nextIdRef.current++,
    role,
    text,
  });

  const submitMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    setOpen(true);
    setInput("");

    const userMessage = createMessage("user", trimmed);
    const requestMessages = [...messages, userMessage];

    setMessages(requestMessages);
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(toHistory(requestMessages));
      setMessages((current) => [...current, createMessage("assistant", reply)]);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "The chatbot could not reach the AI provider right now.";
      setMessages((current) => [
        ...current,
        createMessage(
          "assistant",
          `I couldn't complete that request right now. ${message}`,
        ),
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submitMessage(input);
  };

  return (
    <div className="fixed inset-x-2 bottom-2 z-[60] sm:inset-x-auto sm:bottom-5 sm:right-5">
      {open ? (
        <div className="flex max-h-[min(78vh,42rem)] w-full flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_28px_80px_-30px_rgba(15,23,42,0.45)] sm:w-[23rem]">
          <div className="flex items-center justify-between bg-slate-950 px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <Bot size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold font-sans">Web Neu AI</p>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-xs text-white/70 font-sans">{providerLabel} connected</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Minimize chat"
            >
              <Minimize2 size={17} />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] px-3 py-3 sm:px-4 sm:py-4">
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pb-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-end gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                      <Bot size={15} />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed font-sans ${
                      message.role === "user"
                        ? "rounded-br-md bg-slate-950 text-white"
                        : "rounded-bl-md border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {message.text}
                  </div>
                  {message.role === "user" && (
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                      <User size={15} />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-end gap-2">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                    <Bot size={15} />
                  </div>
                  <div className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-2 font-sans">
                      <LoaderCircle size={15} className="animate-spin" />
                      Thinking...
                    </span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="mb-3 flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void submitMessage(prompt)}
                  disabled={isLoading}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-60 font-sans"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
                className="h-10 flex-1 bg-transparent px-2 text-sm text-slate-800 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed font-sans"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                aria-label="Send message"
              >
                {isLoading ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </form>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="ml-auto flex items-center gap-3 rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_20px_55px_-24px_rgba(15,23,42,0.55)] transition-transform hover:scale-[1.02] font-sans"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <MessageCircle size={18} />
          </span>
          <span>Chat with Web Neu</span>
        </button>
      )}
    </div>
  );
};

export default SiteChatbot;
