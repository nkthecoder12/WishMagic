"use client";
import { Guide } from "./Guide";
import { validFestival } from "../lib/festivals";
import { useEffect, useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
  Share2,
  WandSparkles,
  Gift,
  Snowflake,
  PartyPopper,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import dynamic from "next/dynamic";
import {
  festivals,
  Wish,
  words,
  sign,
  heading,
  Festival,
} from "../lib/festivals";
import { Effects, music } from "./Effects";
import { Logo, MenuButton } from "./Nav";
import { enabled, track, visit } from "./metrics";
const Share = dynamic(() => import("./Share"));
export function Countdown() {
  const [left, set] = useState<number>();
  useEffect(() => {
    function tick() {
      set(
        Math.max(
          0,
          Math.floor(
            (new Date(festivals["new-year"].date + "T00:00:00").getTime() -
              Date.now()) /
              1000,
          ),
        ),
      );
    }
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="clock">
      {left === 0
        ? "Welcome to 2027!"
        : [86400, 3600, 60, 1].map((v, i) => (
            <span key={v}>
              {left === undefined
                ? "–"
                : String(
                    Math.floor(left / v) % [Infinity, 24, 60, 60][i],
                  ).padStart(2, "0")}
              <small>{["Days", "Hours", "Min", "Sec"][i]}</small>
            </span>
          ))}
    </div>
  );
}
export default function Experience({
  initial,
  id,
  local,
  scene,
  guide = false,
}: {
  initial: Wish;
  id?: string;
  local?: boolean;
  scene?: Festival;
  guide?: boolean;
}) {
  const [festival, setFestival] = useState(scene || initial.festival),
    [phase, set] = useState(0),
    [sharing, share] = useState(false),
    [sound, toggle] = useState(false);
  const audio = useRef<ReturnType<typeof music> | null>(null),
    root = useRef<HTMLElement>(null);
  const f = festivals[festival],
    night = f.scene === "midnight",
    revealed = phase === 2 || night;
  const w =
    festival === initial.festival
      ? initial
      : { ...initial, festival, message: "" };
  const linked = !!id;
  const path = linked
    ? "/wish/" +
      initial.festival +
      "/" +
      id +
      (festival !== initial.festival ? "?scene=" + festival : "")
    : "/" + festival;
  const t = (en: string, ta: string, hi: string) => ({ en, ta, hi })[w.lang];
  useEffect(() => {
    visit(initial.festival);
    if (id) {
      track("recipient_open", initial.festival);
      try {
        if (enabled()) sessionStorage.setItem("received", "1");
      } catch {
        /* Storage is optional. */
      }
    }
    return () => audio.current?.stop();
  }, []);
  useEffect(() => {
    track("start", festival);
    if (!night) track("santa", festival);
    else {
      track("reveal", festival);
      track("complete", festival);
    }
    let disposed = false,
      clean: () => void = () => {};
    if (
      !matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px)")
        .matches
    )
      import("gsap")
        .then(({ gsap }) => {
          if (disposed) return;
          const ctx = gsap.context(() => {
            const tl = gsap.timeline();
            if (!night)
              tl.from(".arrival", {
                x: 95,
                y: 20,
                rotation: 6,
                duration: f.arrival,
                ease: "back.out(1.4)",
              });
            tl.from(
              ".intro",
              { y: 16, stagger: 0.09, duration: 0.7, ease: "power3.out" },
              0,
            );
            const pause = () => {
              tl.paused(document.hidden);
            };
            document.addEventListener("visibilitychange", pause);
            return () =>
              document.removeEventListener("visibilitychange", pause);
          }, root);
          clean = () => ctx.revert();
        })
        .catch(() => {});
    return () => {
      disposed = true;
      clean();
    };
  }, [festival]);
  useEffect(() => {
    if (phase !== 1) return;
    const timer = setTimeout(
      () => {
        set(2);
        track("reveal", festival);
        track("complete", festival);
      },
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 445,
    );
    return () => clearTimeout(timer);
  }, [phase, festival]);
  function open() {
    if (phase) return;
    set(1);
    audio.current?.chime();
    navigator.vibrate?.(22);
    track("gift", festival);
  }
  useEffect(() => {
    function restore() {
      const value = id
        ? new URLSearchParams(location.search).get("scene")
        : location.pathname.slice(1);
      set(0);
      setFestival(value && validFestival(value) ? value : initial.festival);
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [initial.festival, id]);
  function change(key: Festival) {
    if (key !== festival) {
      const target = id
        ? location.pathname + (key === initial.festival ? "" : "?scene=" + key)
        : "/" + key;
      window.history.pushState(null, "", target);
    }
    set(0);
    setFestival(key);
  }
  function show() {
    share(true);
    track("share", festival);
  }
  const create = "/create?festival=" + festival;
  const art = {
    src: "/santa.webp",
    srcSet: "/santa-sm.webp 480w, /santa.webp 900w",
    sizes: "(max-width: 760px) 70vw, 40vw",
  };
  return (
    <>
      <main
        ref={root}
        className={
          "stage " +
          (night ? "night " : "") +
          (phase ? "opened " : "") +
          (revealed ? "shown" : "")
        }
        style={{ "--gold": f.accent } as React.CSSProperties}
      >
        <picture key={f.background}>
          <source
            media="(max-width:760px)"
            srcSet={"/" + f.background + "-sm.webp"}
          />
          <img
            fetchPriority="high"
            className="land"
            width={1672}
            height={941}
            alt={
              night
                ? "Fireworks over a city by the water"
                : "Snowy village lit by Christmas lights"
            }
            src={"/" + f.background + ".webp"}
          />
        </picture>
        <Effects
          burst={phase === 1}
          gold={w.theme === "Stardust"}
          night={night}
        />
        <header>
          <Logo />
          <div className="switch">
            {Object.values(festivals).map((item) => (
              <button
                key={item.id}
                aria-pressed={festival === item.id}
                onClick={() => change(item.id)}
              >
                {item.character ? <Snowflake /> : <PartyPopper />}
                {item.name}
              </button>
            ))}
          </div>
          <div className="tools">
            <button
              className="round"
              aria-label={sound ? "Mute music" : "Play music"}
              aria-pressed={sound}
              onClick={(e) => {
                try {
                  if (sound) audio.current?.stop();
                  else audio.current = music();
                  if (sound) audio.current = null;
                  toggle(!sound);
                } catch {
                  e.currentTarget.title = "Audio unavailable";
                  e.currentTarget.disabled = true;
                }
              }}
            >
              {sound ? <Volume2 /> : <VolumeX />}
            </button>
            <button className="round" aria-label="Share" onClick={show}>
              <Share2 />
            </button>
            <MenuButton id={id} />
          </div>
        </header>
        <section key={festival} className="story">
          <div className="copy" aria-live="polite">
            {!revealed ? (
              <>
                <div className="orn intro">
                  <i />✦<i />
                </div>
                <h1
                  aria-label="Merry Christmas"
                  className="hero intro"
                  style={{ fontFamily: f.font }}
                >
                  <span>Merry</span>
                  <strong>Christmas</strong>
                </h1>
                <p className="subtitle intro" lang={w.lang}>
                  {w.recipient && <b>{w.recipient}, </b>}
                  {t(
                    "Santa has a special surprise for you.",
                    "சாண்டாவிடம் உங்களுக்காக ஒரு பரிசு இருக்கிறது.",
                    "सांता के पास आपके लिए एक खास तोहफ़ा है।",
                  )}
                </p>
              </>
            ) : (
              <div className="letter intro" lang={w.lang}>
                {night && w.lang === "en" ? (
                  <h1 aria-label={"Happy New Year 2027 " + w.recipient}>
                    Happy New Year<strong>2027</strong>
                    {w.recipient && <small>{w.recipient}</small>}
                  </h1>
                ) : (
                  <h1>{heading(w)}</h1>
                )}
                <p>{words(w)}</p>
                {w.sender && <b>{sign(w)}</b>}
                {night && !id && <Countdown />}
              </div>
            )}
            <div className="actions intro">
              {revealed ? (
                <>
                  <button className="primary" onClick={show}>
                    <Share2 />
                    Share this wish
                  </button>
                  <a className="create" href={create}>
                    <WandSparkles />
                    Create your own wish
                  </a>
                  {f.next ? (
                    <button className="next" onClick={() => change(f.next)}>
                      Step into 2027 <ArrowRight />
                    </button>
                  ) : null}
                </>
              ) : (
                <>
                  <button className="primary" onClick={open}>
                    <Gift />
                    {t("Open your gift", "பரிசைத் திறக்கவும்", "तोहफ़ा खोलें")}
                  </button>
                  <a className="create" href={create}>
                    <WandSparkles />
                    Create your own wish
                  </a>
                </>
              )}
            </div>
          </div>
          {!night && (
            <div className="arrival">
              <div className="santa">
                <picture className="contents">
                  <source media="(max-width:480px)" srcSet="/santa-sm.webp" />
                  <img
                    {...art}
                    width={900}
                    height={1085}
                    fetchPriority="high"
                    className="body"
                    alt="Santa smiling and waving"
                  />
                </picture>
                <picture className="contents">
                  <source media="(max-width:480px)" srcSet="/santa-sm.webp" />
                  <img
                    {...art}
                    width={900}
                    height={1085}
                    className="hand"
                    alt=""
                  />
                </picture>
                {phase !== 2 && (
                  <button
                    className="parcel"
                    aria-label="Unwrap present"
                    onClick={open}
                  >
                    <span />
                    <picture className="contents">
                      <source
                        media="(max-width:480px)"
                        srcSet="/gift-sm.webp"
                      />
                      <img
                        width={480}
                        height={469}
                        className="base"
                        alt=""
                        src="/gift.webp"
                        srcSet="/gift-sm.webp 240w, /gift.webp 480w"
                        sizes="(max-width:760px) 22vw, 13vw"
                      />
                    </picture>
                    <picture className="contents">
                      <source
                        media="(max-width:480px)"
                        srcSet="/gift-sm.webp"
                      />
                      <img
                        width={480}
                        height={469}
                        className="lid"
                        alt=""
                        src="/gift.webp"
                        srcSet="/gift-sm.webp 240w, /gift.webp 480w"
                        sizes="(max-width:760px) 22vw, 13vw"
                      />
                    </picture>
                    <picture className="contents">
                      <source
                        media="(max-width:480px)"
                        srcSet="/gift-sm.webp"
                      />
                      <img
                        width={480}
                        height={469}
                        className="bow"
                        alt=""
                        src="/gift.webp"
                        srcSet="/gift-sm.webp 240w, /gift.webp 480w"
                        sizes="(max-width:760px) 22vw, 13vw"
                      />
                    </picture>
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
        {phase === 2 && (
          <button
            className="replay round"
            aria-label="Replay gift"
            onClick={() => set(0)}
          >
            <RotateCcw />
          </button>
        )}
        {sharing && (
          <Share
            w={w}
            path={path}
            local={!!linked && local}
            close={() => share(false)}
          />
        )}
      </main>
      {guide && <Guide page={festival} />}
    </>
  );
}
