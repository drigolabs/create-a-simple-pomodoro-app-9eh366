import { useEffect, useRef, useState } from "react";
import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [{ title: "Pomodoro" }];
}

type Phase = "work" | "short-break" | "long-break";

const PHASES: Record<Phase, { label: string; duration: number }> = {
  work: { label: "Focus", duration: 25 * 60 },
  "short-break": { label: "Short Break", duration: 5 * 60 },
  "long-break": { label: "Long Break", duration: 15 * 60 },
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function formatTime(seconds: number) {
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>("work");
  const [timeLeft, setTimeLeft] = useState(PHASES["work"].duration);
  const [running, setRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Reset timer when phase changes
  useEffect(() => {
    setTimeLeft(PHASES[phase].duration);
    setRunning(false);
  }, [phase]);

  // Tick
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            if (phase === "work") {
              setCompletedPomodoros((c) => c + 1);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, phase]);

  function handlePhaseChange(p: Phase) {
    setPhase(p);
  }

  function handleStartPause() {
    setRunning((r) => !r);
  }

  function handleReset() {
    setRunning(false);
    setTimeLeft(PHASES[phase].duration);
  }

  const progress = 1 - timeLeft / PHASES[phase].duration;
  const circumference = 2 * Math.PI * 90;
  const dashOffset = circumference * (1 - progress);

  return (
    <main className="pomodoro-app">
      <h1 className="pomodoro-title">Pomodoro</h1>

      <nav className="phase-tabs">
        {(Object.keys(PHASES) as Phase[]).map((p) => (
          <button
            key={p}
            className={`phase-tab${phase === p ? " active" : ""}`}
            onClick={() => handlePhaseChange(p)}
          >
            {PHASES[p].label}
          </button>
        ))}
      </nav>

      <div className="timer-ring-wrap">
        <svg className="timer-ring" viewBox="0 0 200 200">
          <circle className="timer-ring-bg" cx="100" cy="100" r="90" />
          <circle
            className="timer-ring-progress"
            cx="100"
            cy="100"
            r="90"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="timer-display">
          <span className="timer-time">{formatTime(timeLeft)}</span>
          <span className="timer-phase-label">{PHASES[phase].label}</span>
        </div>
      </div>

      <div className="timer-controls">
        <button className="btn btn-primary" onClick={handleStartPause}>
          {running ? "Pause" : timeLeft === 0 ? "Restart" : "Start"}
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="pomodoro-count">
        <span className="pomodoro-count-label">Completed today</span>
        <div className="pomodoro-dots">
          {Array.from({ length: Math.max(completedPomodoros, 4) }).map((_, i) => (
            <span
              key={i}
              className={`pomodoro-dot${i < completedPomodoros ? " filled" : ""}`}
            />
          ))}
        </div>
        <span className="pomodoro-count-num">{completedPomodoros}</span>
      </div>
    </main>
  );
}
