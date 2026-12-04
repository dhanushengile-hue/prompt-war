import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Code2,
  Check,
  Circle,
  BookOpen,
  Flag,
  Compass,
  Bookmark,
  Clock3,
  Zap,
  Target,
  Layers3,
} from "lucide-react";
import {
  tracks,
  opportunities,
  milestonesProgress,
  readinessScore,
} from "@/lib/career";
import type { DemoState } from "@/lib/demoState";
import { SectionHeading, Tag, Progress, ScoreRing } from "./CareerUI";

export type JourneyProps = {
  state: DemoState;
  update: (patch: Partial<DemoState>) => void;
  navigate: (page: string) => void;
  ask: (text: string) => void;
};
export default function CareerDashboard({
  state,
  navigate,
  ask,
}: JourneyProps) {
  const track = tracks[state.trackId];
  const progress = milestonesProgress(state.completed, track);
  const readiness = readinessScore(
    state.completed,
    state.projects.length,
    !!state.bio.trim(),
    track
  );
  const next = track.milestones.find(
    item => !state.completed.includes(item.id)
  );
  const completedCount = track.milestones.filter(item =>
    state.completed.includes(item.id)
  ).length;
  return (
    <>
      <div className="page-intro">
        <div>
          <span className="eyebrow">
            A LITTLE DIRECTION. A LOT OF POSSIBILITY.
          </span>
          <h1>
            Good to see you, {state.name.split(" ")[0]}
            <span className="greeting-dot">.</span>
          </h1>
          <p>
            Your future doesn't need to be figured out. Just your next step.
          </p>
        </div>
        <button
          className="button secondary compact"
          onClick={() => navigate("discover")}
        >
          <Compass size={16} /> Explore my direction
        </button>
      </div>
      <div className="hero-row">
        <section className="journey-hero">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <span className="status-dot" /> YOUR CAREER, CONNECTED
            </span>
            <h2>
              Big ambitions.
              <br />
              <span>Small, clear steps.</span>
            </h2>
            <p>
              You're exploring <strong>{track.title.toLowerCase()}</strong>.
              <br />
              Let's turn that curiosity into your next chapter.
            </p>
            <button className="button lime" onClick={() => navigate("roadmap")}>
              Continue my journey <ArrowUpRight size={18} />
            </button>
          </div>
          <div
            className="path-visual"
            aria-label="Connected student career journey"
          >
            <span className="path-label">THE WAY FORWARD</span>
            <div className="path-line" />
            <div className="path-stop first">
              <div>
                <Compass size={20} />
              </div>
              <span>Discover</span>
              <small>A direction that fits</small>
            </div>
            <div className="path-stop second">
              <div>
                <Code2 size={20} />
              </div>
              <span>Build</span>
              <small>Skills into evidence</small>
            </div>
            <div className="path-stop third">
              <div>
                <Flag size={20} />
              </div>
              <span>Become</span>
              <small>Your next chapter</small>
            </div>
          </div>
          <span className="hero-index">01 — KEEP MOVING FORWARD</span>
        </section>
        <section className="advisor-card">
          <div className="advisor-top">
            <div className="nova-mark">
              <Sparkles size={20} />
            </div>
            <Tag tone="green">YOUR AI COPILOT</Tag>
          </div>
          <h3>
            A little stuck?
            <br />
            Let's find your next move.
          </h3>
          <p>
            Nova connects your interests, skills, and goals into advice that
            makes sense for you.
          </p>
          <button
            className="advisor-prompt"
            onClick={() => ask("What should I focus on this week?")}
          >
            <span>What should I focus on this week?</span>
            <ArrowUpRight size={19} />
          </button>
          <button className="text-link" onClick={() => navigate("agent")}>
            Talk to Nova <ArrowRight size={15} />
          </button>
        </section>
      </div>
      <div className="stats-row">
        <button className="stat-card" onClick={() => navigate("jobs")}>
          <div className="stat-top">
            <span>Readiness · demo score</span>
            <Target size={17} />
          </div>
          <div className="stat-value">
            {readiness}
            <small>/ 100</small>
            <span className="stat-caption green">Building momentum</span>
          </div>
          <Progress value={readiness} label="Illustrative career readiness" />
        </button>
        <button className="stat-card" onClick={() => navigate("roadmap")}>
          <div className="stat-top">
            <span>Roadmap progress</span>
            <Flag size={17} />
          </div>
          <div className="stat-value">
            {progress}
            <small>%</small>
            <span className="stat-caption">
              {completedCount} of {track.milestones.length} milestones
            </span>
          </div>
          <Progress value={progress} label="Roadmap progress" />
        </button>
        <button className="stat-card" onClick={() => navigate("projects")}>
          <div className="stat-top">
            <span>Projects showcased</span>
            <Layers3 size={17} />
          </div>
          <div className="stat-value">
            {String(state.projects.length).padStart(2, "0")}
            <span className="stat-caption">Turn learning into proof</span>
          </div>
          <span className="stat-bottom">
            Your portfolio starts here <ArrowUpRight size={14} />
          </span>
        </button>
        <button className="stat-card" onClick={() => navigate("opportunities")}>
          <div className="stat-top">
            <span>Opportunities saved</span>
            <Bookmark size={17} />
          </div>
          <div className="stat-value">
            {String(state.saved.length).padStart(2, "0")}
            <span className="stat-caption">Make your next connection</span>
          </div>
          <span className="stat-bottom">
            Explore what's out there <ArrowUpRight size={14} />
          </span>
        </button>
      </div>
      <div className="dashboard-columns">
        <div className="dashboard-left">
          <SectionHeading
            title="Your path, one step at a time"
            action="Full roadmap"
            onAction={() => navigate("roadmap")}
          />
          <section className="panel roadmap-preview">
            <div className="roadmap-top">
              <div className="track-icon">
                <Code2 size={21} />
              </div>
              <div>
                <span className="eyebrow">YOUR CURRENT DIRECTION</span>
                <h3>{track.title}</h3>
              </div>
              <Tag tone="green">{progress}% complete</Tag>
            </div>
            <div className="milestone-preview">
              {track.milestones.slice(0, 3).map((item, index) => {
                const done = state.completed.includes(item.id);
                const active = item.id === next?.id;
                return (
                  <button
                    key={item.id}
                    className={`milestone-row ${done ? "done" : ""} ${active ? "active" : ""}`}
                    onClick={() => navigate("roadmap")}
                  >
                    <span className="milestone-node">
                      {done ? (
                        <Check size={16} />
                      ) : (
                        String(index + 1).padStart(2, "0")
                      )}
                    </span>
                    <span className="milestone-copy">
                      <strong>{item.title}</strong>
                      <small>
                        {item.week} ·{" "}
                        {done
                          ? "Completed—nice work!"
                          : active
                            ? "Your next step"
                            : "Coming up"}
                      </small>
                    </span>
                    {active ? (
                      <Tag tone="green">UP NEXT</Tag>
                    ) : done ? (
                      <Check size={16} className="green-text" />
                    ) : (
                      <Circle size={14} />
                    )}
                  </button>
                );
              })}
            </div>
            <button
              className="roadmap-footer"
              onClick={() => navigate("roadmap")}
            >
              <span>Consistency, not perfection. You've got this.</span>
              <ArrowRight size={16} />
            </button>
          </section>
        </div>
        <div className="dashboard-right">
          <SectionHeading title="Made for your next move" />
          <section className="next-card">
            <span className="next-icon">
              <BookOpen size={21} />
            </span>
            <Tag>RECOMMENDED LEARNING</Tag>
            <h3>{track.courses[0].title}</h3>
            <p>A focused learning session to move your roadmap forward.</p>
            <div className="learning-meta">
              <span>
                <Clock3 size={14} />
                {track.courses[0].duration}
              </span>
              <span>Self-paced</span>
            </div>
            <button
              className="button secondary"
              onClick={() => navigate("learn")}
            >
              Explore learning <ArrowUpRight size={16} />
            </button>
          </section>
          <div className="small-insight">
            <Zap size={18} />
            <p>
              <strong>One skill. One small project.</strong>
              <br />
              That's enough to make today count.
            </p>
          </div>
        </div>
      </div>
      <SectionHeading
        title="Open doors, new possibilities"
        subtitle="A few ways to learn beyond the classroom. Sample opportunities for this demo."
        action="All opportunities"
        onAction={() => navigate("opportunities")}
      />
      <div className="opportunity-preview-grid">
        {opportunities.slice(0, 3).map((item, index) => (
          <button
            className={`opportunity-preview opportunity-${index}`}
            onClick={() => navigate("opportunities")}
            key={item.id}
          >
            <div className="opportunity-preview-top">
              <span className="event-monogram">
                {item.organization.slice(0, 1)}
              </span>
              <Tag>{item.type}</Tag>
            </div>
            <h3>{item.title}</h3>
            <p>{item.organization}</p>
            <div>
              <span>{item.location}</span>
              <ArrowUpRight size={18} />
            </div>
          </button>
        ))}
      </div>
    </>
  );
}
