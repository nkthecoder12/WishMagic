"use client";
import { useState, useRef, useEffect } from "react";
import {
  Gift,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  ArrowRight,
  Download,
  SkipForward,
} from "lucide-react";
import dynamic from "next/dynamic";
import { Logo, MenuButton } from "../Nav";
import { Effects, music } from "../Effects";
import { enabled, track, visit } from "../metrics";
import { Wish, sign, heading, words, Lang } from "../../lib/festivals";
import {
  Magic,
  experiences,
  choose,
  localize,
  pathFor,
  target,
  validResult,
  topics,
} from "../../lib/magic";
import {
  categories,
  fortunes,
  headlines,
  textFor,
  trio,
} from "../../lib/messages";
import "./scene.css";
const Wheel = dynamic(() => import("./Wheel"));
const Share = dynamic(() => import("../Share"));
type Phase = "intro" | "arrival" | "waiting" | "reveal" | "completed";
function useClock(ms: number, paused: boolean, finish: () => void) {
  const cb = useRef(finish);
  useEffect(() => {
    cb.current = finish;
  });
  const remaining = useRef(ms);
  useEffect(() => {
    remaining.current = ms;
  }, [ms]);
  useEffect(() => {
    if (!ms || paused) return;
    const start = performance.now(),
      timer = window.setTimeout(() => cb.current(), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(
        0,
        remaining.current - (performance.now() - start),
      );
    };
  }, [ms, paused]);
}
function translate(lang: Lang) {
  return (en: string, ta: string, hi: string) => localize(lang, [en, ta, hi]);
}
export default function Scene({
  wish,
  id,
  local,
  preview = false,
  close,
}: {
  wish: Wish;
  id?: string;
  local?: boolean;
  preview?: boolean;
  close?: () => void;
}) {
  const [isBonus, bonus] = useState(false);
  const kind: Magic = isBonus ? "wheel" : wish.magic!;
  const cfg = experiences[kind];
  const [topic, setTopic] = useState(wish.topic || topics(kind)[0]);
  const [phase, setPhase] = useState<Phase>(
    kind === "santa" ? "intro" : "waiting",
  );
  const [paused, pause] = useState(false),
    [reduced, reduce] = useState(false),
    [run, restart] = useState(0);
  const [number, pick] = useState<number>(),
    [sound, toggle] = useState(false),
    [sharing, share] = useState<false | "share" | "download">(false);
  const audio = useRef<ReturnType<typeof music> | null>(null),
    locked = useRef(false),
    last = useRef<number | undefined>(undefined);
  const swipe = useRef<number | null>(null),
    root = useRef<HTMLElement>(null);
  const w = { ...wish, magic: kind, topic },
    lang = w.lang,
    t = translate(lang),
    li = lang === "ta" ? 1 : lang === "hi" ? 2 : 0;
  const intro = phase === "intro" || phase === "arrival",
    busy = phase === "reveal",
    done = phase === "completed";
  const fortune = kind === "wheel" || kind === "cookie";
  const path = id ? "/wish/" + w.festival + "/" + id : cfg.path;
  const resultPath =
    path +
    (isBonus ? "?bonus=wheel" : "") +
    (done && fortune && number !== undefined
      ? (isBonus ? "&" : "?") + "result=" + number
      : "");
  const name = w.recipient;
  const emit = (event: string) => {
    if (!preview) track(event, w.festival, lang, "", kind);
  };
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const visibility = () => pause(document.hidden),
      motion = () => reduce(!!mq?.matches);
    visibility();
    motion();
    document.addEventListener("visibilitychange", visibility);
    mq?.addEventListener?.("change", motion);
    const params = new URLSearchParams(location.search);
    const extra =
      wish.magic === "portal" &&
      wish.addWheel &&
      params.get("bonus") === "wheel";
    if (extra && !preview) bonus(true);
    const n = validResult(extra ? "wheel" : wish.magic!, params.get("result"));
    if (n !== undefined && !preview) {
      pick(n);
      last.current = n;
      locked.current = true;
      setPhase("completed");
    }
    if (!preview) {
      visit(wish.festival);
      if (id) {
        emit("recipient_open");
        try {
          if (enabled()) sessionStorage.setItem("received", "1");
        } catch {
          /* optional */
        }
      }
    }
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      mq?.removeEventListener?.("change", motion);
      audio.current?.stop();
    };
  }, []);
  useEffect(() => {
    emit("start");
  }, [kind, run]);
  useEffect(() => {
    if (done) {
      emit("complete");
      if (fortune) emit("fortune");
      root.current
        ?.querySelector<HTMLElement>(".result-title")
        ?.focus({ preventScroll: true });
    }
  }, [done]);
  useEffect(() => {
    if (reduced && intro) setPhase("waiting");
    if (reduced && busy) setPhase("completed");
  }, [reduced, intro, busy]);
  useClock(
    phase === "intro"
      ? 1100
      : phase === "arrival"
        ? 4450
        : busy
          ? cfg.delay
          : 0,
    paused,
    () =>
      setPhase(
        phase === "intro"
          ? "arrival"
          : phase === "arrival"
            ? "waiting"
            : "completed",
      ),
  );
  function reveal(skip = false) {
    if (locked.current || done) return;
    locked.current = true;
    if (fortune) {
      const n = choose(kind, topic, last.current);
      pick(n);
      last.current = n;
    }
    if (kind === "santa") emit("gift");
    if (kind === "portal" || kind === "letter") emit(kind);
    if (w.chime !== false && sound) audio.current?.chime();
    setPhase(skip || reduced ? "completed" : "reveal");
  }
  function reset(next = false) {
    emit(next ? "selected" : "replay");
    bonus(next || isBonus);
    pick(undefined);
    locked.current = false;
    setPhase(kind === "santa" && !reduced ? "intro" : "waiting");
    restart((v) => v + 1);
    if (!preview)
      history.replaceState(
        null,
        "",
        path + (next || isBonus ? "?bonus=wheel" : ""),
      );
    root.current?.scrollIntoView({ block: "start" });
  }
  function listen() {
    try {
      if (sound) {
        audio.current?.stop();
        audio.current = null;
      } else audio.current = music();
      toggle(!sound);
    } catch {
      toggle(false);
    }
  }
  function shareNow() {
    emit("share");
    share("share");
  }
  const caption = localize(lang, cfg.action);
  const greeting =
    kind === "portal"
      ? t(
          "Welcome to the possibilities of ",
          "புதிய வாய்ப்புகள் நிறைந்த ",
          "नई संभावनाओं का साल ",
        ) + target
      : kind === "letter"
        ? t("A letter for you", "உனக்கான கடிதம்", "तुम्हारे लिए एक चिट्ठी")
        : kind === "wheel" && done && number !== undefined
          ? categories[li][number % 8]
          : kind === "cookie"
            ? localize(lang, headlines.cookie)
            : w.general
              ? localize(lang, headlines.general)
              : heading({ ...w, recipient: "" });
  const body = textFor(w, words(w)),
    fortuneLine = done && number !== undefined ? fortunes(w, number) : "";
  const simple = kind === "santa" || kind === "globe";

  const [year, setYear] = useState<number>();
  useEffect(() => setYear(new Date().getFullYear()), []);
  const story =
    kind === "portal"
      ? t(
          "An imagined journey into ",
          "ஒரு கற்பனைப் பயணம் · ",
          "एक काल्पनिक सफ़र · ",
        ) + target
      : kind === "letter"
        ? t(
            "Fictional letter · December 31, ",
            "கற்பனைக் கடிதம் · டிசம்பர் 31, ",
            "काल्पनिक पत्र · 31 दिसंबर ",
          ) + target
        : fortune
          ? t(
              "Just for fun · Not a prediction",
              "விளையாட்டுக்கு மட்டும் · கணிப்பு அல்ல",
              "सिर्फ़ मनोरंजन के लिए · भविष्यवाणी नहीं",
            )
          : cfg.name;
  const title =
    kind === "santa"
      ? name
        ? t("Hey, ", "வணக்கம், ", "नमस्ते, ") + name + "!"
        : t("A delivery for you", "உனக்கான பரிசு", "तुम्हारे लिए तोहफ़ा")
      : kind === "portal"
        ? (name ? name + ", " : "") +
          t(
            name ? "your next chapter awaits" : "Your next chapter awaits",
            "புதிய அத்தியாயம் காத்திருக்கிறது",
            "एक नया अध्याय तुम्हारा इंतज़ार कर रहा है",
          )
        : kind === "letter"
          ? t(
              "Incoming message from your future self",
              "எதிர்கால உன்னிடமிருந்து ஒரு செய்தி",
              "भविष्य से तुम्हारा संदेश",
            )
          : kind === "globe"
            ? t("Someone’s in the snow", "பனியில் ஒரு ரகசியம்", "बर्फ़ में एक राज़")
            : kind === "stars"
              ? t(
                  "A name written in starlight",
                  "நட்சத்திரங்களில் ஒரு பெயர்",
                  "सितारों में एक नाम",
                )
              : cfg.name;
  const [firing, fire] = useState(false);
  useEffect(() => {
    if (done && (kind === "portal" || kind === "wheel")) {
      fire(true);
      const timer = setTimeout(() => fire(false), 3600);
      return () => {
        clearTimeout(timer);
        fire(false);
      };
    }
  }, [done, kind]);
  const download = {
    ...w,
    message: [
      fortuneLine,
      ...(!fortune || id ? [body] : []),
      ...(kind === "portal" ? trio[li] : []),
    ]
      .filter(Boolean)
      .join(" "),
  };
  return (
    <main
      ref={root}
      className={
        "theatre magic-" +
        kind +
        " phase-" +
        phase +
        (paused ? " paused" : "") +
        (w.theme === "Stardust" ? " stardust" : "")
      }
      data-phase={phase}
      style={{ "--duration": cfg.delay + "ms" } as React.CSSProperties}
    >
      <div
        className="panorama"
        style={{
          backgroundImage: simple
            ? "url(/village-sm.webp)"
            : done && (kind === "portal" || kind === "wheel")
              ? "url(/sky-sm.webp)"
              : undefined,
        }}
      />
      {(!done || firing) && !paused && (
        <Effects
          night={firing || (!simple && kind !== "portal")}
          burst={busy}
          gold={!simple || busy || w.theme === "Stardust"}
        />
      )}
      <header>
        <Logo />
        <div className="tools">
          {preview && (
            <button className="edit" onClick={close}>
              Back to editor
            </button>
          )}

          <button
            className="round"
            aria-label={sound ? "Mute music" : "Play music"}
            aria-pressed={sound}
            onClick={listen}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          {!preview && (
            <button className="round" aria-label="Share" onClick={shareNow}>
              <Share2 />
            </button>
          )}
          {!preview && <MenuButton id={id} />}
        </div>
      </header>
      <div key={run} className="screen" lang={lang}>
        <p className="scene-label">{story}</p>
        {!done ? (
          <>
            <h1>{title}</h1>
            {kind === "santa" && (
              <p>
                {t(
                  "Someone sent you a little Christmas magic.",
                  "உனக்காக ஒரு கிறிஸ்துமஸ் பரிசு வந்திருக்கிறது.",
                  "तुम्हारे लिए क्रिसमस का एक तोहफ़ा आया है।",
                )}
              </p>
            )}
            {phase === "arrival" && (
              <div className="flight" aria-hidden="true">
                <span />
                {Array.from({ length: 22 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      left: -i * 3 + "%",
                      top: 54 + Math.sin(i) * 8 + "%",
                      animationDelay: i * -0.06 + "s",
                    }}
                  />
                ))}
                <img src="/magic/sleigh.webp" alt="" />
              </div>
            )}
            <div
              className={"prop " + (kind === "santa" ? "parcel-magic" : "")}
              aria-hidden="true"
              onClick={() => reveal()}
              onPointerDown={(e) => {
                swipe.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (
                  kind === "globe" &&
                  swipe.current !== null &&
                  Math.abs(e.clientX - swipe.current) > 26
                )
                  reveal();
                swipe.current = null;
              }}
            >
              {kind === "santa" && (
                <>
                  <img className="gift-bottom" src="/gift.webp" alt="" />
                  <img className="gift-top" src="/gift.webp" alt="" />
                </>
              )}
              {kind === "portal" && (
                <>
                  <div className="rift" />
                  <div className="rings">
                    {[0, 1, 2, 3].map((i) => (
                      <i key={i} style={{ animationDelay: -i * 0.45 + "s" }} />
                    ))}
                  </div>
                  <strong>
                    {year !== undefined && year >= target ? target : target - 1}
                  </strong>
                </>
              )}
              {kind === "wheel" && <Wheel index={number ?? -1} />}
              {kind === "letter" && (
                <div className="mail-art">
                  <span />
                </div>
              )}
              {kind === "globe" && (
                <div className="crystal">
                  <span />
                </div>
              )}
              {kind === "cookie" && (
                <>
                  <img src="/magic/cookie.webp" alt="" />
                  <img src="/magic/cookie.webp" alt="" />
                </>
              )}
              {kind === "stars" && <div className="constellation">✦</div>}
              {kind !== "wheel" && (
                <div className="spark-cloud">
                  {Array.from({ length: 34 }, (_, i) => (
                    <i
                      key={i}
                      style={
                        {
                          "--angle": i * 137 + "deg",
                          "--distance": 30 + (i % 7) * 8 + "%",
                          "--lag": (i % 5) * 35 + "ms",
                        } as React.CSSProperties
                      }
                    >
                      ✦
                    </i>
                  ))}
                </div>
              )}
            </div>
            {!id && !preview && topics(kind).length > 0 && (
              <label className="mood">
                Message category
                <select
                  value={topic}
                  disabled={busy}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {topics(kind).map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            )}
            <button
              aria-disabled={busy}
              className="primary open-surprise"
              onClick={() => reveal()}
            >
              {simple ? <Gift /> : <ArrowRight />}
              {caption}
            </button>
            {intro && (
              <button className="skip" onClick={() => reveal(true)}>
                <SkipForward />
                {t("Skip to my greeting", "வாழ்த்தைக் காட்டு", "सीधे संदेश देखें")}
              </button>
            )}
            {busy && kind !== "wheel" && (
              <button className="skip" onClick={() => setPhase("completed")}>
                <SkipForward />
                {t("Skip animation", "உடனே காட்டு", "सीधे देखें")}
              </button>
            )}
            {busy && kind === "wheel" && <p role="status">Spinning…</p>}
            {!preview && !id && !intro && !busy && (
              <a className="subtle" href={pathFor(kind)}>
                Personalize this surprise →
              </a>
            )}
          </>
        ) : (
          <>
            <div className="celebrate" aria-hidden="true">
              {Array.from({ length: 42 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: ((i * 43) % 100) + "%",
                    animationDelay: (i % 11) * 0.055 + "s",
                  }}
                />
              ))}
            </div>
            <article className="outcome" aria-live="polite">
              <h1 className="result-title" tabIndex={-1}>
                {greeting}
                {name && <span>{name}</span>}
              </h1>
              {fortuneLine && <p className="thought">{fortuneLine}</p>}
              {(!fortune || id || preview) && <p>{body}</p>}
              {kind === "portal" && (
                <ol>
                  {trio[li].map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ol>
              )}
              {w.sender && <b>{sign(w)}</b>}
            </article>
            {kind === "portal" && w.addWheel && (
              <button className="bonus" onClick={() => reset(true)}>
                Discover my {target} fortune ✦
              </button>
            )}
            {!preview && (
              <div className="result-actions">
                <a className="primary" href={pathFor(kind, !!id)}>
                  {id
                    ? t(
                        "Send a wish back",
                        "பதில் வாழ்த்து அனுப்பு",
                        "जवाबी शुभकामना भेजें",
                      )
                    : t(
                        "Create your own magic",
                        "உங்கள் வாழ்த்தை உருவாக்கவும்",
                        "अपना संदेश बनाएँ",
                      )}
                </a>
                <button className="secondary" onClick={shareNow}>
                  <Share2 />
                  Share this surprise
                </button>
                <button className="secondary" onClick={() => share("download")}>
                  <Download />
                  Download options
                </button>
                {id && <a href="/create">Surprise someone else</a>}
              </div>
            )}
            <button className="revisit" onClick={() => reset()}>
              <RotateCcw />
              Replay the magic
            </button>
            {preview && (
              <button className="primary" onClick={close}>
                Back to editor
              </button>
            )}
          </>
        )}
      </div>
      {sharing && (
        <Share
          downloadOnly={sharing === "download"}
          w={done ? download : { ...w, message: body }}
          path={resultPath}
          local={local}
          close={() => share(false)}
        />
      )}
    </main>
  );
}
