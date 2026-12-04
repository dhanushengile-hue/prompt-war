import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Code2,
  Compass,
  Plus,
  ExternalLink,
  MapPin,
  CalendarDays,
  Clock3,
  Sparkles,
  FileText,
  Layers3,
  Pencil,
  Trash2,
  ShieldCheck,
  BriefcaseBusiness,
  BookOpen,
  Target,
} from "lucide-react";
import {
  tracks,
  opportunities,
  jobs,
  milestonesProgress,
  readinessScore,
  type TrackId,
} from "@/lib/career";
import { safeLink, type Project } from "@/lib/demoState";
import type { JourneyProps } from "./CareerDashboard";
import { SectionHeading, Tag, Progress, ScoreRing, Modal } from "./CareerUI";
import { toast } from "sonner";
import CareerSnapshot from "./CareerSnapshot";

const pageCopy: Record<
  string,
  { eyebrow: string; title: string; description: string }
> = {
  discover: {
    eyebrow: "01 / DISCOVER",
    title: "Find a direction that feels like you.",
    description:
      "Your interests are a starting point, not a box. Explore a path, and change it whenever you grow.",
  },
  roadmap: {
    eyebrow: "02 / YOUR ROADMAP",
    title: "A big goal. A clear way forward.",
    description:
      "Turn your direction into weekly milestones. Small wins are how the bigger picture comes together.",
  },
  learn: {
    eyebrow: "03 / LEARN & UPSKILL",
    title: "Learn with a little more intention.",
    description:
      "No endless course lists. Just useful resources connected to the direction you're exploring.",
  },
  projects: {
    eyebrow: "04 / BUILD & SHOWCASE",
    title: "Don't just learn it. Make something.",
    description:
      "Turn your skills into evidence. A small, thoughtful project says more than another certificate.",
  },
  opportunities: {
    eyebrow: "05 / OPPORTUNITIES",
    title: "Growth happens outside the syllabus.",
    description:
      "Find a challenge, meet your people, and put your skills to work. These are illustrative demo listings.",
  },
  profile: {
    eyebrow: "06 / PROFESSIONAL IDENTITY",
    title: "Tell the story of what you're becoming.",
    description:
      "A clear introduction and a little evidence can go a long way. This is your editable demo profile.",
  },
  jobs: {
    eyebrow: "07 / INTERNSHIPS & JOBS",
    title: "Your first opportunity starts with readiness.",
    description:
      "See what roles ask for—and how you can get there. These sample roles are not open applications.",
  },
  agent: {
    eyebrow: "08 / YOUR AI CAREER AGENT",
    title: "All your next steps. One copilot.",
    description:
      "A real AI guide that connects the dots across your career journey.",
  },
};
export function PageIntro({
  page,
  children,
}: {
  page: string;
  children?: React.ReactNode;
}) {
  const copy = pageCopy[page];
  return (
    <div className="page-intro inner-intro">
      <div>
        <span className="eyebrow">{copy.eyebrow}</span>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
      </div>
      {children}
    </div>
  );
}

export function DiscoverPage({ state, update, navigate, ask }: JourneyProps) {
  const [interest, setInterest] = useState<TrackId>(state.trackId);
  const [assessed, setAssessed] = useState(false);
  return (
    <>
      <PageIntro page="discover" />
      <CareerSnapshot trackId={state.trackId} />
      <section className="discovery-question panel">
        <div className="number-label">START WITH CURIOSITY</div>
        <h2>What kind of work gives you energy?</h2>
        <p>
          Choose what you're curious about right now. This quick reflection
          isn't a psychometric assessment.
        </p>
        <div className="interest-options">
          {(
            [
              [
                "frontend",
                "Making things people can use",
                "I enjoy building interfaces and solving practical problems.",
              ],
              [
                "data",
                "Finding stories in numbers",
                "I like patterns, experiments, and understanding why.",
              ],
              [
                "product",
                "Understanding people and ideas",
                "I like asking questions and connecting people with solutions.",
              ],
            ] as const
          ).map(([id, title, text]) => (
            <button
              className={`interest-option ${interest === id ? "selected" : ""}`}
              key={id}
              onClick={() => {
                setInterest(id);
                setAssessed(false);
              }}
            >
              <span>
                {id === "frontend" ? (
                  <Code2 size={24} />
                ) : id === "data" ? (
                  <Target size={24} />
                ) : (
                  <Compass size={24} />
                )}
                {interest === id && <Check size={18} />}
              </span>
              <strong>{title}</strong>
              <p>{text}</p>
            </button>
          ))}
        </div>
        <button className="button primary" onClick={() => setAssessed(true)}>
          Explore my possible direction <ArrowRight size={17} />
        </button>
        {assessed && (
          <div className="reflection-result" role="status">
            <Sparkles size={20} />
            <div>
              <strong>
                {tracks[interest].title} could be a useful place to start.
              </strong>
              <p>
                Your selected interest connects with{" "}
                {tracks[interest].skills.slice(0, 3).join(", ")}. Explore this
                path below, or compare it with Nova.
              </p>
            </div>
          </div>
        )}
      </section>
      <SectionHeading
        title="Three paths worth exploring"
        subtitle="Illustrative suggestions—not a prediction of your career. Your choice updates learning and roadmap recommendations."
      />
      <div className="track-cards">
        {Object.values(tracks).map((track, index) => (
          <section
            className={`panel track-card ${state.trackId === track.id ? "current" : ""}`}
            key={track.id}
          >
            <div className="track-card-top">
              <span className="track-card-number">0{index + 1}</span>
              {state.trackId === track.id ? (
                <Tag tone="green">EXPLORING NOW</Tag>
              ) : assessed && interest === track.id ? (
                <Tag tone="green">YOUR INTEREST</Tag>
              ) : (
                <Tag>TRY A DIRECTION</Tag>
              )}
            </div>
            <h2>{track.title}</h2>
            <p>{track.subtitle}</p>
            <div className="tags">
              {track.skills.slice(0, 4).map(skill => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
            <div className="track-card-bottom">
              <button
                className={`button ${state.trackId === track.id ? "secondary" : "primary"}`}
                onClick={() => {
                  update({ trackId: track.id });
                  toast.success(`Your journey now follows ${track.title}`);
                  navigate("roadmap");
                }}
              >
                {state.trackId === track.id
                  ? "View my roadmap"
                  : "Explore this path"}
                <ArrowUpRight size={16} />
              </button>
            </div>
          </section>
        ))}
      </div>
      <div className="wide-note">
        <Sparkles size={22} />
        <div>
          <strong>You don't have to choose forever.</strong>
          <p>
            A direction is a hypothesis. Learn a little, build a little, and see
            what feels right.
          </p>
        </div>
        <button
          className="text-link"
          onClick={() =>
            ask(
              "Help me compare frontend development, data analysis, and product design based on my current interests."
            )
          }
        >
          Compare with Nova <ArrowUpRight size={16} />
        </button>
      </div>
    </>
  );
}
export function RoadmapPage({ state, update, navigate, ask }: JourneyProps) {
  const track = tracks[state.trackId];
  const progress = milestonesProgress(state.completed, track);
  return (
    <>
      <PageIntro page="roadmap">
        <button
          className="button secondary compact"
          onClick={() => navigate("discover")}
        >
          Change direction <Compass size={16} />
        </button>
      </PageIntro>
      <div className="roadmap-page-grid">
        <section className="panel roadmap-full">
          <div className="roadmap-top">
            <div className="track-icon">
              <Code2 size={23} />
            </div>
            <div>
              <span className="eyebrow">YOUR EXPLORATION PATH</span>
              <h2>{track.title}</h2>
            </div>
            <Tag tone="green">{progress}% complete</Tag>
          </div>
          <Progress value={progress} label="Your roadmap completion" />
          <div className="full-milestones">
            {track.milestones.map((item, index) => {
              const done = state.completed.includes(item.id);
              return (
                <div
                  className={`full-milestone ${done ? "done" : ""}`}
                  key={item.id}
                >
                  <button
                    className="milestone-node"
                    aria-label={`${done ? "Mark incomplete" : "Complete"}: ${item.title}`}
                    onClick={() =>
                      update({
                        completed: done
                          ? state.completed.filter(id => id !== item.id)
                          : [...state.completed, item.id],
                      })
                    }
                  >
                    {done ? (
                      <Check size={19} />
                    ) : (
                      String(index + 1).padStart(2, "0")
                    )}
                  </button>
                  <div>
                    <span className="eyebrow">{item.week}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <div className="milestone-actions">
                      <button
                        className={`button compact ${done ? "secondary" : "primary"}`}
                        onClick={() => {
                          update({
                            completed: done
                              ? state.completed.filter(id => id !== item.id)
                              : [...state.completed, item.id],
                          });
                          if (!done)
                            toast.success("A small win, a big step forward.");
                        }}
                      >
                        {done ? "Completed" : "Mark as complete"}
                        <Check size={15} />
                      </button>
                      <button
                        className="text-link"
                        onClick={() =>
                          navigate(index < 2 ? "learn" : "projects")
                        }
                      >
                        {index < 2 ? "Find a resource" : "Build something"}
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <aside>
          <section className="panel focus-card">
            <Tag tone="green">FOCUS OVER FOMO</Tag>
            <h3>Your plan, not a race.</h3>
            <p>
              The week labels are a suggested pace, not deadlines. Spend more
              time where you need it.
            </p>
            <div className="tags">
              {track.skills.map(skill => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
            <button
              className="button secondary"
              onClick={() =>
                ask(
                  `Break down my next ${track.title} milestone into a practical 7-day plan.`
                )
              }
            >
              Make a weekly plan
              <Sparkles size={16} />
            </button>
          </section>
          <div className="small-insight">
            <ShieldCheck size={18} />
            <p>
              Progress is self-reported and saved in this browser. It isn't a
              verified skill assessment.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
export function LearnPage({ state, update, navigate, ask }: JourneyProps) {
  const track = tracks[state.trackId];
  return (
    <>
      <PageIntro page="learn" />
      <div className="learning-banner">
        <BookOpen size={25} />
        <div>
          <span className="eyebrow">CONNECTED TO YOUR GOAL</span>
          <h3>{track.title}</h3>
        </div>
        <button className="text-link" onClick={() => navigate("roadmap")}>
          See my roadmap
          <ArrowUpRight size={16} />
        </button>
      </div>
      <SectionHeading
        title="Less scrolling. More learning."
        subtitle="Open educational resources selected for your current track. Completion is self-reported."
      />
      <div className="course-grid">
        {track.courses.map((course, index) => {
          const done = state.completedCourses.includes(course.id);
          return (
            <section className="panel course-card" key={course.id}>
              <div className={`course-art course-art-${index}`}>
                <span>
                  {index === 0 ? (
                    <Code2 size={50} strokeWidth={1.4} />
                  ) : index === 1 ? (
                    <Layers3 size={50} strokeWidth={1.4} />
                  ) : (
                    <BookOpen size={50} strokeWidth={1.4} />
                  )}
                </span>
                <span className="course-art-label">
                  {course.skill.toUpperCase()}
                </span>
              </div>
              <div className="course-body">
                <div className="course-top">
                  <Tag>{course.skill}</Tag>
                  {done && (
                    <Tag tone="green">
                      <Check size={12} /> Completed
                    </Tag>
                  )}
                </div>
                <h3>{course.title}</h3>
                <p>{course.provider}</p>
                <div className="learning-meta">
                  <span>
                    <Clock3 size={14} />
                    {course.duration}
                  </span>
                  <span>Free resource</span>
                </div>
                <a
                  className="button primary"
                  href={course.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open learning resource
                  <ExternalLink size={15} />
                </a>
                <button
                  className="text-link completion-link"
                  onClick={() => {
                    update({
                      completedCourses: done
                        ? state.completedCourses.filter(id => id !== course.id)
                        : [...state.completedCourses, course.id],
                    });
                    toast.success(
                      done
                        ? "Resource marked incomplete"
                        : "Learning resource completed. Apply it in a project next!"
                    );
                  }}
                >
                  {done ? "Mark incomplete" : "I've completed this resource"}
                  <Check size={14} />
                </button>
              </div>
            </section>
          );
        })}
      </div>
      <div className="wide-note">
        <Sparkles size={23} />
        <div>
          <strong>Want a learning plan that fits your week?</strong>
          <p>
            Tell Nova how much time you have. Make the next step manageable.
          </p>
        </div>
        <button
          className="text-link"
          onClick={() =>
            ask(
              "I have 5 hours this week. Make a focused learning plan for my current career track."
            )
          }
        >
          Plan with Nova
          <ArrowUpRight size={16} />
        </button>
      </div>
    </>
  );
}
export function ProjectsPage({ state, update, navigate, ask }: JourneyProps) {
  const track = tracks[state.trackId];
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ title: "", description: "", url: "" });
  const [error, setError] = useState("");
  const create = () => {
    if (!draft.title.trim() || !draft.description.trim()) {
      setError("Add a project name and a short description.");
      return;
    }
    if (draft.url.trim() && !safeLink(draft.url)) {
      setError(
        "Use a valid https:// or http:// project link, or leave it blank."
      );
      return;
    }
    const project: Project = {
      id: crypto.randomUUID(),
      title: draft.title.trim(),
      description: draft.description.trim(),
      url: draft.url.trim(),
      tags: [],
    };
    update({ projects: [...state.projects, project] });
    setOpen(false);
    setDraft({ title: "", description: "", url: "" });
    setError("");
    toast.success("Project added to your showcase and profile.");
  };
  return (
    <>
      <PageIntro page="projects">
        <button
          className="button primary compact"
          onClick={() => {
            setError("");
            setOpen(true);
          }}
        >
          <Plus size={17} /> Add a project
        </button>
      </PageIntro>
      <section className="project-suggestion">
        <div>
          <span className="hero-eyebrow">
            <Sparkles size={15} /> A PROJECT FOR YOUR PATH
          </span>
          <h2>{track.project.title}</h2>
          <p>{track.project.description}</p>
          <div className="tags">
            {track.project.tags.map(tag => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <button
            className="button lime"
            onClick={() =>
              ask(
                `Help me scope and build this portfolio project: ${track.project.title}. Give me a small MVP and a clear first step.`
              )
            }
          >
            Get a project brief
            <ArrowUpRight size={17} />
          </button>
        </div>
        <div className="project-symbol">
          <Code2 size={84} strokeWidth={1} />
          <span>BUILD → LEARN → SHOW</span>
        </div>
      </section>
      <SectionHeading
        title="Your work, in the spotlight"
        subtitle={`${state.projects.length} project${state.projects.length === 1 ? "" : "s"} in your showcase. These also appear on your professional profile.`}
        action="View my profile"
        onAction={() => navigate("profile")}
      />
      {!state.projects.length ? (
        <div className="empty-state panel">
          <Layers3 size={36} strokeWidth={1.3} />
          <h3>Every portfolio starts with one project.</h3>
          <p>
            Built a class assignment, a weekend experiment, or a small app?
            <br />
            Give it a place to live.
          </p>
          <button
            className="button secondary"
            onClick={() => {
              setError("");
              setOpen(true);
            }}
          >
            <Plus size={16} /> Add your first project
          </button>
        </div>
      ) : (
        <div className="project-grid">
          {state.projects.map(project => (
            <section className="panel showcase-card" key={project.id}>
              <div className="showcase-top">
                <Code2 size={27} />
                <button
                  className="icon-button"
                  aria-label={`Remove ${project.title}`}
                  onClick={() => {
                    update({
                      projects: state.projects.filter(
                        item => item.id !== project.id
                      ),
                    });
                    toast("Project removed from this demo.");
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map(tag => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
              {safeLink(project.url) && (
                <a
                  className="text-link"
                  href={safeLink(project.url)!}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View project <ExternalLink size={15} />
                </a>
              )}
            </section>
          ))}
        </div>
      )}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Give your work a little spotlight."
        description="Add real work or try a sample. Saved locally in this prototype."
      >
        <form
          className="form-stack"
          onSubmit={event => {
            event.preventDefault();
            create();
          }}
        >
          <label>
            Project name
            <input
              value={draft.title}
              maxLength={100}
              placeholder="e.g. Campus event finder"
              onChange={event =>
                setDraft({ ...draft, title: event.target.value })
              }
            />
          </label>
          <label>
            What did you build?
            <textarea
              value={draft.description}
              maxLength={500}
              rows={3}
              placeholder="What problem did it solve? What did you learn?"
              onChange={event =>
                setDraft({ ...draft, description: event.target.value })
              }
            />
          </label>
          <label>
            Project or repository URL <span>(optional)</span>
            <input
              value={draft.url}
              maxLength={500}
              placeholder="https://github.com/…"
              onChange={event =>
                setDraft({ ...draft, url: event.target.value })
              }
            />
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button primary" type="submit">
            Add to my showcase
            <Plus size={16} />
          </button>
        </form>
      </Modal>
    </>
  );
}
export function OpportunitiesPage({ state, update }: JourneyProps) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<
    (typeof opportunities)[number] | null
  >(null);
  const list = opportunities.filter(item =>
    filter === "All" || filter === "Saved"
      ? filter !== "Saved" || state.saved.includes(item.id)
      : item.type === filter
  );
  const toggle = (id: string) => {
    const saved = state.saved.includes(id);
    update({
      saved: saved
        ? state.saved.filter(item => item !== id)
        : [...state.saved, id],
    });
    toast.success(
      saved ? "Opportunity removed from saved" : "Saved to your opportunities"
    );
  };
  return (
    <>
      <PageIntro page="opportunities" />
      <div
        className="filter-row"
        role="group"
        aria-label="Filter opportunities"
      >
        {["All", "Hackathon", "Workshop", "Challenge", "Saved"].map(label => (
          <button
            className={filter === label ? "active" : ""}
            key={label}
            onClick={() => setFilter(label)}
          >
            {label}
            {label === "Saved" && <span>{state.saved.length}</span>}
          </button>
        ))}
      </div>
      <div className="listing-grid">
        {list.map((item, index) => (
          <section className="panel listing-card" key={item.id}>
            <div className={`listing-cover listing-cover-${index}`}>
              <span className="listing-brand">
                {item.organization.slice(0, 1)}
              </span>
              <span className="listing-cover-type">
                {item.type.toUpperCase()}
              </span>
              <Bookmark size={26} strokeWidth={1} />
            </div>
            <div className="listing-body">
              <div className="listing-top">
                <Tag>{item.type}</Tag>
                <button
                  className={`icon-button ${state.saved.includes(item.id) ? "saved" : ""}`}
                  aria-label={`${state.saved.includes(item.id) ? "Unsave" : "Save"} ${item.title}`}
                  onClick={() => toggle(item.id)}
                >
                  <Bookmark
                    size={19}
                    fill={
                      state.saved.includes(item.id) ? "currentColor" : "none"
                    }
                  />
                </button>
              </div>
              <h3>{item.title}</h3>
              <p>{item.organization} · Demo organizer</p>
              <div className="listing-detail">
                <CalendarDays size={15} />
                {item.date}
              </div>
              <div className="listing-detail">
                <MapPin size={15} />
                {item.location}
              </div>
              <div className="tags">
                {item.tags.map(tag => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
              <button
                className="button secondary"
                onClick={() => setSelected(item)}
              >
                Explore opportunity
                <ArrowUpRight size={16} />
              </button>
            </div>
          </section>
        ))}
      </div>
      {!list.length && (
        <div className="empty-state panel">
          <Bookmark size={32} />
          <h3>No saved opportunities yet.</h3>
          <p>Tap a bookmark on any opportunity to keep it here.</p>
          <button className="button secondary" onClick={() => setFilter("All")}>
            Explore all opportunities
            <ArrowRight size={16} />
          </button>
        </div>
      )}
      <Modal
        title={selected?.title || "Opportunity"}
        description="Sample opportunity—no real registration or external submission."
        open={!!selected}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="detail-content">
            <Tag>{selected.type}</Tag>
            <p>{selected.description}</p>
            <div className="listing-detail">
              <CalendarDays size={16} />
              {selected.date}
            </div>
            <div className="listing-detail">
              <MapPin size={16} />
              {selected.location}
            </div>
            <div className="context-note">
              In a production version, this card would connect to a verified
              event page. No registration is available in this demo.
            </div>
            <button
              className="button primary"
              onClick={() => toggle(selected.id)}
            >
              {state.saved.includes(selected.id)
                ? "Remove from saved"
                : "Save this opportunity"}
              <Bookmark size={16} />
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}
export function ProfilePage({ state, update, navigate }: JourneyProps) {
  const track = tracks[state.trackId];
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState({
    name: state.name,
    college: state.college,
    bio: state.bio,
  });
  const [preview, setPreview] = useState(false);
  const download = () => {
    const text = `${state.name}\n${state.college}\nExploring ${track.title}\n\nABOUT\n${state.bio}\n\nSKILLS I'M LEARNING\n${track.skills.join(", ")}\n\nPROJECTS\n${state.projects.length ? state.projects.map(p => `${p.title}\n${p.description}\n${p.url}`).join("\n\n") : "No project evidence added yet."}\n\nGenerated from the CareerOS demo profile. Skills and progress are self-reported.\n`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "CareerOS-profile.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Profile summary downloaded");
  };
  return (
    <>
      <PageIntro page="profile">
        <button
          className="button secondary compact"
          onClick={() => setPreview(true)}
        >
          Preview portfolio
          <ArrowUpRight size={16} />
        </button>
      </PageIntro>
      <div className="profile-grid">
        <section className="panel profile-card">
          <div className="profile-cover">
            <span>ALWAYS A WORK IN PROGRESS.</span>
          </div>
          <div className="profile-card-body">
            <div className="profile-avatar">
              {state.name.slice(0, 1).toUpperCase()}
            </div>
            <button
              className="icon-button edit-profile"
              aria-label="Edit profile"
              onClick={() => {
                setDraft({
                  name: state.name,
                  college: state.college,
                  bio: state.bio,
                });
                setEdit(true);
              }}
            >
              <Pencil size={18} />
            </button>
            <Tag tone="green">OPEN TO LEARNING</Tag>
            <h2>{state.name}</h2>
            <p>{state.college}</p>
            <span className="profile-direction">
              Exploring {track.title.toLowerCase()}
            </span>
            <hr />
            <span className="eyebrow">A LITTLE ABOUT ME</span>
            <p className="bio">
              {state.bio ||
                "Tell your story. A short introduction is a good place to start."}
            </p>
            <span className="eyebrow">SKILLS I'M EXPLORING</span>
            <div className="tags">
              {track.skills.map(skill => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
            <small className="profile-disclaimer">
              Learning interests, not verified qualifications.
            </small>
            <button className="button secondary" onClick={download}>
              <FileText size={16} /> Export profile summary
            </button>
          </div>
        </section>
        <div>
          <SectionHeading
            title="Evidence over buzzwords"
            action="Add a project"
            onAction={() => navigate("projects")}
          />
          {state.projects.length ? (
            state.projects.map(project => (
              <section key={project.id} className="panel profile-project">
                <Code2 size={24} />
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {safeLink(project.url) && (
                  <a
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={safeLink(project.url)!}
                  >
                    See the work
                    <ExternalLink size={15} />
                  </a>
                )}
              </section>
            ))
          ) : (
            <div className="panel empty-state">
              <Layers3 size={32} />
              <h3>Let your work do the talking.</h3>
              <p>Add a project to connect your learning with evidence.</p>
              <button
                className="button primary"
                onClick={() => navigate("projects")}
              >
                Build my showcase
                <ArrowUpRight size={16} />
              </button>
            </div>
          )}
          <div className="wide-note vertical">
            <ShieldCheck size={22} />
            <div>
              <strong>Your identity. Your story.</strong>
              <p>
                Share honestly what you know, what you're learning, and what
                you've built. This prototype doesn't publish your profile.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Modal
        title="Edit your demo profile"
        description="These details stay in this browser unless you send them to Nova."
        open={edit}
        onClose={() => setEdit(false)}
      >
        <form
          className="form-stack"
          onSubmit={event => {
            event.preventDefault();
            if (!draft.name.trim()) return;
            update({
              name: draft.name.trim(),
              college: draft.college.trim(),
              bio: draft.bio.trim(),
            });
            setEdit(false);
            toast.success("Your profile has been updated");
          }}
        >
          <label>
            Your name
            <input
              required
              maxLength={80}
              value={draft.name}
              onChange={event =>
                setDraft({ ...draft, name: event.target.value })
              }
            />
          </label>
          <label>
            Student introduction
            <input
              maxLength={120}
              value={draft.college}
              onChange={event =>
                setDraft({ ...draft, college: event.target.value })
              }
            />
          </label>
          <label>
            About you
            <textarea
              maxLength={800}
              rows={4}
              value={draft.bio}
              onChange={event =>
                setDraft({ ...draft, bio: event.target.value })
              }
            />
          </label>
          <button className="button primary" type="submit">
            Save my profile
            <Check size={16} />
          </button>
        </form>
      </Modal>
      <Modal
        title={`${state.name}'s portfolio`}
        description="Local portfolio preview—this is not a public profile."
        open={preview}
        onClose={() => setPreview(false)}
      >
        <div className="portfolio-preview">
          <Tag tone="green">{track.title}</Tag>
          <h2>Hi, I'm {state.name}.</h2>
          <p>{state.bio}</p>
          <h3>Things I've built</h3>
          {state.projects.length ? (
            state.projects.map(project => (
              <div key={project.id}>
                <strong>{project.title}</strong>
                <p>{project.description}</p>
              </div>
            ))
          ) : (
            <p>No projects yet. Add your first project in Build & Showcase.</p>
          )}
          <button className="button secondary" onClick={download}>
            Download summary
            <FileText size={16} />
          </button>
        </div>
      </Modal>
    </>
  );
}
export function JobsPage({ state, update, navigate, ask }: JourneyProps) {
  const track = tracks[state.trackId];
  const score = readinessScore(
    state.completed,
    state.projects.length,
    !!state.bio.trim(),
    track
  );
  const [selected, setSelected] = useState<(typeof jobs)[number] | null>(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const requirements = [
    {
      title: "Make steady skill progress",
      done: milestonesProgress(state.completed, track) >= 50,
      page: "roadmap",
      text: "Complete at least half of your exploration roadmap.",
    },
    {
      title: "Show one project with evidence",
      done: state.projects.length > 0,
      page: "projects",
      text: "Add a project and explain what you learned.",
    },
    {
      title: "Introduce yourself clearly",
      done: !!state.bio.trim(),
      page: "profile",
      text: "Write a short, honest professional introduction.",
    },
  ];
  return (
    <>
      <PageIntro page="jobs" />
      <section className="readiness-banner">
        <ScoreRing value={score} />
        <div>
          <Tag tone="green">YOUR READINESS SIGNAL</Tag>
          <h2>Prepare with purpose.</h2>
          <p>
            An illustrative score based on self-reported roadmap progress,
            project evidence, and your bio. Not a hiring prediction.
          </p>
        </div>
        <button
          className="button primary"
          onClick={() =>
            ask(
              "Help me prepare for my first internship application. Use my current roadmap and projects to identify my biggest gaps."
            )
          }
        >
          Get my next steps
          <Sparkles size={16} />
        </button>
      </section>
      <div className="readiness-checks">
        {requirements.map(item => (
          <button
            key={item.title}
            className={`readiness-check ${item.done ? "done" : ""}`}
            onClick={() => navigate(item.page)}
          >
            <span>{item.done ? <Check size={18} /> : <Plus size={18} />}</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </div>
            <ArrowUpRight size={17} />
          </button>
        ))}
      </div>
      <SectionHeading
        title="A glimpse of your next chapter"
        subtitle="Fictitious sample roles for understanding expectations—not live vacancies."
      />
      <div className="filter-row">
        <button
          className={!savedOnly ? "active" : ""}
          onClick={() => setSavedOnly(false)}
        >
          Sample roles
        </button>
        <button
          className={savedOnly ? "active" : ""}
          onClick={() => setSavedOnly(true)}
        >
          Saved roles<span>{state.savedJobs.length}</span>
        </button>
      </div>
      <div className="job-list">
        {jobs
          .filter(job => !savedOnly || state.savedJobs.includes(job.id))
          .map(job => (
            <section className="panel job-card" key={job.id}>
              <div className="company-icon">{job.company.slice(0, 1)}</div>
              <div className="job-copy">
                <span className="eyebrow">{job.company} · DEMO COMPANY</span>
                <h3>{job.title}</h3>
                <div className="job-meta">
                  <span>
                    <MapPin size={14} />
                    {job.location}
                  </span>
                  <span>{job.stipend}</span>
                </div>
                <div className="tags">
                  {job.tags.map(tag => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
              <div className="job-actions">
                <button
                  className={`icon-button ${state.savedJobs.includes(job.id) ? "saved" : ""}`}
                  aria-label={`${state.savedJobs.includes(job.id) ? "Unsave" : "Save"} ${job.title}`}
                  onClick={() => {
                    update({
                      savedJobs: state.savedJobs.includes(job.id)
                        ? state.savedJobs.filter(id => id !== job.id)
                        : [...state.savedJobs, job.id],
                    });
                  }}
                >
                  <Bookmark
                    size={19}
                    fill={
                      state.savedJobs.includes(job.id) ? "currentColor" : "none"
                    }
                  />
                </button>
                <button
                  className="button secondary compact"
                  onClick={() => setSelected(job)}
                >
                  Role details
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </section>
          ))}
      </div>
      {savedOnly && !state.savedJobs.length && (
        <div className="empty-state panel">
          <Bookmark size={30} />
          <h3>No saved roles yet.</h3>
          <p>Save a sample role to compare its requirements later.</p>
        </div>
      )}
      <Modal
        title={selected?.title || "Role details"}
        description="Fictitious sample role—no real application will be submitted."
        open={!!selected}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="detail-content">
            <p>{selected.description}</p>
            <div className="tags">
              {selected.tags.map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <h3>What you can prepare</h3>
            <ul>
              <li>
                A short introduction connecting your interests with the role.
              </li>
              <li>
                A project that demonstrates your process, not just the end
                result.
              </li>
              <li>An honest account of skills you're still developing.</li>
            </ul>
            <div className="context-note">
              This prototype does not submit applications or verify eligibility.
              Use Nova to practice your application story.
            </div>
            <button
              className="button primary"
              onClick={() => {
                const title = selected.title;
                setSelected(null);
                ask(
                  `Help me prepare for a sample ${title} internship. What project evidence and interview practice would help?`
                );
              }}
            >
              Prepare with Nova
              <Sparkles size={16} />
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}
