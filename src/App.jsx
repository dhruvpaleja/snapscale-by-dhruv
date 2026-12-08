import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { FACTS, EPISODES, RECENT_SHORTS } from "./data.js";

const EASE = [0.22, 1, 0.36, 1];
const thumb = (id) => `img/ep/${id}.webp`;
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const CLIP_LEN = 45;

function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const C = motion[as];
  return (
    <C className={className} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}>{children}</C>
  );
}

function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, lenis;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
}

function KineticWords({ text, delay = 0, className = "" }) {
  return text.split(" ").map((w, i) => (
    <motion.span key={i} className={"inline-block pr-[0.22em] " + className}
      initial={{ opacity: 0, y: "0.55em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: EASE, delay: delay + i * 0.06 }}>{w}</motion.span>
  ));
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <img src="img/logo.png" alt="snapscale" className="h-[22px] w-auto md:h-[26px]" />
        <nav className="hidden items-center gap-7 text-[15px] font-medium text-white/70 md:flex">
          <a href="#gap" className="hover:text-white">The gap</a>
          <a href="#clips" className="hover:text-white">15 clips</a>
          <a href="#recipe" className="hover:text-white">How I cut them</a>
          <a href="#calendar" className="hover:text-white">Calendar</a>
        </nav>
        <a href="#clips" className="rounded-full bg-coral px-4 py-2 text-[14px] font-semibold text-white transition hover:bg-coral2 md:px-5">Play a clip</a>
      </div>
    </header>
  );
}

/* ---------- the vertical clip ---------- */
function ClipPhone({ ep, clip, className = "", auto = false }) {
  const [play, setPlay] = useState(false);
  useEffect(() => { setPlay(false); }, [ep.id, clip.t]);
  const src = `https://www.youtube-nocookie.com/embed/${ep.id}?start=${clip.t}&end=${clip.t + CLIP_LEN}&autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  return (
    <div className={"phone mx-auto " + className}>
      <div className="phone-screen" style={{ aspectRatio: "9 / 16" }}>
        <img src={thumb(ep.id)} alt="" className="absolute inset-0 h-full w-full scale-150 object-cover blur-2xl brightness-[.35]" />
        <div className="absolute inset-x-0 top-0 h-1 bg-white/20"><motion.div key={ep.id + clip.t + auto} className="h-full" style={{ background: ep.color }} initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: auto ? 7 : 0, ease: "linear" }} /></div>
        <div className="absolute left-3 top-4 flex items-center gap-2 text-white">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-coral text-[11px] font-black">S</span>
          <span className="text-[12px] font-semibold">The Snapscale Show</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={ep.id + clip.t} className="absolute inset-x-5 top-[11%] text-center text-[clamp(1.02rem,1.55vw,1.3rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-white"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <KineticWords text={clip.hook} />
          </motion.p>
        </AnimatePresence>
        <div className="absolute inset-x-0 top-[40%] aspect-video w-full overflow-hidden bg-black shadow-[0_20px_40px_-10px_rgba(0,0,0,.6)]">
          {play ? (
            <iframe src={src} title={clip.chapter} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full" />
          ) : (
            <button onClick={() => setPlay(true)} className="group relative h-full w-full" aria-label={`Play ${clip.chapter}`}>
              <img src={thumb(ep.id)} alt="" className="h-full w-full object-cover" />
              <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/10">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 shadow-lg transition group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="#1e1a27"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </span>
            </button>
          )}
        </div>
        <div className="absolute inset-x-4 top-[64%]">
          <span className="inline-block rounded-md px-2 py-1 text-[12px] font-bold text-white" style={{ background: ep.color }}>{ep.guest}</span>
          <p className="mt-1 text-[11px] text-white/70">{ep.role}</p>
        </div>
        <p className="absolute inset-x-4 bottom-5 text-[12px] leading-snug text-white/85">Full episode on The Snapscale Show · starts at {mmss(clip.t)}</p>
      </div>
    </div>
  );
}

/* ---------- hero ---------- */
function Hero() {
  const all = useMemo(() => EPISODES.flatMap((ep) => ep.clips.map((c) => ({ ep, c }))), []);
  const [i, setI] = useState(0);
  useEffect(() => { const t = setTimeout(() => setI((v) => (v + 1) % all.length), 7000); return () => clearTimeout(t); }, [i, all.length]);
  const { ep, c } = all[i];
  return (
    <section className="hero-glow relative overflow-hidden text-white">
      <div className="grid-bg absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_70%_40%,#000,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.15fr_.85fr] md:gap-16 md:px-8 md:pb-24 md:pt-16">
        <div>
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[13px] font-semibold text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" /> A Shorts plan for The Snapscale Show
          </motion.p>
          <h1 className="display mt-6 text-[clamp(2.5rem,5.8vw,5.2rem)]">
            <KineticWords text="Your podcast already" delay={0.1} />
            <br />
            <KineticWords text="holds" delay={0.3} />
            <KineticWords text="15 Shorts." delay={0.4} className="text-coral" />
          </h1>
          <Reveal delay={0.5} as="p" className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/70 md:text-[18.5px]">
            Your three newest episodes are full of great moments, and each one is already split into chapters with clear titles. I couldn’t find a Short from any of them yet. So I lined up fifteen, one per chapter, with a hook for each. Tap play: each clip starts at that exact chapter.
          </Reveal>
          <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3">
            <a href="#clips" className="rounded-full bg-coral px-6 py-3.5 text-[16px] font-semibold text-white shadow-[0_12px_30px_-10px_rgba(255,96,75,.8)] transition hover:-translate-y-0.5">See all 15 clips</a>
            <a href="#calendar" className="rounded-full border-2 border-white/20 px-6 py-3.5 text-[16px] font-semibold transition hover:border-white/60">See the posting calendar</a>
          </Reveal>
          <Reveal delay={0.7} className="mt-10 grid max-w-[560px] grid-cols-3 gap-3">
            {[[String(FACTS.episodesSinceSep), "long episodes since mid-September"], [String(FACTS.shortsSinceSep), "Shorts in the same time"], [String(FACTS.chapters), "ready-made chapters in the newest three"]].map(([v, l]) => (
              <div key={l} className="rounded-2xl border border-white/10 bg-white/5 p-3.5 md:p-4">
                <p className="tabnum text-[28px] font-bold tracking-[-0.03em] md:text-[36px]">{v}</p>
                <p className="mt-1 text-[12px] leading-snug text-white/60 md:text-[13px]">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <motion.div initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.2 }}>
          <ClipPhone ep={ep} clip={c} auto className="w-[270px] md:w-[310px]" />
          <p className="mt-4 text-center text-[13px] text-white/55">Clip {i + 1} of 15 · “{c.chapter}”. Tap play to hear it.</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- the gap ---------- */
function Gap() {
  const rows = [...EPISODES.map((e) => ({ k: "ep", d: e.date, t: e.title, v: e.views, c: e.color })), ...RECENT_SHORTS.map((s) => ({ k: "short", d: s.d, t: s.t }))];
  const order = ["4 Dec", "25 Nov", "11 Nov", "30 Oct", "23 Oct", "16 Oct", "18 Sep"];
  rows.sort((a, b) => order.indexOf(a.d) - order.indexOf(b.d));
  return (
    <section id="gap" className="scroll-mt-16 bg-paper px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">The gap</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">Long talks go up. <span className="text-coral">The short ones don’t follow.</span></h2>
          <p className="mt-5 text-[17px] leading-relaxed text-stone">Your channel has a great habit: a new full episode every two or three weeks. But the Shorts slowed down. The last one is about Snapscale itself, and none come from the three newest guests. Those talks are 40 to 50 minutes long, so most people never reach the best parts.</p>
          <p className="mt-4 text-[17px] leading-relaxed text-stone">Short clips are how new clinic owners find a long show. Every clip points back to the full episode.</p>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 rounded-[28px] border border-line bg-white p-4 md:p-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-stone">Your channel, newest first</p>
          <div className="mt-4 space-y-2">
            {rows.map((r) => (
              <div key={r.t} className={"flex items-center gap-3 rounded-2xl p-3 " + (r.k === "ep" ? "bg-ink text-white" : "bg-paper")}>
                <span className={"w-14 shrink-0 text-[12px] font-bold " + (r.k === "ep" ? "text-white/60" : "text-stone")}>{r.d}</span>
                <span className={"shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold " + (r.k === "ep" ? "bg-coral text-white" : "bg-white text-ink ring-1 ring-line")}>{r.k === "ep" ? "EPISODE" : "SHORT"}</span>
                <span className="min-w-0 flex-1 truncate text-[14px] font-medium">{r.t}</span>
                {r.k === "ep" && <span className="shrink-0 text-[12px] font-semibold text-coral">0 Shorts</span>}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- the 15 clips ---------- */
function Clips() {
  const [e, setE] = useState(0);
  const [c, setC] = useState(0);
  const ep = EPISODES[e];
  const clip = ep.clips[c];
  useEffect(() => { setC(0); }, [e]);
  return (
    <section id="clips" className="scroll-mt-16 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">15 clips, ready to cut</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.6rem)]">Pick a guest. Pick a chapter. <span className="text-coral">Hear the clip.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-stone">Each clip below plays your real episode from the start of that chapter. The text on top is the hook I would put on screen. In the final edit I’d trim each one to its strongest 30 to 45 seconds and add captions.</p>
        </Reveal>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {EPISODES.map((x, k) => (
            <button key={x.id} onClick={() => setE(k)} className={"relative flex items-center gap-3 overflow-hidden rounded-2xl border p-3 text-left transition " + (k === e ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/30")}>
              <img src={thumb(x.id)} alt="" className="h-14 w-24 shrink-0 rounded-lg object-cover" />
              <span className="min-w-0">
                <span className="block text-[12px] font-bold" style={{ color: k === e ? "#fff" : x.color }}>{x.date} · {x.guest}</span>
                <span className={"block truncate text-[14px] font-semibold " + (k === e ? "text-white/85" : "")}>{x.title}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[340px_1fr] lg:gap-12">
          <div className="lg:sticky lg:top-24">
            <ClipPhone ep={ep} clip={clip} className="w-[270px] md:w-[300px]" />
          </div>
          <div>
            <LayoutGroup>
              <div className="space-y-2.5">
                {ep.clips.map((x, k) => (
                  <button key={x.t} onClick={() => setC(k)} className={"relative block w-full rounded-2xl p-4 text-left transition md:p-5 " + (k === c ? "text-white" : "bg-white ring-1 ring-line hover:ring-ink/30")}>
                    {k === c && <motion.span layoutId="clipbg" className="absolute inset-0 rounded-2xl bg-ink" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                    <span className="relative flex items-start gap-4">
                      <span className="tabnum mt-0.5 w-12 shrink-0 rounded-md py-1 text-center text-[12px] font-bold text-white" style={{ background: ep.color }}>{mmss(x.t)}</span>
                      <span className="min-w-0">
                        <span className="block text-[18px] font-bold leading-snug tracking-[-0.01em]">“{x.hook}”</span>
                        <span className={"mt-1 block text-[13px] " + (k === c ? "text-white/60" : "text-stone")}>Chapter: {x.chapter}</span>
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
            <a href={`https://www.youtube.com/watch?v=${ep.id}&t=${clip.t}s`} target="_blank" rel="noreferrer" className="mt-5 inline-block text-[14px] font-semibold text-coral hover:underline">Open this moment on YouTube ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- how each clip is cut ---------- */
function Recipe() {
  const steps = [
    { s: "0–2s", t: "Hook on screen", d: "One plain line, big and bold, before anyone speaks.", w: 8 },
    { s: "2–8s", t: "The guest’s best line", d: "Cut straight to the sentence that makes the point. No warm-up.", w: 18 },
    { s: "8–35s", t: "The story, tightened", d: "Remove pauses and repeats. Add B-roll of clinics and front desks where the talk gets abstract.", w: 48 },
    { s: "35–45s", t: "Land it", d: "The guest’s answer in one line, then “Full episode on The Snapscale Show.”", w: 26 },
  ];
  return (
    <section id="recipe" className="scroll-mt-16 bg-ink px-5 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">How I’d cut each one</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">Same simple shape, <span className="text-coral">every time.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/65">Captions on every word, checked for spelling. Guest name and title on screen. Your coral and dark purple, so every clip looks like the show.</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 flex h-14 overflow-hidden rounded-2xl ring-1 ring-white/10">
          {steps.map((x, i) => (
            <motion.div key={x.s} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE, delay: 0.15 * i }}
              style={{ width: x.w + "%", transformOrigin: "left", background: ["#ff604b", "#ff8a78", "#3b334d", "#8675f0"][i] }}
              className="flex items-center px-3 text-[12px] font-bold">{x.s}</motion.div>
          ))}
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {steps.map((x, i) => (
            <Reveal key={x.s} delay={0.1 + i * 0.06} className="rounded-[22px] border border-white/10 bg-white/5 p-5">
              <p className="text-[13px] font-bold text-coral">{x.s}</p>
              <h3 className="mt-2 text-[19px] font-bold">{x.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{x.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- posting calendar ---------- */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
function Calendar() {
  const [per, setPer] = useState(3);
  const all = useMemo(() => EPISODES.flatMap((ep) => ep.clips.map((c) => ({ ep, c }))), []);
  const weeks = Math.ceil(all.length / per);
  const slots = per === 5 ? [0, 1, 2, 3, 4] : per === 3 ? [0, 2, 4] : [1, 3];
  return (
    <section id="calendar" className="scroll-mt-16 bg-paper px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow">Posting calendar</p>
            <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">Three episodes = <span className="text-coral">{weeks} weeks of Shorts.</span></h2>
            <p className="mt-5 text-[17px] leading-relaxed text-stone">Pick how often you want to post. Clips from different guests take turns, so the feed never feels like one long episode. New episodes keep filling the queue.</p>
            <div className="mt-7 inline-flex rounded-full bg-white p-1 ring-1 ring-line">
              {[2, 3, 5].map((n) => (
                <button key={n} onClick={() => setPer(n)} className={"relative rounded-full px-4 py-2 text-[14px] font-semibold transition " + (per === n ? "text-white" : "text-stone hover:text-ink")}>
                  {per === n && <motion.span layoutId="perbg" className="absolute inset-0 rounded-full bg-ink" />}
                  <span className="relative">{n} a week</span>
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 overflow-x-auto rounded-[26px] border border-line bg-white p-4 md:p-5">
            <div className="grid min-w-[520px] grid-cols-[70px_repeat(5,1fr)] gap-1.5 text-[12px]">
              <span />
              {DAYS.map((d) => <span key={d} className="pb-1 text-center font-bold text-stone">{d}</span>)}
              {Array.from({ length: weeks }).map((_, w) => (
                <Week key={w} w={w} per={per} slots={slots} all={all} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
function Week({ w, per, slots, all }) {
  // interleave guests: clip k goes to episode k % 3
  const order = useMemo(() => {
    const out = [];
    for (let i = 0; i < 5; i++) EPISODES.forEach((ep) => out.push({ ep, c: ep.clips[i] }));
    return out;
  }, []);
  return (
    <>
      <span className="self-center font-bold text-stone">Week {w + 1}</span>
      {DAYS.map((d, di) => {
        const si = slots.indexOf(di);
        const item = si >= 0 ? order[w * per + si] : null;
        return (
          <div key={d} className="min-h-[54px] rounded-lg bg-paper p-1.5">
            {item && (
              <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full rounded-md p-1.5 text-white" style={{ background: item.ep.color }}>
                <p className="text-[10px] font-bold opacity-80">{item.ep.guest.split(" ")[0]}</p>
                <p className="line-clamp-2 text-[11px] font-semibold leading-tight">{item.c.hook}</p>
              </motion.div>
            )}
          </div>
        );
      })}
    </>
  );
}

function Cta() {
  return (
    <section className="px-5 py-20 md:px-8">
      <Reveal className="navy-bg relative mx-auto max-w-7xl overflow-hidden rounded-[32px] px-6 py-14 text-center text-white md:py-20">
        <div className="relative">
          <h2 className="h2 mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">Built by someone who wants to <span className="text-coral">cut these with you.</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/75">I’m Dhruv Paleja, applying for your Video Editor (Remote IN) and Social Media Manager roles. I edit in Premiere Pro and DaVinci Resolve, cut short videos in CapCut, and make AI video ads with Google Flow. I also do hands-on SEO and run Meta and Google ads. I can join immediately.</p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <a href="mailto:chindhru@gmail.com?subject=Snapscale%20Show%20clips" className="flex-1 rounded-full bg-white py-4 text-[16px] font-semibold text-ink transition hover:-translate-y-0.5">Write to Dhruv</a>
            <a href="https://drive.google.com/drive/folders/187ORd6JUPCZPvcImdF42Nww8RJjVM_7t" target="_blank" rel="noreferrer" className="flex-1 rounded-full border-2 border-white/30 py-4 text-[16px] font-semibold transition hover:border-white">See my video ads</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-white text-stone">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-[14px] md:flex-row md:items-center md:justify-between md:px-8">
        <img src="img/logo.png" alt="snapscale" className="h-6 w-auto self-start" />
        <p className="max-w-xl">Episodes, chapters, dates, views and Shorts from Snapscale’s YouTube channel, 8 Dec 2026. Clips play from your own videos. Hooks, edit plan and calendar by Dhruv.</p>
      </div>
      <p className="border-t border-line py-4 text-center text-[12px]">Unsolicited concept by Dhruv Paleja · not Snapscale’s official site</p>
    </footer>
  );
}

export default function App() {
  useLenis();
  return (
    <>
      <div className="bg-coral py-1.5 text-center text-[12px] font-semibold text-white">Concept by Dhruv Paleja · not Snapscale’s official site</div>
      <Nav />
      <main>
        <Hero />
        <Gap />
        <Clips />
        <Recipe />
        <Calendar />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
