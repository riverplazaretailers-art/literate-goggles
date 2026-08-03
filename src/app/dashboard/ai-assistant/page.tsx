"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Bot, Send, Sparkles, TrendingUp, FileText, BarChart3, Target, User } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ──

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface QuickAction {
  label: string;
  icon: React.ReactNode;
  prompt: string;
  color: string;
}

// ── Quick Actions ──

const quickActions: QuickAction[] = [
  {
    label: "Find trending tech products",
    icon: <TrendingUp className="h-4 w-4" />,
    prompt: "Find trending products in tech accessories",
    color: "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900",
  },
  {
    label: "Write a product description",
    icon: <FileText className="h-4 w-4" />,
    prompt: "Write a product description for wireless earbuds",
    color: "border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-950 dark:text-purple-300 dark:hover:bg-purple-900",
  },
  {
    label: "Create a TikTok ad",
    icon: <Sparkles className="h-4 w-4" />,
    prompt: "Create a TikTok ad script for a yoga mat",
    color: "border-pink-200 bg-pink-50 text-pink-700 hover:bg-pink-100 dark:border-pink-800 dark:bg-pink-950 dark:text-pink-300 dark:hover:bg-pink-900",
  },
  {
    label: "Analyze my conversion rate",
    icon: <BarChart3 className="h-4 w-4" />,
    prompt: "Analyze my store's conversion rate and give me tips to improve it",
    color: "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 dark:hover:bg-emerald-900",
  },
  {
    label: "Suggest a profitable niche",
    icon: <Target className="h-4 w-4" />,
    prompt: "Suggest a profitable niche for my dropshipping store",
    color: "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300 dark:hover:bg-amber-900",
  },
];

// ── Simple markdown-like rendering for AI messages ──

function renderContent(content: string): React.ReactNode {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];

  let inCodeBlock = false;

  lines.forEach((line, i) => {
    // Bold: **text**
    const processBold = (text: string): React.ReactNode => {
      const parts = text.split(/(\*\*[^*]+\*\*)/g);
      return parts.map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={j} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });
    };

    // Inline code: `text`
    const processInline = (text: string): React.ReactNode => {
      const parts = text.split(/(`[^`]+`)/g);
      return parts.map((part, j) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={j} className="rounded bg-gray-200 px-1 py-0.5 text-xs font-mono dark:bg-gray-700">
              {part.slice(1, -1)}
            </code>
          );
        }
        return processBold(part);
      });
    };

    // Handle code blocks
    if (line.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      return;
    }

    if (inCodeBlock) {
      elements.push(
        <div key={i} className="font-mono text-xs bg-gray-100 dark:bg-gray-800 px-3 py-1 border-l-2 border-gray-300 dark:border-gray-600">
          {line}
        </div>,
      );
      return;
    }

    // Headings
    if (line.startsWith("### ")) {
      elements.push(
        <h4 key={i} className="mt-3 mb-1 text-sm font-semibold text-gray-800 dark:text-gray-200">
          {processBold(line.slice(4))}
        </h4>,
      );
      return;
    }
    if (line.startsWith("## ")) {
      elements.push(
        <h3 key={i} className="mt-3 mb-1 text-base font-semibold text-gray-800 dark:text-gray-200">
          {processBold(line.slice(3))}
        </h3>,
      );
      return;
    }
    if (line.startsWith("# ")) {
      elements.push(
        <h2 key={i} className="mt-4 mb-2 text-lg font-bold text-gray-900 dark:text-gray-100">
          {processBold(line.slice(2))}
        </h2>,
      );
      return;
    }

    // Horizontal rule
    if (line.trim() === "---") {
      elements.push(<hr key={i} className="my-3 border-gray-200 dark:border-gray-700" />);
      return;
    }

    // Empty line
    if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
      return;
    }

    // Table row approximation — detect pipe | separators
    if (line.includes("|") && line.trim().startsWith("|")) {
      const cells = line.split("|").filter((c) => c.trim() !== "");
      const isHeader = cells.some((c) => /^-{2,}$/.test(c.trim()));
      if (!isHeader) {
        elements.push(
          <div key={i} className="flex gap-2 text-xs">
            {cells.map((cell, ci) => (
              <span
                key={ci}
                className="flex-1 border border-gray-200 dark:border-gray-700 px-2 py-1 rounded"
              >
                {processInline(cell.trim())}
              </span>
            ))}
          </div>,
        );
      }
      return;
    }

    // Regular paragraph
    elements.push(
      <p key={i} className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        {processInline(line)}
      </p>,
    );
  });

  return <div className="space-y-0">{elements}</div>;
}

// ── Typing Indicator ──

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 px-1">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/40">
        <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
      </div>
      <div className="rounded-2xl rounded-tl-md bg-gray-100 px-4 py-3 dark:bg-gray-800">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:0ms] dark:bg-gray-500" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms] dark:bg-gray-500" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms] dark:bg-gray-500" />
        </div>
      </div>
    </div>
  );
}

// ── Welcome State ──

function WelcomeState({ onSend }: { onSend: (message: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {/* Logo */}
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/25">
        <Bot className="h-10 w-10 text-white" />
      </div>

      <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-gray-100">
        DropAI Assistant
      </h2>
      <p className="mb-8 max-w-md text-center text-sm text-gray-500 dark:text-gray-400">
        Your built-in AI advisor for product research, copywriting, ad scripts, and
        analytics. Ask me anything about your store!
      </p>

      {/* Quick Action Chips */}
      <div className="flex flex-wrap justify-center gap-2 max-w-lg">
        {quickActions.map((action) => (
          <button
            key={action.label}
            onClick={() => onSend(action.prompt)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]",
              action.color,
            )}
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>

      <p className="mt-8 text-xs text-gray-400 dark:text-gray-500">
        Try clicking a suggestion above or type your own question
      </p>
    </div>
  );
}

// ── Main Chat Component ──

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Send message to API
  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      const userMessage: Message = { role: "user", content: content.trim() };
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setIsLoading(true);
      setError(null);

      try {
        // Build messages array for the API
        const allMessages = [...messages, userMessage].map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const res = await fetch("/api/ai/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: allMessages }),
        });

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.error || `Request failed (${res.status})`);
        }

        const data = await res.json();

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.content || data.reply || "I didn't get a response — try again?" },
        ]);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Something went wrong";
        setError(message);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Sorry, I ran into a hiccup processing your request. Please try again — I'm here and ready to help!",
          },
        ]);
      } finally {
        setIsLoading(false);
        // Refocus input after response
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    },
    [messages, isLoading],
  );

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  // Handle key press — Enter to send, Shift+Enter for newline
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] flex-col">
      {/* Header */}
      <div className="mb-4 shrink-0">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">AI Assistant</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Your built-in AI advisor for product research, copywriting, ad scripts, and analytics
        </p>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="mb-3 shrink-0 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          <p>{error}</p>
          <button
            onClick={() => setError(null)}
            className="mt-1 text-xs underline hover:no-underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Chat area */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {messages.length === 0 ? (
            <WelcomeState onSend={sendMessage} />
          ) : (
            <div className="space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex items-start gap-3",
                    msg.role === "user" ? "flex-row-reverse" : "flex-row",
                  )}
                >
                  {/* Avatar */}
                  {msg.role === "user" ? (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  ) : (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/40">
                      <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                  )}

                  {/* Bubble */}
                  <div
                    className={cn(
                      "max-w-[75%] rounded-2xl px-4 py-3",
                      msg.role === "user"
                        ? "rounded-tr-md bg-blue-600 text-white"
                        : "rounded-tl-md bg-gray-100 dark:bg-gray-700/50",
                    )}
                  >
                    {msg.role === "user" ? (
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      renderContent(msg.content)
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && <TypingIndicator />}

              {/* Scroll anchor */}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Quick action chips (only after first message) */}
        {messages.length > 0 && (
          <div className="flex gap-2 overflow-x-auto border-t border-gray-100 px-4 py-2 dark:border-gray-700">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => sendMessage(action.prompt)}
                disabled={isLoading}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed",
                  action.color,
                )}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        )}

        {/* Input area */}
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 border-t border-gray-200 px-4 py-3 dark:border-gray-700"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={messages.length === 0 ? "Ask me anything about your store..." : "Type your message..."}
            disabled={isLoading}
            className="flex-1 resize-none rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:placeholder:text-gray-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Send message"
          >
            {isLoading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
