import { useMemo, useState } from "react";
import { diagnose, DiagnosisResult } from "./lib/diagnose";

const EXAMPLE_POSTS = [
  "Humbled and honored to announce I've been promoted to Senior Director of Synergy. Couldn't have done it without this INCREDIBLE team. 🙏🔥",
  "Unpopular opinion: if you're not answering Slack at 11pm you don't actually want it bad enough. Rise and grind. No days off. 💪",
  "Let's circle back on this deep dive — I want to double-click on the low-hanging fruit before we touch base offline. DM me, let's connect!",
];

const PLACEHOLDERS = [
  "Paste your most recent post here...",
  "Paste your second most recent post here...",
  "Paste your third most recent post here...",
];

type Stage = "landing" | "results";

function App() {
  const [posts, setPosts] = useState<string[]>(["", "", ""]);
  const [stage, setStage] = useState<Stage>("landing");
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const filledCount = useMemo(() => posts.filter((p) => p.trim().length > 0).length, [posts]);

  function updatePost(i: number, value: string) {
    setPosts((prev) => prev.map((p, idx) => (idx === i ? value : p)));
  }

  function loadExample() {
    setPosts([...EXAMPLE_POSTS]);
  }

  function handleDiagnose() {
    const r = diagnose(posts);
    setResult(r);
    setStage("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleReset() {
    setPosts(["", "", ""]);
    setResult(null);
    setStage("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <TopNav />
      {stage === "landing" && (
        <Landing
          posts={posts}
          onChange={updatePost}
          onExample={loadExample}
          onDiagnose={handleDiagnose}
          filledCount={filledCount}
        />
      )}
      {stage === "results" && result && <Results result={result} onReset={handleReset} />}
      <Footer />
    </div>
  );
}

function TopNav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand">
          <span className="brand-mark">in</span>
          <span className="brand-name">Kinked</span>
        </div>
        <nav className="nav-links">
          <span>Home</span>
          <span>My Network</span>
          <span>Kinks</span>
          <span>Jobs</span>
        </nav>
        <div className="nav-cta">Join now</div>
      </div>
    </header>
  );
}

function Landing({
  posts,
  onChange,
  onExample,
  onDiagnose,
  filledCount,
}: {
  posts: string[];
  onChange: (i: number, v: string) => void;
  onExample: () => void;
  onDiagnose: () => void;
  filledCount: number;
}) {
  return (
    <main>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-logo">
          <span className="hero-logo-mark">in</span>
          <span className="hero-logo-word">KinkedIn</span>
        </div>
        <h1>
          What's your <span className="accent">corporate kink</span>?
        </h1>
        <p className="hero-sub">
          Don't be shy. We all have them.
        </p>
      </section>

      <section className="form-card" id="diagnose">
        <div className="form-card-header">
          <h2>Submit your evidence</h2>
          <button className="link-btn" onClick={onExample} type="button">
            Try an example
          </button>
        </div>

        {posts.map((post, i) => (
          <div className="post-input" key={i}>
            <label htmlFor={`post-${i}`}>Post #{i + 1}</label>
            <textarea
              id={`post-${i}`}
              value={post}
              placeholder={PLACEHOLDERS[i]}
              onChange={(e) => onChange(i, e.target.value)}
              rows={3}
            />
          </div>
        ))}

        <button className="diagnose-btn" onClick={onDiagnose} disabled={filledCount === 0} type="button">
          {filledCount === 0 ? "Paste at least one post" : "Diagnose my corporate kink →"}
        </button>
        <p className="disclaimer-inline">
          100% client-side. Nothing you paste here leaves your browser. Purely for entertainment — not a real
          psychological assessment (as if you needed telling).
        </p>
      </section>

      <section className="preview-grid">
        <PreviewCard emoji="🥵" name="The Hustle Dominant" tagline="5am cold plunge, 5:01am inbox zero." />
        <PreviewCard emoji="🔗" name="The Synergy Fetishist" tagline="Let's circle back and double-click on that." />
        <PreviewCard emoji="🙇" name="The Humble-Brag Submissive" tagline="I'm just so blessed, honestly." />
        <PreviewCard emoji="🎤" name="The Thought-Leader Exhibitionist" tagline="Unpopular opinion: watch me think." />
      </section>
    </main>
  );
}

function PreviewCard({ emoji, name, tagline }: { emoji: string; name: string; tagline: string }) {
  return (
    <div className="preview-card">
      <div className="preview-emoji">{emoji}</div>
      <div className="preview-name">{name}</div>
      <div className="preview-tagline">{tagline}</div>
    </div>
  );
}

function Results({ result, onReset }: { result: DiagnosisResult; onReset: () => void }) {
  const { primary, secondary, scores, intensity, signals } = result;

  function copyResult() {
    const lines = [
      `My corporate kink is: ${primary.name} ${primary.emoji}`,
      primary.tagline,
      secondary ? `Secondary kink: ${secondary.name}` : "",
      `Corporate Kink Energy: ${intensity}%`,
      "Diagnosed on KinkedIn — the professional network that's honest about it.",
    ].filter(Boolean);
    navigator.clipboard?.writeText(lines.join("\n")).catch(() => {});
  }

  return (
    <main className="results">
      <section className="result-hero" style={{ ["--accent" as string]: primary.color }}>
        <div className="result-emoji">{primary.emoji}</div>
        <div className="result-label">Your corporate kink is</div>
        <h1 className="result-name">{primary.name}</h1>
        <p className="result-tagline">"{primary.tagline}"</p>
        <p className="result-desc">{primary.description}</p>

        <div className="result-meta">
          <div className="meta-item">
            <span className="meta-label">Safe word</span>
            <span className="meta-value">{primary.safeWord}</span>
          </div>
          {secondary && (
            <div className="meta-item">
              <span className="meta-label">Secondary kink</span>
              <span className="meta-value">
                {secondary.emoji} {secondary.name}
              </span>
            </div>
          )}
        </div>

        <div className="intensity">
          <div className="intensity-label">
            <span>Corporate Kink Energy</span>
            <span>{intensity}%</span>
          </div>
          <div className="intensity-bar">
            <div className="intensity-fill" style={{ width: `${intensity}%` }} />
          </div>
        </div>

        <div className="tags-row">
          <div className="tags-col">
            <h3>Turn-ons</h3>
            <ul>
              {primary.turnOns.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="tags-col">
            <h3>Turn-offs</h3>
            <ul>
              {primary.turnOffs.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {signals.length > 0 && (
          <div className="signals">
            <h3>Detected evidence</h3>
            <div className="signal-chips">
              {signals.map((s) => (
                <span className="chip" key={s}>
                  "{s}"
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="result-actions">
          <button className="diagnose-btn" onClick={copyResult} type="button">
            Copy result to share
          </button>
          <button className="link-btn" onClick={onReset} type="button">
            Diagnose someone else
          </button>
        </div>
      </section>

      <section className="spectrum">
        <h2>Your full compatibility spectrum</h2>
        <div className="spectrum-list">
          {scores
            .filter((s) => s.archetype.id !== "vanilla-networker")
            .map((s) => (
              <div className="spectrum-row" key={s.archetype.id}>
                <div className="spectrum-name">
                  <span>{s.archetype.emoji}</span> {s.archetype.name}
                </div>
                <div className="spectrum-bar-track">
                  <div
                    className="spectrum-bar-fill"
                    style={{ width: `${s.percent}%`, background: s.archetype.color }}
                  />
                </div>
                <div className="spectrum-percent">{s.percent}%</div>
              </div>
            ))}
        </div>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>
        KinkedIn is a satirical, fictional project made for fun. It is not affiliated with LinkedIn or Microsoft.
        No data is collected or stored — everything runs locally in your browser.
      </p>
    </footer>
  );
}

export default App;
