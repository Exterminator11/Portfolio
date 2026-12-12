"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import Network from "./Network";
import Friends from "./Friends";
import Contents from "./Contents";
import { secrets, predictions } from "./secrets";
import { links } from "./files";

const apps = [
  "About",
  "Projects",
  "Experience",
  "Research",
  "Contact",
  "Terminal",
];
const paths = {
  About:
    "M3 1h14v15H3z M5 3h10v8H5z M4 18h12 M11 13.5h4 M5 13.5h1 M8 5v2 M12 5v2 M8 8v1h4V8",
  Projects: "M1 4h7l2 2h9v11H1z M1 8h18",
  Experience: "M1 6h18v11H1z M7 6V3h6v3 M1 10h18 M9 9h2v3H9z",
  Research: "M4 1h8l4 4v14H4z M12 1v5h4 M7 9h6 M7 12h6 M7 15h4",
  Contact: "M1 4h18v13H1z M1 5l9 7 9-7 M1 17l6-7 M19 17l-6-7",
  Terminal: "M1 3h18v14H1z M1 6h18 M4 9l3 2-3 2 M9 14h5",
  Resume: "M2 2h14l2 2v14H2z M5 2v6h9V2 M11 3v4 M5 18v-7h10v7 M7 14h6",
};

function Pixel({ name = "About" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" shapeRendering="crispEdges">
      <path
        d={paths[name]}
        stroke="currentColor"
        fill="var(--paper)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const bootMessages = [
  "Initializing neural pathways…",
  "Loading model weights…",
  "Calibrating attention heads…",
  "Checking for hallucinations…",
  "Welcome, human.",
];

function Startup({ finish }) {
  const [step, setStep] = useState(0);
  const skip = useRef(null);
  useEffect(() => {
    skip.current.focus();
    const timers = bootMessages.map((_, i) =>
      setTimeout(
        () => {
          if (i === bootMessages.length - 1) finish(false);
          else setStep(i + 1);
        },
        650 + (i + 1) * 550,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, [finish]);
  return (
    <div className="startup">
      <div role="dialog" aria-label="Starting Rachintosh">
        <div className="titlebar">
          <div>
            <span>Rachintosh OS 1.0</span>
          </div>
        </div>
        <div className="startup-body">
          <Pixel />
          <div className="boot-log">
            {bootMessages.map((line, i) => (
              <div
                key={line}
                style={{ visibility: i <= step ? "visible" : "hidden" }}
              >
                {line}
              </div>
            ))}
          </div>
          <div className="meter" aria-hidden="true">
            <div style={{ width: (step + 1) * 20 + "%" }} />
          </div>
          <button ref={skip} onClick={() => finish(false)}>
            Skip startup ↵
          </button>
        </div>
      </div>
    </div>
  );
}

function chime() {
  if (!window.AudioContext) return;
  const ctx = new AudioContext();
  [261.63, 329.63, 392, 523.25].forEach((frequency, i) => {
    const wave = ctx.createOscillator(),
      volume = ctx.createGain();
    wave.frequency.value = frequency;
    const start = ctx.currentTime + i * 0.055;
    volume.gain.setValueAtTime(0.045, start);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 1.25);
    wave.connect(volume).connect(ctx.destination);
    wave.start(start);
    wave.stop(start + 1.3);
  });
  setTimeout(() => ctx.close(), 1650);
}

function Console({ open, active }) {
  const [quiz, setQuiz] = useState(null);
  const [log, setLog] = useState([]);
  const input = useRef(null);
  useEffect(() => {
    if (active) {
      input.current.focus();
      input.current.scrollIntoView({ block: "nearest" });
    }
  }, [log, active]);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const cmd = input.current.value.trim().toLowerCase();
        input.current.value = "";
        if (!cmd) return;
        if (cmd === "clear") {
          setQuiz(null);
          return setLog([]);
        }
        const reply = (text) =>
          setLog((old) => [...old.slice(-98), "> " + cmd, text]);
        if (quiz) {
          setQuiz(null);
          return reply(
            cmd === quiz[1]
              ? "Correct! One token closer to sentience."
              : "My prediction was “" + quiz[1] + "”. Try predict again.",
          );
        }
        if (cmd === "predict") {
          const round =
            predictions[Math.floor(Math.random() * predictions.length)];
          setQuiz(round);
          return reply("Guess the next word — " + round[0]);
        }
        if (Object.hasOwn(secrets, cmd)) return reply(secrets[cmd]);
        const app = apps.find((a) => a.toLowerCase() === cmd);
        if (app && app !== "Terminal") return open(app);
        const answers = {
          whoami: "Rachit Das · Associate AI/ML Engineer at Acentra Health",
          skills:
            "Python, Java, C++, TypeScript, PyTorch, FastAPI, AWS, Docker, Redis",
          help: "whoami, skills, about, projects, research, experience, contact, clear. Hint — try ls -a for hidden files.",
        };
        reply(
          Object.hasOwn(answers, cmd)
            ? answers[cmd]
            : "Unknown command. Type help.",
        );
      }}
    >
      <p>Rachintosh OS 1.0 — Type help for commands.</p>
      <div role="log">
        {log.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      <label>
        &gt; <input aria-label="Command" ref={input} autoComplete="off" />
      </label>
    </form>
  );
}

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    function tick() {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
      );
    }
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <time>{time}</time>;
}

function AppWindow({ name, open, close, focus, active }) {
  const [pos, setPos] = useState(null);
  const [max, setMax] = useState(false);
  const drag = useRef(null);
  const panel = useRef(null);
  useEffect(() => {
    if (active && name !== "Terminal")
      panel.current.focus({ preventScroll: true });
  }, [active, name]);
  useEffect(() => {
    function reset() {
      setPos(null);
    }
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);
  return (
    <section
      aria-label={name}
      className={max ? "expanded" : ""}
      style={max ? {} : pos}
      onPointerDown={focus}
      onFocus={focus}
    >
      <div className="titlebar">
        <button
          tabIndex={active ? 0 : -1}
          onClick={close}
          aria-label={"Close " + name}
        >
          ×
        </button>
        <div
          onPointerDown={(e) => {
            if (max || window.innerWidth < 720) return;
            const rect =
              e.currentTarget.parentElement.parentElement.getBoundingClientRect();
            drag.current = [
              e.clientX - rect.left,
              e.clientY - rect.top,
              rect.width,
              rect.height,
            ];
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onLostPointerCapture={() => (drag.current = null)}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const [x, y, w, h] = drag.current;
            setPos({
              left: Math.max(0, Math.min(innerWidth - w, e.clientX - x)),
              top: Math.max(42, Math.min(innerHeight - h, e.clientY - y)),
            });
          }}
        >
          <span>{name}</span>
        </div>
        <button
          tabIndex={active ? 0 : -1}
          onClick={() => setMax(!max)}
          aria-label={max ? "Restore" : "Maximize"}
        >
          {max ? "−" : "+"}
        </button>
      </div>
      <div
        ref={panel}
        className="content"
        aria-label={name + " contents"}
        role="region"
        inert={!active}
        tabIndex={active ? 0 : -1}
      >
        {name === "Terminal" ? (
          <Console active={active} open={open} />
        ) : (
          <Contents name={name} open={open} />
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const [booting, setBooting] = useState(false);
  const started = useRef(false);
  const [inside, setInside] = useState(false);
  const [windows, setWindows] = useState([]);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [menu, setMenu] = useState(false);
  const stage = useRef(null);
  const entry = useRef(null);
  const fileButton = useRef(null);
  const previous = useRef(false);
  useEffect(() => {
    if (previous.current && !inside) entry.current.focus();
    if (inside && windows.length === 0) fileButton.current.focus();
    previous.current = inside;
  }, [inside, windows.length]);
  useEffect(() => {
    const controller = new AbortController();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      import("./model")
        .then((m) => m.mountMac(stage.current, controller.signal))
        .catch((error) => {
          if (!controller.signal.aborted)
            console.warn("Using still render", error);
        });
    }
    return () => controller.abort();
  }, []);
  function open(name) {
    setMenu(false);
    setWindows((old) => [...old.filter((a) => a !== name), name]);
  }
  function enter() {
    if (sound) chime();
    setBooting(
      !started.current &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    started.current = true;
    setInside(true);
    setWindows(["About"]);
  }
  function leave() {
    if (location.hash)
      history.replaceState(null, "", location.pathname + location.search);
    setInside(false);
    setWindows([]);
    setMenu(false);
  }
  useEffect(() => {
    function route() {
      const hash = location.hash.slice(1).toLowerCase();
      const match = apps.find(
        (a) =>
          a.toLowerCase() === (hash === "publications" ? "research" : hash),
      );
      if (match) {
        setBooting(false);
        setInside(true);
        open(match);
      }
    }
    route();
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  useEffect(() => {
    function key(e) {
      if (booting && e.key === "Escape") {
        setBooting(false);
        return;
      }
      if (e.key === "Escape") {
        if (menu) {
          setMenu(false);
          fileButton.current.focus();
        } else if (windows.length) setWindows((old) => old.slice(0, -1));
        else leave();
      }
      if (!inside && e.key === "Enter" && e.target === document.body) enter();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  return (
    <main className={inside ? "inside" : ""}>
      <div inert={inside} className="room">
        <div className="stage" ref={stage}>
          <canvas aria-hidden="true" />
          <a
            href="/portfolio"
            ref={entry}
            className="crt"
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey) return;
              event.preventDefault();
              enter();
            }}
            aria-label="Enter desktop — Rachit Das, AI/ML Engineer"
          >
            <Pixel />
            <strong>Rachit Das</strong>
            <span>AI/ML Engineer</span>
            <b>Enter desktop ↵</b>
          </a>
        </div>
        <header>
          <strong>
            <Pixel /> Rachintosh
          </strong>
          <button
            aria-label={sound ? "Mute sound" : "Enable sound"}
            aria-pressed={sound}
            onClick={() => {
              if (!sound) chime();
              setSound(!sound);
            }}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <a href={links.Resume} target="_blank" rel="noreferrer">
            Resume <ArrowUpRight size={18} />
          </a>
        </header>
      </div>
      {inside && (
        <div className="desktop" onClick={() => setMenu(false)}>
          <Network paused={paused} />
          {booting ? (
            <Startup finish={setBooting} />
          ) : (
            <>
              <Friends paused={paused} />
              <nav>
                <button onClick={leave} aria-label="Exit desktop">
                  <Pixel /> Exit
                </button>
                <button
                  ref={fileButton}
                  aria-expanded={menu}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenu(!menu);
                  }}
                >
                  File ▾
                </button>
                <a href={links.Resume} target="_blank" rel="noreferrer">
                  Resume ↗
                </a>
                <a href="/portfolio">Portfolio</a>
                <Clock />
                {menu && (
                  <div className="menu">
                    {apps.map((a) => (
                      <button key={a} onClick={() => open(a)}>
                        {a}
                      </button>
                    ))}
                    <button
                      className="motion-control"
                      onClick={() => setPaused(!paused)}
                    >
                      {paused ? "Resume animation" : "Pause animation"}
                    </button>
                  </div>
                )}
              </nav>
              <aside aria-label="Applications">
                {apps.map((a) => (
                  <button key={a} onClick={() => open(a)}>
                    <Pixel name={a} />
                    <span>{a}</span>
                  </button>
                ))}
              </aside>
              {windows.map((name) => (
                <AppWindow
                  key={name}
                  name={name}
                  active={windows.at(-1) === name}
                  open={open}
                  focus={() => open(name)}
                  close={() =>
                    setWindows((old) => old.filter((a) => a !== name))
                  }
                />
              ))}
            </>
          )}
        </div>
      )}
    </main>
  );
}
