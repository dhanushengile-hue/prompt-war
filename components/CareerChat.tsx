import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Sparkles,
  RotateCcw,
  ShieldCheck,
  CornerDownRight,
  Loader2,
} from "lucide-react";
import { Streamdown } from "streamdown";
import { trpc } from "@/lib/trpc";
import type { DemoState } from "@/lib/demoState";
import { tracks, opportunities, jobs } from "@/lib/career";

type ChatMessage = { role: "user" | "assistant"; content: string };
export default function CareerChat({
  state,
  initialPrompt,
  clearPrompt,
}: {
  state: DemoState;
  initialPrompt: string;
  clearPrompt: () => void;
}) {
  const track = tracks[state.trackId];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState(initialPrompt);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const chat = trpc.careerAgent.chat.useMutation();
  useEffect(() => {
    if (initialPrompt) {
      setInput(initialPrompt);
      clearPrompt();
    }
  }, [initialPrompt, clearPrompt]);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, chat.isPending]);
  const send = async (question = input) => {
    if (!question.trim() || chat.isPending) return;
    const trimmed = question.trim().slice(0, 3000);
    setInput(trimmed);
    setError("");
    const next: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    const last = next.slice(-11);
    try {
      const reply = await chat.mutateAsync({
        messages: last,
        context: {
          name: state.name,
          track: track.title,
          skills: track.skills,
          completed: track.milestones
            .filter(item => state.completed.includes(item.id))
            .map(item => item.title),
          nextMilestone:
            track.milestones.find(item => !state.completed.includes(item.id))
              ?.title || "All milestones completed—review your portfolio",
          project: track.project.title,
          projectCount: state.projects.length,
          projectEvidence: state.projects.slice(-6).map(item => ({
            title: item.title.slice(0, 100),
            description: item.description.slice(0, 300),
          })),
          completedLearning: Object.values(tracks)
            .flatMap(item => item.courses)
            .filter(item => state.completedCourses.includes(item.id))
            .map(item => item.title)
            .slice(0, 12),
          savedRoles: jobs
            .filter(item => state.savedJobs.includes(item.id))
            .map(item => item.title),
          savedOpportunities: opportunities
            .filter(item => state.saved.includes(item.id))
            .map(item => item.title),
          bio: state.bio,
        },
      });
      setMessages([...next, { role: "assistant", content: reply.content }]);
      setInput("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Nova couldn't connect. Please try again."
      );
    }
  };
  return (
    <div className="chat-layout">
      <div className="chat-main panel">
        <div className="chat-header">
          <div className="nova-mark">
            <Sparkles size={22} />
          </div>
          <div>
            <h2>Meet Nova, your career copilot</h2>
            <p>
              <span className="status-dot" /> Connected to your journey
            </p>
          </div>
          <button
            className="icon-button"
            title="Clear this conversation"
            aria-label="Clear conversation"
            disabled={chat.isPending}
            onClick={() => {
              setMessages([]);
              setError("");
            }}
          >
            <RotateCcw size={18} />
          </button>
        </div>
        <div className="chat-messages" aria-live="polite">
          {!messages.length && (
            <div className="chat-welcome">
              <div className="nova-mark big">
                <Sparkles size={32} />
              </div>
              <h3>
                A clearer path starts
                <br />
                with a good question.
              </h3>
              <p>
                Hi {state.name.split(" ")[0]}, I know your{" "}
                {track.title.toLowerCase()} roadmap. Let's turn what you know
                into what you do next.
              </p>
              <div className="suggestions">
                {[
                  "What should I focus on this week?",
                  "Help me choose a portfolio project",
                  "How can I become internship-ready?",
                ].map(text => (
                  <button
                    key={text}
                    onClick={() => void send(text)}
                    disabled={chat.isPending}
                  >
                    <CornerDownRight size={16} />
                    {text}
                    <ArrowUp size={14} />
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((item, index) => (
            <div className={`chat-bubble ${item.role}`} key={index}>
              <span className="bubble-label">
                {item.role === "assistant" ? "NOVA" : "YOU"}
              </span>
              <Streamdown>{item.content}</Streamdown>
            </div>
          ))}
          {chat.isPending && (
            <div className="chat-thinking">
              <Loader2 className="spin" size={17} /> Nova is connecting the
              dots…
            </div>
          )}
          {error && (
            <div role="alert" className="error-box">
              {error}
              <button onClick={() => void send()} disabled={chat.isPending}>
                Retry message
              </button>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <form
          className="chat-compose"
          onSubmit={event => {
            event.preventDefault();
            void send();
          }}
        >
          <textarea
            aria-label="Message Nova"
            placeholder="Ask about your next career step…"
            value={input}
            maxLength={3000}
            rows={2}
            disabled={chat.isPending}
            onChange={event => setInput(event.target.value)}
            onKeyDown={event => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send();
              }
            }}
          />
          <button
            aria-label="Send message"
            disabled={!input.trim() || chat.isPending}
          >
            <ArrowUp size={20} />
          </button>
        </form>
        <p className="chat-footnote">
          <ShieldCheck size={13} /> AI guidance, not guarantees. Check important
          advice before acting.
        </p>
      </div>
      <aside className="chat-context">
        <span className="eyebrow">YOUR CONNECTED CONTEXT</span>
        <h3>
          Not another
          <br />
          blank chat box.
        </h3>
        <p>
          Nova sees the whole picture, so you don't have to start from scratch.
        </p>
        <div className="context-item">
          <span>Career direction</span>
          <strong>{track.title}</strong>
        </div>
        <div className="context-item">
          <span>Milestones completed</span>
          <strong>
            {
              track.milestones.filter(item => state.completed.includes(item.id))
                .length
            }{" "}
            of {track.milestones.length}
          </strong>
        </div>
        <div className="context-item">
          <span>Project evidence</span>
          <strong>
            {state.projects.length} project
            {state.projects.length !== 1 ? "s" : ""} added
          </strong>
        </div>
        <div className="context-item">
          <span>Opportunities saved</span>
          <strong>{state.saved.length}</strong>
        </div>
        <div className="context-note">
          Demo profile data is sent to the AI service when you message Nova.
          Don't enter sensitive personal information.
        </div>
      </aside>
    </div>
  );
}
