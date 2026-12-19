import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence, animate, motion, useInView, useMotionValue,
  useReducedMotion, useScroll, useSpring
} from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Moon, Sun,
  BrainCircuit, Code2, Database, Layers3, Download, Sparkles,
  BriefcaseBusiness, GraduationCap, Award, Cpu, Globe, Send, Search,
  Copy, Check, CornerDownLeft
} from "lucide-react";
import "./styles.css";
import profilePhoto from "./profile.png";
import certificateImage from "./Conference Certificate.jpg";

/* ───────────────────────── DATA ───────────────────────── */

const PROFILE = {
  name: "Devika S.",
  email: "devikadvk20@gmail.com",
  github: "https://github.com/Devika204",
  linkedin: "https://www.linkedin.com/in/devika-sugunan/",
  resume: "/src/DEVIKA_S.pdf",
  photo: profilePhoto 
};

const ROLES = ["Developer.", "Researcher.", "Problem Solver.", "AI Explorer."];

const projects = [
  {
    number: "01", group: "ai", category: "AI / MACHINE LEARNING", title: "TrustTrace",
    subtitle: "Explainable Fake News Detection",
    description: "An explainable fake-news detection system combining TF-IDF-based machine learning, LIME and SHAP explanations, and blockchain-anchored evidence records.",
    stack: ["Python", "Scikit-learn", "TF-IDF", "LIME", "SHAP", "Blockchain"],
    metric: "98.66% accuracy · 100 evidence records verified",
    link: "https://github.com/Devika204/Fake-News-Detection-System",
    visual: "trust"
  },
  {
    number: "02", group: "ai", category: "DEEP LEARNING / MEDICAL AI", title: "Mandibular Condyle AI",
    subtitle: "Detection & Degeneration Classification",
    description: "A two-stage deep learning research project for condyle localization in panoramic dental radiographs and degeneration classification, with explainable visual interpretation.",
    stack: ["Python", "YOLOv8", "ResNet18", "CNN", "Grad-CAM", "GMM"],
    metric: "Two-stage detection and classification research",
    link: "https://github.com/Devika204/Detection-of-Mandibular-Condylar-Degeneration-Using-CNN",
    visual: "medical"
  },
  {
    number: "03", group: "web", category: "WEB DEVELOPMENT", title: "ShopLoom",
    subtitle: "E-commerce Website",
    description: "A web development project focused on an online shopping experience.",
    stack: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
    link: "https://github.com/Devika204/ShopLoom",
    visual: "shop"
  },
  {
    number: "04", group: "web", category: "WEB DEVELOPMENT", title: "TasteBites",
    subtitle: "Cooking Recipe Website",
    description: "A recipe website designed to present cooking inspiration and food content.",
    stack: ["HTML", "CSS", "JavaScript" ,"Bootstrap"],
    link: "https://github.com/Devika204/TasteBites",
    visual: "taste"
  },
  {
    number: "05", group: "web", category: "WEB DEVELOPMENT", title: "BookScript",
    subtitle: "JavaScript Project",
    description: "A JavaScript-based web project. Add a more detailed feature description when the repository details are finalized.",
    stack: ["JavaScript", "React.js", "Node.js", "MongoDB", "Bootstrap", "HTML", "CSS"],
    link: "https://github.com/Devika204/BookScript",
    visual: "book"
  },
  {
    number: "06", group: "web", category: "WEB DEVELOPMENT", title: "Beatmint",
    subtitle: "Web Development Project",
    description: "A web development project. Add the specific application features and functionality after confirming the repository scope.",
    stack: ["HTML", "CSS"],
    link: "https://github.com/Devika204/Beatmint",
    visual: "beat"
  },
  {
    number: "07", group: "web", category: "WEB DEVELOPMENT", title: "Animal Shelter Adoption",
    subtitle: "Pet Adoption Website",
    description: "A website concept supporting animal shelter discovery and pet adoption.",
    stack: ["HTML", "CSS", "Bootstrap"],
    link: "https://github.com/Devika204/Animal-Shelter-Adoption-Website",
    visual: "animal"
  }
];

const skillGroups = [
  { icon: Code2, title: "Programming", items: ["Python", "C", "JavaScript"] },
  { icon: Layers3, title: "Web Development", items: ["HTML5", "CSS3", "React.js", "Node.js", "Bootstrap", "Tailwind CSS"] },
  { icon: BrainCircuit, title: "AI & Deep Learning", items: ["Machine Learning", "NLP", "CNN", "YOLOv8", "ResNet18"] },
  { icon: Sparkles, title: "Explainable AI", items: ["LIME", "SHAP", "Grad-CAM"] },
  { icon: Database, title: "Database & Tools", items: ["SQL", "DBMS", "MongoDB", "Git", "GitHub"] },
  { icon: Cpu, title: "Design", items: ["Figma", "Responsive UI"] }
];

const timelineItems = [
  {
    icon: BriefcaseBusiness, meta: "JUNE 2026 — JULY 2026", tag: "INTERNSHIP",
    title: "Odoo Developer Intern", org: "Machinser Technologies",
    text: "Contributed to training-based ERP implementation, including CRM, Sales, Purchase, Inventory and Accounting module configuration, master data handling and testing."
  },
  {
    icon: GraduationCap, meta: "2025 — PRESENT", tag: "POSTGRADUATE",
    title: "M.Tech – Computer Science and Engineering", org: "TKM College of Engineering",
    text: "Postgraduate study with a focus on computing, research and advanced technical development."
  },
  {
    icon: GraduationCap, meta: "2020 — 2024", tag: "UNDERGRADUATE",
    title: "B.Tech – Computer Science and Engineering", org: "Vimal Jyothi Engineering College",
    text: "Undergraduate education in computer science and engineering."
  }
];

const stats = [
  {
    to: 1,
    dec: 0,
    suffix: "",
    label: "ICECAA Springer conference paper accepted"
  },
  {
    to: 8,
    dec: 0,
    suffix: "",
    label: "Projects on GitHub"
  },
  {
    to: 2,
    dec: 0,
    suffix: "",
    label: "Deep-learning research projects"
  }
];

const NAV = [["About", "about"], ["Skills", "skills"], ["Experience", "experience"], ["Projects", "projects"], ["Research", "research"], ["Contact", "contact"]];

const allTech = new Set(projects.flatMap(p => p.stack));

/* ───────────────────────── HELPERS ───────────────────────── */

function useTypewriter(words, reduce) {
  const [text, setText] = useState(reduce ? words[0] : "");
  useEffect(() => {
    if (reduce) { setText(words[0]); return; }
    let w = 0, c = 0, del = false, t;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setText(word.slice(0, c));
      let d = del ? 35 : 80;
      if (!del && c === word.length) { del = true; d = 1500; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 350; }
      t = setTimeout(tick, d);
    };
    t = setTimeout(tick, 700);
    return () => clearTimeout(t);
  }, [words, reduce]);
  return text;
}

function useScrollSpy(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/* ───────────────────────── SMALL COMPONENTS ───────────────────────── */

function Counter({ to, dec = 0, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v.toFixed(dec)}{suffix}</span>;
}

function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };
  return <motion.div ref={ref} className="magnetic" style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={leave}>{children}</motion.div>;
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    const mv = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      setHover(!!e.target.closest?.("a, button, input, textarea, [data-hover]"));
    };
    window.addEventListener("mousemove", mv);
    return () => window.removeEventListener("mousemove", mv);
  }, [x, y]);
  if (!enabled) return null;
  return <>
    <motion.div className="cursor-dot" style={{ x, y }} />
    <motion.div className={hover ? "cursor-ring is-hover" : "cursor-ring"} style={{ x: sx, y: sy }} />
  </>;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

function SplitName({ text }) {
  return <span className="split" aria-label={text}>
    {[...text].map((c, i) => (
      <span className="mask" key={i} aria-hidden="true">
        <motion.span className="letter" initial={{ y: "115%", rotate: 10 }} animate={{ y: 0, rotate: 0 }}
          transition={{ delay: 0.25 + i * 0.06, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          {c === " " ? "\u00A0" : c}
        </motion.span>
      </span>
    ))}
  </span>;
}

function RotatingBadge() {
  return <div className="badge" aria-hidden="true">
    <svg viewBox="0 0 120 120">
      <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
      <text><textPath href="#circ">OPEN TO OPPORTUNITIES • LET'S BUILD SOMETHING •</textPath></text>
    </svg>
    <span className="badge-core"><ArrowDown size={18} /></span>
  </div>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <motion.div className="section-heading" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </motion.div>;
}

/* ───────────────────────── PORTRAIT ───────────────────────── */

function Portrait() {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 16 });
  const sry = useSpring(ry, { stiffness: 120, damping: 16 });
  useEffect(() => {
    if (reduce) return;
    const mv = (e) => {
      ry.set((e.clientX / window.innerWidth - 0.5) * 14);
      rx.set(-(e.clientY / window.innerHeight - 0.5) * 10);
    };
    window.addEventListener("mousemove", mv);
    return () => window.removeEventListener("mousemove", mv);
  }, [reduce, rx, ry]);
  return <div className="portrait-wrap">
    <div className="portrait-glow" />
    <motion.div className="portrait-frame" style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      initial={{ opacity: 0, scale: 0.92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}>
      {failed
        ? <div className="portrait-fallback">D.</div>
        : <img src={PROFILE.photo} alt="Portrait of Devika S." onError={() => setFailed(true)} draggable="false" />}
    </motion.div>
  </div>;
}

/* ───────────────────────── HEADER + PALETTE ───────────────────────── */

function Header({ theme, setTheme, active, openPalette }) {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <a className="brand" href="#home" aria-label="Devika home"><span className="brand-mark">D.</span><span className="brand-text">DEVIKA<span className="brand-dot">.</span></span></a>
    <nav className={open ? "nav nav-open" : "nav"}>
      {NAV.map(([label, id]) => (
        <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>
          {active === id && <motion.span layoutId="navpill" className="nav-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          <span className="nav-label">{label}</span>
        </a>
      ))}
    </nav>
    <div className="header-tools">
      <button className="palette-trigger" onClick={openPalette} aria-label="Open command menu"><Search size={15} /><span>Quick jump</span><kbd>Ctrl K</kbd></button>
      <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle colour theme">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={theme} initial={{ rotate: -90, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.6 }} transition={{ duration: 0.2 }}>
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </motion.span>
        </AnimatePresence>
      </button>
      <button className="icon-btn mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={18} /> : <Menu size={18} />}</button>
    </div>
  </header>;
}

function Palette({ open, setOpen, actions }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const inputRef = useRef(null);
  const list = useMemo(() => actions.filter(a => a.label.toLowerCase().includes(q.toLowerCase())), [actions, q]);
  useEffect(() => {
    if (open) { setQ(""); setI(0); setTimeout(() => inputRef.current?.focus(), 40); }
  }, [open]);
  useEffect(() => setI(0), [q]);
  const run = (a) => { if (!a) return; setOpen(false); a.run(); };
  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI(v => Math.min(v + 1, list.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI(v => Math.max(v - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); run(list[i]); }
    else if (e.key === "Escape") setOpen(false);
  };
  return <AnimatePresence>
    {open && <motion.div className="palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setOpen(false)}>
      <motion.div className="palette" role="dialog" aria-label="Command menu" initial={{ opacity: 0, y: -18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.18 }} onMouseDown={e => e.stopPropagation()} onKeyDown={onKey}>
        <div className="palette-input"><Search size={17} /><input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Jump to a section or run an action…" /><kbd>Esc</kbd></div>
        <div className="palette-list">
          {list.length === 0 && <p className="palette-empty">Nothing matches “{q}”.</p>}
          {list.map((a, idx) => (
            <button key={a.label} className={idx === i ? "palette-item on" : "palette-item"} onMouseEnter={() => setI(idx)} onClick={() => run(a)}>
              <span className="palette-icon">{a.icon}</span>
              <span className="palette-label">{a.label}</span>
              <span className="palette-group">{a.group}</span>
              {idx === i && <CornerDownLeft size={14} />}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>}
  </AnimatePresence>;
}

/* ───────────────────────── SECTIONS ───────────────────────── */

function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <div className="timeline" ref={ref}>
    <div className="timeline-rail"><motion.div className="timeline-fill" style={{ scaleY }} /></div>
    {timelineItems.map((t, i) => (
      <motion.div className="timeline-item" key={t.title} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}>
        <div className="timeline-icon"><t.icon size={19} /></div>
        <div className="timeline-body" onMouseMove={spot}>
          <div className="timeline-meta">{t.meta} <span>{t.tag}</span></div>
          <h3>{t.title}</h3><h4>{t.org}</h4><p>{t.text}</p>
        </div>
      </motion.div>
    ))}
  </div>;
}

function ProjectCard({ project, index, activeTech, onTech }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  const move = (e) => {
    spot(e);
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 9);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9);
  };
  const leave = () => { rx.set(0); ry.set(0); };
  const symbol = { medical: <BrainCircuit />, trust: <Cpu />, shop: <Globe />, taste: "✳", book: "▤", beat: "♫", animal: "♡" }[project.visual];
  return <motion.article layout
    className={`project-card project-${project.visual}`}
    initial={{ opacity: 0, y: 34, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
    onMouseMove={move} onMouseLeave={leave}>
    <div className="project-art">
      <div className="art-grid" />
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
      <span className="art-number">{project.number}</span>
      <div className="art-symbol">{symbol}</div>
      <span className="art-caption">{project.category}</span>
    </div>
    <div className="project-content">
      <div className="project-kicker">{project.category}</div>
      <h3>{project.title}</h3><h4>{project.subtitle}</h4>
      <p>{project.description}</p>
      {project.metric && <div className="project-metric">{project.metric}</div>}
      <div className="tags">
        {project.stack.map(s => (
          <button key={s} className={activeTech === s ? "tag on" : "tag"} onClick={() => onTech(activeTech === s ? null : s)} title={`Show projects using ${s}`}>{s}</button>
        ))}
      </div>
      <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16} /></a>
    </div>
  </motion.article>;
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [ok, setOk] = useState(false);
  const [sending, setSending] = useState(false);

  const update = (e) => setForm(cur => ({ ...cur, [e.target.name]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setOk(false);
    setStatus("Sending...");
    try {
      const response = await fetch("https://formsubmit.co/ajax/devikadvk20@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name, email: form.email, message: form.message,
          _subject: `New portfolio message from ${form.name}`,
          _template: "table", _captcha: "true"
        })
      });
      const result = await response.json();
      if (!response.ok || result.success !== "true") throw new Error(result.message || "Form submission failed");
      setStatus("Message sent successfully. Thank you for reaching out!");
      setOk(true);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("Could not send your message. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  }

  return <form className="contact-form" onSubmit={submit} onMouseMove={spot}>
    <div className="form-row">
      <label>Your name<input type="text" name="name" value={form.name} onChange={update} placeholder="Name" autoComplete="name" required /></label>
      <label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" required /></label>
    </div>
    <label>Message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me about ..." rows={5} required /></label>
    <Magnetic strength={0.2}>
      <button className="button button-primary" type="submit" disabled={sending}><Send size={16} /> {sending ? "Sending..." : "Send message"}</button>
    </Magnetic>
    <AnimatePresence>
      {status && <motion.p className={ok ? "form-status ok" : "form-status"} role="status" aria-live="polite" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
        {ok && <Check size={15} />} {status}
      </motion.p>}
    </AnimatePresence>
  </form>;
}

/* ───────────────────────── APP ───────────────────────── */

export default function App() {
  const reduce = useReducedMotion();
  const [theme, setTheme] = useState("dark");
  const [filter, setFilter] = useState("All");
  const [tech, setTech] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const active = useScrollSpy(useMemo(() => NAV.map(n => n[1]), []));
  const role = useTypewriter(ROLES, reduce);
  const categories = ["All", "AI / Research", "Web Development"];

  const go = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, [reduce]);

  const copyEmail = useCallback(async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { window.location.href = `mailto:${PROFILE.email}`; }
  }, []);

  const pickTech = useCallback((t) => {
    setTech(t);
    if (t) { setFilter("All"); go("projects"); }
  }, [go]);

  const visibleProjects = useMemo(() => projects.filter(p =>
    (filter === "All" || (filter === "AI / Research" ? p.group === "ai" : p.group === "web")) &&
    (!tech || p.stack.includes(tech))
  ), [filter, tech]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPaletteOpen(v => !v); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const actions = useMemo(() => [
    ...NAV.map(([label, id]) => ({ label: `Go to ${label}`, group: "Navigate", icon: <ArrowDown size={15} />, run: () => go(id) })),
    { label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme", group: "Action", icon: theme === "dark" ? <Sun size={15} /> : <Moon size={15} />, run: () => setTheme(theme === "dark" ? "light" : "dark") },
    { label: "Download résumé", group: "Action", icon: <Download size={15} />, run: () => { const a = document.createElement("a"); a.href = DEVIKA_S; a.download = ""; a.click(); } },
    { label: "Copy email address", group: "Action", icon: <Copy size={15} />, run: copyEmail },
    { label: "Open GitHub", group: "Link", icon: <Github size={15} />, run: () => window.open(PROFILE.github, "_blank", "noreferrer") },
    { label: "Open LinkedIn", group: "Link", icon: <Linkedin size={15} />, run: () => window.open(PROFILE.linkedin, "_blank", "noreferrer") },
    { label: "Send an email", group: "Link", icon: <Mail size={15} />, run: () => { window.location.href = `mailto:${PROFILE.email}`; } }
  ], [theme, go, copyEmail]);

  const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } };
  const marqueeItems = useMemo(() => skillGroups.flatMap(g => g.items), []);

  return <div className={`app theme-${theme}`}>
    <ScrollProgress />
    <Cursor />
    <div className="aurora" aria-hidden="true"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></div>
    <div className="bg-grid" aria-hidden="true" />
    <div className="grain" aria-hidden="true" />

    <Header theme={theme} setTheme={setTheme} active={active} openPalette={() => setPaletteOpen(true)} />
    <Palette open={paletteOpen} setOpen={setPaletteOpen} actions={actions} />

    <main>
      {/* HERO */}
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span className="pulse" /> OPEN TO OPPORTUNITIES</motion.div>
          <motion.p className="hero-pretitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>HELLO, I'M</motion.p>
          <h1><SplitName text="Devika S." /></h1>
          <motion.h2 className="hero-role" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
            <span className="role-text">{role}</span><span className="caret" />
          </motion.h2>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}>
            Computer Science postgraduate exploring the intersection of Artificial Intelligence, deep learning and thoughtful web experiences.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
            <Magnetic><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a></Magnetic>
            <Magnetic><a className="button button-ghost" href={PROFILE.resume} download><Download size={16} /> Resume</a></Magnetic>
          </motion.div>
          <motion.div className="social-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
            <Magnetic strength={0.5}><a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a></Magnetic>
            <Magnetic strength={0.5}><a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a></Magnetic>
            <Magnetic strength={0.5}><a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail /></a></Magnetic>
            <span className="hint">Tip: press <kbd>Ctrl</kbd> <kbd>K</kbd> to jump anywhere</span>
          </motion.div>
        </div>
        <div className="hero-visual">
          <div className="visual-label label-top"><span>CREATIVE</span><b>×</b> TECHNOLOGY</div>
          <Portrait />
          <div className="floating-chip chip-ai"><BrainCircuit size={16} /> AI & ML</div>
          <div className="floating-chip chip-code"><Code2 size={16} /> DEVELOPMENT</div>
          <div className="floating-chip chip-xai"><Sparkles size={16} /> EXPLAINABLE AI</div>
          <RotatingBadge />
          <div className="visual-label label-bottom">BUILDING IDEAS INTO IMPACT <span>↗</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((m, i) => <span key={i}>{m}<i>✦</i></span>)}
        </div>
      </div>

      {/* ABOUT */}
      <section className="section-shell about-section" id="about">
        <SectionHeading eyebrow="01 / ABOUT" title={<>A little <em>about</em> me.</>} text="Curiosity-led development, research-driven thinking and a continuous interest in building useful technology." />
        <div className="about-grid">
          <motion.div className="about-copy" {...reveal}>
            <p className="lead">I am a Computer Science postgraduate with an interest in <em>Artificial Intelligence, Machine Learning, Deep Learning and Web Development.</em></p>
            <p>My work spans explainable AI research, medical image analysis, machine learning applications and web projects. I enjoy understanding problems, exploring technical approaches and translating ideas into practical implementations.</p>
            <p>Alongside research and development, I value clean interfaces, accessible experiences and continuous technical growth.</p>
            <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16} /></a>
          </motion.div>
          <div className="about-stat-grid">
            {stats.map((s, i) => (
              <motion.div className="stat-card" key={s.label} onMouseMove={spot} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }} whileHover={{ y: -6 }}>
                <span className="stat-index">0{i + 1}</span>
                <strong><Counter to={s.to} dec={s.dec} suffix={s.suffix} /></strong>
                <small>{s.label}</small>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section-shell" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title={<>Skills & <em>technologies.</em></>} text="Tools used across academic, research and development work. Click a highlighted skill to filter my projects by it." />
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <motion.div className="skill-card" key={group.title} onMouseMove={spot} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.6 }} whileHover={{ y: -6 }}>
              <div className="skill-icon"><group.icon size={21} /></div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.items.map(item => allTech.has(item)
                  ? <button key={item} className="chip linked" onClick={() => pickTech(item)} title={`See projects using ${item}`}>{item}<ArrowUpRight size={12} /></button>
                  : <span key={item} className="chip">{item}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section-shell" id="experience">
        <SectionHeading eyebrow="03 / EXPERIENCE & EDUCATION" title={<>Where I've been <em>learning.</em></>} />
        <Timeline />
      </section>

      {/* PROJECTS */}
      <section className="section-shell projects-section" id="projects">
        <SectionHeading eyebrow="04 / SELECTED WORK" title={<>Projects with <em>purpose.</em></>} text="A selection of research and development projects." />
        <div className="filter-row">
          {categories.map(c => (
            <button key={c} className={filter === c ? "filter active" : "filter"} onClick={() => setFilter(c)}>
              {filter === c && <motion.span layoutId="filterpill" className="filter-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span>{c}</span>
            </button>
          ))}
          <AnimatePresence>
            {tech && <motion.button className="tech-active" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} onClick={() => setTech(null)}>
              Tech: {tech} <X size={14} />
            </motion.button>}
          </AnimatePresence>
        </div>
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((p, i) => <ProjectCard key={p.number} project={p} index={i} activeTech={tech} onTech={pickTech} />)}
          </AnimatePresence>
        </motion.div>
        {visibleProjects.length === 0 && <p className="empty">No projects match that filter yet.</p>}
      </section>

      {/* RESEARCH */}
      <section className="section-shell research-section" id="research">
        <motion.div className="research-panel" {...reveal} onMouseMove={spot}>
          <div className="research-decoration"><div className="research-ring ring-a" /><div className="research-ring ring-b" /><div className="research-ring ring-c" /><BrainCircuit size={54} /></div>
          <div className="research-copy">
            <span className="eyebrow">05 / RESEARCH</span>
            <h2>Exploring AI <em>beyond</em> the prediction.</h2>
            <p>My research interests include explainable artificial intelligence, trustworthy machine learning, medical image analysis and deep learning-based decision support.</p>
            <div className="research-pills"><span>Explainable AI</span><span>Medical Image Analysis</span><span>Trustworthy ML</span><span>Deep Learning</span></div>
            <div className="research-note">
  <Award size={16} />
  <strong>Conference Details</strong>
  <br />
  <strong>Springer ICECAA 2026</strong> — TrustTrace: Explainable Fake News Detection with Blockchain-Based Evidence Recording.
  <br />
  Paper ID: ICECAA-54 | Accepted with revisions
  <br /><br />
  Gnanamani College of Technology, Namakkal
  <br />
  4–5 December 2026

</div>
</div>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section className="section-shell contact-section" id="contact">
        <SectionHeading eyebrow="06 / CONTACT" title={<>Have something <em>in mind?</em></>} text="For opportunities, research discussions or project enquiries, feel free to get in touch." />
        <div className="contact-grid">
          <motion.div className="contact-info" {...reveal}>
            <h3>Let's make a connection.</h3>
            <a className="contact-line" href={`mailto:${PROFILE.email}`}><span><Mail size={18} /></span>{PROFILE.email}<ArrowUpRight size={16} /></a>
            <button className="contact-line copy-line" onClick={copyEmail}><span>{copied ? <Check size={18} /> : <Copy size={18} />}</span>{copied ? "Email copied to clipboard" : "Copy email address"}</button>
            <a className="contact-line" href={PROFILE.github} target="_blank" rel="noreferrer"><span><Github size={18} /></span>GitHub<ArrowUpRight size={16} /></a>
            <a className="contact-line" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={18} /></span>LinkedIn<ArrowUpRight size={16} /></a>
          </motion.div>
          <ContactForm />
        </div>
      </section>
    </main>

    <footer className="footer">
      <a className="brand" href="#home"><span className="brand-mark">D.</span><span className="brand-text">DEVIKA<span className="brand-dot">.</span></span></a>
      {/* <span>Designed & built with curiosity.</span> */}
      <a href="#home">BACK TO TOP ↑</a>
    </footer>
  </div>;
}