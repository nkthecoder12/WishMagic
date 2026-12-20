"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Gift,
  PartyPopper,
  WandSparkles,
  Play,
} from "lucide-react";
import { experiences, ids, Magic, pathFor } from "../../lib/magic";
import { Logo, MenuButton } from "../Nav";
import { visit, track } from "../metrics";
import Wheel from "./Wheel";
const collections = ["Home", "Christmas", "New Year", "Quick Magic"];
export default function Discover() {
  const [section, select] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const [edges, edge] = useState([true, false]);
  const shown = ids.filter(
    (k) =>
      !section ||
      (section === 3
        ? experiences[k].collection === "Quick Magic"
        : experiences[k].festival ===
            (section === 1 ? "christmas" : "new-year") && k !== "cookie"),
  );
  function measure() {
    const el = rail.current!;
    edge([
      el.scrollLeft <= 2,
      el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    ]);
  }
  useEffect(() => {
    visit();
    const sync = () => {
      const index = [
        "",
        "#christmas-magic",
        "#new-year-magic",
        "#quick-magic",
      ].indexOf(location.hash);
      if (index >= 0) select(index);
    };
    sync();
    addEventListener("hashchange", sync);
    addEventListener("resize", measure);
    return () => {
      removeEventListener("hashchange", sync);
      removeEventListener("resize", measure);
    };
  }, []);
  useEffect(() => {
    rail.current!.scrollLeft = 0;
    measure();
  }, [section]);
  function move(n: number) {
    const el = rail.current!;
    el.scrollBy({
      left: n * (el.children[0].getBoundingClientRect().width + 20),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function pick(k: Magic) {
    track("selected", experiences[k].festival, "", "", k);
  }
  return (
    <>
      <header className="homebar">
        <Logo />
        <nav aria-label="Collections">
          {collections.map((label, i) => (
            <button
              key={label}
              aria-pressed={section === i}
              onClick={() => {
                select(i);
                if (i) document.getElementById("discover")?.scrollIntoView();
                else window.scrollTo(0, 0);
              }}
            >
              {label}
            </button>
          ))}
          <a href="/templates">Wish library</a>
        </nav>
        <div className="tools">
          <a className="make" href="/create">
            <WandSparkles />
            Create a surprise
          </a>
          <MenuButton />
        </div>
      </header>
      <main>
        <section className="showcase">
          <picture>
            <source
              media="(max-width: 700px)"
              srcSet="/magic/hero-mobile.webp"
            />
            <source media="(max-width: 1250px)" srcSet="/magic/hero-mid.webp" />
            <img
              fetchPriority="high"
              width="1900"
              height="731"
              src="/magic/hero.webp"
              alt="A red present opens in a shower of golden stars above a snowy village"
            />
          </picture>
          <div className="shimmer" aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 12 + ((i * 39) % 81) + "%",
                  top: 8 + ((i * 17) % 78) + "%",
                  animationDelay: -i * 0.3 + "s",
                }}
              />
            ))}
          </div>
          <div className="invitation">
            <h1>
              Don’t just send a wish. <em>Send an experience.</em>
            </h1>
            <p>
              Create unforgettable festival surprises for the people who matter.
            </p>
            <div className="hero-buttons">
              <a href={pathFor("santa")} onClick={() => pick("santa")}>
                <Gift />
                Create Christmas Magic
              </a>
              <a href={pathFor("portal")} onClick={() => pick("portal")}>
                <PartyPopper />
                Create New Year Magic
              </a>
            </div>
          </div>
        </section>
        <section className="discovery" id="discover">
          <div className="rail-title">
            <h2>
              {section === 0
                ? "Featured experiences"
                : collections[section] + (section === 3 ? "" : " Magic")}
            </h2>
            <div className="tools">
              <button
                className="round"
                aria-label="Previous experiences"
                disabled={edges[0]}
                onClick={() => move(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                className="round"
                aria-label="Next experiences"
                disabled={edges[1]}
                onClick={() => move(1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
          <div className="mobile-tabs">
            {collections.map((label, i) => (
              <button
                key={label}
                onClick={() => select(i)}
                aria-pressed={i === section}
              >
                {i ? label : "All"}
              </button>
            ))}
          </div>
          <div className="rail" ref={rail} onScroll={measure}>
            {shown.map((k) => {
              const v = experiences[k];
              return (
                <a
                  key={k}
                  href={v.path}
                  onClick={() => pick(k)}
                  className={"discover-card card-" + k}
                >
                  <div className="poster">
                    {k === "wheel" ? (
                      <Wheel small />
                    ) : k === "stars" ? (
                      <span className="north">✦</span>
                    ) : (
                      <img
                        loading="lazy"
                        src={"/magic/" + k + "-thumb.webp"}
                        width="680"
                        height="452"
                        alt=""
                      />
                    )}
                    <span className="playmark">
                      <Play size={14} fill="currentColor" />
                    </span>
                  </div>
                  <div className="card-copy">
                    <h3>{v.name}</h3>
                    <p>{v.caption}</p>
                  </div>
                </a>
              );
            })}
          </div>
          {section !== 0 && (
            <button className="all-scenes" onClick={() => select(0)}>
              Show all experiences
            </button>
          )}
        </section>
        <section className="explainer">
          <h2>How it works</h2>
          <ol>
            <li>
              <b>Choose a surprise</b>Try a scene first. A sleigh ride, a letter
              or a spin can set the mood.
            </li>
            <li>
              <b>Add a personal note</b>Enter a name and preview your own words
              or one of our wishes.
            </li>
            <li>
              <b>Share an unlisted link</b>Choose where to share it. Anyone with
              the link can open the surprise.
            </li>
          </ol>
          <a href="/create" className="make">
            <WandSparkles />
            Create your own magic
          </a>
        </section>
        <section className="paper faq">
          <h2>Festival collections</h2>
          <div className="reading-links">
            <a href="/greeting-guide">Write a greeting from a memory</a>
            <a href="/christmas-wishes-for-work">
              Christmas notes for clients and colleagues
            </a>
            <a href="/new-year-wishes-in-tamil" lang="ta">
              தமிழில் புத்தாண்டு வாழ்த்துகள்
            </a>
            <a href="/new-year-wishes-in-hindi" lang="hi">
              हिन्दी में नए साल की शुभकामनाएँ
            </a>
          </div>
          <a href="/christmas-wishes">
            Christmas wishes for family and friends
          </a>
          <a href="/new-year-wishes">New Year greetings and inspiration</a>
          <a href="/festivals">Browse the festival calendar</a>
          <h2>Frequently asked questions</h2>
          <details>
            <summary>Do we both need accounts?</summary>
            <p>
              No. Open the surprise in a browser, with or without sound. There’s
              no sign-up or app to install.
            </p>
          </details>
          <details>
            <summary>Can I play without sharing anything?</summary>
            <p>
              Yes. Try a fortune cookie, the wheel or any scene here. Creating a
              personal link is optional.
            </p>
          </details>
          <details>
            <summary>Who can see the message?</summary>
            <p>
              Personal greetings are unlisted and expire after 180 days. Anyone
              who gets the link can read them. Keep sensitive details out of
              your note.
            </p>
          </details>
          <details>
            <summary>Can I send a greeting in Tamil or Hindi?</summary>
            <p>
              Choose a language in the editor to change the suggestion. Your own
              words stay exactly as you wrote them.
            </p>
          </details>
          <a href="/faq">Sharing, saving and troubleshooting help →</a>
        </section>
      </main>
    </>
  );
}
