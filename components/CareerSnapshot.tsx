import { Compass, Lightbulb, Target } from "lucide-react";
import { tracks, type TrackId } from "@/lib/career";
const reflections = {
  frontend: {
    interests: "Building useful digital experiences",
    strengths: "Creative problem-solving · Attention to detail",
  },
  data: {
    interests: "Finding patterns and explaining evidence",
    strengths: "Analytical curiosity · Structured thinking",
  },
  product: {
    interests: "Understanding people and improving ideas",
    strengths: "Empathy · Clear communication",
  },
};
export default function CareerSnapshot({ trackId }: { trackId: TrackId }) {
  const snapshot = reflections[trackId];
  return (
    <section className="starting-snapshot" aria-label="Demo career snapshot">
      <div className="snapshot-heading">
        <span className="eyebrow">YOUR STARTING SNAPSHOT</span>
        <small>
          Example reflections for this path—not an assessed profile.
        </small>
      </div>
      <div className="snapshot-items">
        <div>
          <Compass size={20} />
          <span>
            INTEREST TO EXPLORE<strong>{snapshot.interests}</strong>
          </span>
        </div>
        <div>
          <Lightbulb size={20} />
          <span>
            POSSIBLE STRENGTHS TO REFLECT ON
            <strong>{snapshot.strengths}</strong>
          </span>
        </div>
        <div>
          <Target size={20} />
          <span>
            CURRENT DIRECTION<strong>{tracks[trackId].title}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}
