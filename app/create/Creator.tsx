"use client";
import { useState, useEffect, useRef } from "react";
import {
  blank,
  festivals,
  groups,
  heading,
  languages,
  sign,
  validFestival,
  Wish,
  words,
} from "../../lib/festivals";
import { Logo, MenuButton } from "../Nav";
import { track, visit } from "../metrics";
import dynamic from "next/dynamic";
import {
  experiences,
  ids,
  isMagic,
  topics,
  accepts,
  target,
} from "../../lib/magic";
import { textFor, headlines } from "../../lib/messages";
import { localize } from "../../lib/magic";
const Preview = dynamic(() => import("../magic/Preview"), {
  loading: () => <p role="status">Opening preview…</p>,
});
const Share = dynamic(() => import("../Share"));
export default function Creator({ local }: { local: boolean }) {
  const [demo, preview] = useState(false);
  const suggested = useRef(false);
  const [w, set] = useState(blank()),
    [busy, wait] = useState(false),
    [error, err] = useState(""),
    [path, save] = useState(""),
    [sharing, show] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(location.search),
      f = q.get("festival") || "",
      v = blank(validFestival(f) ? f : "christmas"),
      lang = q.get("lang"),
      group = q.get("group");
    const magic = q.get("experience");
    if (isMagic(magic)) {
      v.magic = magic;
      v.festival = experiences[magic].festival;
      v.topic = topics(magic)[0];
      v.general = magic === "cookie" || magic === "stars";
      v.addWheel = magic === "portal";
    }
    v.lang = lang === "ta" || lang === "hi" ? lang : "en";
    v.group = groups.find((g) => g === group) || "General";
    v.message = q.get("wish")?.slice(0, 350) || "";
    suggested.current = !!v.message;
    set(v);
    visit(v.festival);
    track("creator", v.festival, v.lang, "", v.magic);
  }, []);
  function update(key: keyof Wish, value: string | boolean) {
    if (key === "message") suggested.current = false;
    const reset =
      suggested.current && ["lang", "festival", "group"].includes(key);
    const next = { ...w, ...(reset ? { message: "" } : {}), [key]: value };
    if (key === "magic" || key === "festival") {
      if (key === "magic") {
        next.magic = isMagic(value) ? value : undefined;
        if (next.magic) next.festival = experiences[next.magic].festival;
        next.general = next.magic === "cookie" || next.magic === "stars";
      } else {
        if (value === "general") {
          next.festival = "new-year";
          next.general = true;
        } else next.general = false;
        if (next.magic && !accepts(next.magic, next.festival))
          next.magic = next.festival === "christmas" ? "santa" : "portal";
      }
      next.topic = topics(next.magic)[0];
      next.addWheel = next.magic === "portal";
      if (suggested.current && w.festival !== next.festival) next.message = "";
      track("selected", next.festival, next.lang, "", next.magic);
    }
    set(next);
    save("");
    err("");
    if (key === "lang") track("language", w.festival, String(value));
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (path) {
      show(true);
      track("share", w.festival, w.lang, "", w.magic);
      return;
    }
    wait(true);
    err("");
    try {
      const r = await fetch("/api/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(w),
      });
      const data = await r.json();
      if (!r.ok) {
        err(data.error);
        return;
      }
      save(data.path);
      show(true);
      track("created", w.festival, w.lang, "", w.magic);
      if (new URLSearchParams(location.search).get("reply") === "1")
        track("reply", w.festival, w.lang, "", w.magic);
      track("share", w.festival, w.lang, "", w.magic);
      try {
        if (sessionStorage.getItem("received")) {
          track("converted", w.festival);
          sessionStorage.removeItem("received");
        }
      } catch {
        /* Tab storage may be unavailable. */
      }
    } catch {
      err("Could not connect. Check your connection and try again.");
    } finally {
      wait(false);
    }
  }
  return (
    <>
      <header>
        <Logo />
        <MenuButton />
      </header>
      <main className="maker">
        <form onSubmit={submit}>
          <h1 className="creator-title">Create your wish</h1>
          <label>
            Experience
            <select
              disabled={busy}
              value={w.magic || ""}
              onChange={(e) => update("magic", e.target.value)}
            >
              <option value="">Classic greeting</option>
              {ids.map((id) => (
                <option key={id} value={id}>
                  {experiences[id].name}
                </option>
              ))}
            </select>
          </label>
          <div className="fields">
            {(["sender", "recipient"] as const).map((k) => (
              <label key={k}>
                {k === "sender" ? "Your name" : "To (optional)"}
                <input
                  disabled={busy}
                  required={k === "sender"}
                  maxLength={48}
                  value={w[k]}
                  placeholder={k === "sender" ? "Your name" : "Their name"}
                  onChange={(e) => update(k, e.target.value)}
                />
              </label>
            ))}
            {(
              [
                [
                  "festival",
                  "Festival",
                  Object.fromEntries(
                    Object.values(festivals).map((f) => [f.id, f.name]),
                  ),
                ],
                [
                  "group",
                  "Relationship",
                  Object.fromEntries(groups.map((g) => [g, g])),
                ],
                ["lang", "Language", languages],
                [
                  "theme",
                  "Animation",
                  { Classic: "Classic", Stardust: "Stardust" },
                ],
              ] as const
            ).map(([k, label, opts]) =>
              k === "festival" && w.magic === "cookie" ? null : k === "group" &&
                topics(w.magic).length ? (
                <label key="topic">
                  Message category
                  <select
                    disabled={busy}
                    value={w.topic}
                    onChange={(e) => update("topic", e.target.value)}
                  >
                    {topics(w.magic).map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
              ) : k === "group" && w.general ? null : (
                <label key={k}>
                  {label}
                  <select
                    disabled={busy}
                    value={k === "festival" && w.general ? "general" : w[k]}
                    onChange={(e) => update(k, e.target.value)}
                  >
                    {k === "festival" && w.magic === "stars" && (
                      <option value="general">Any occasion</option>
                    )}
                    {Object.entries(opts).map(([v, s]) => (
                      <option value={v} key={v}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
              ),
            )}
          </div>
          <label>
            Personal message (optional)
            <textarea
              disabled={busy}
              maxLength={350}
              rows={3}
              placeholder="Leave blank for the suggested wish"
              value={w.message}
              onChange={(e) => update("message", e.target.value)}
            />
          </label>
          {w.magic && (
            <label className="flex items-center gap-2 py-2">
              <input
                type="checkbox"
                disabled={busy}
                checked={w.chime !== false}
                onChange={(e) => update("chime", e.target.checked)}
              />
              Include a chime if the recipient turns on music
            </label>
          )}
          {w.magic === "portal" && (
            <label className="flex items-center gap-2 py-2">
              <input
                type="checkbox"
                disabled={busy}
                checked={!!w.addWheel}
                onChange={(e) => update("addWheel", e.target.checked)}
              />
              Offer a {target} fortune after the reveal
            </label>
          )}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              disabled={busy}
              checked={w.publicSender}
              onChange={(e) => update("publicSender", e.target.checked)}
            />
            Show my name in social previews
          </label>
          <p className="my-3 text-sm text-blue-100">
            Unlisted for 180 days. Anyone with the link can read it. Avoid
            sensitive details.
          </p>
          {local && (
            <p className="mb-3 text-amber-200">
              Local development · Links stay on this server.
            </p>
          )}
          {error && <p role="alert">{error}</p>}
          <button className="primary w-full" disabled={busy}>
            {busy ? "Creating…" : path ? "Share this wish" : "Create & share"}
          </button>
          {path && (
            <a className="mt-4" href={path}>
              View your wish →
            </a>
          )}
        </form>
        <section>
          <p className="mb-3 text-center uppercase tracking-widest text-sm">
            Live preview
          </p>
          <div
            className="preview"
            lang={w.lang}
            style={{
              backgroundImage:
                "linear-gradient(#01103377,#031134bb),url(/" +
                festivals[w.festival].background +
                "-sm.webp)",
            }}
          >
            {w.magic && (
              <div className="magic-tag">{experiences[w.magic].name}</div>
            )}
            <h2>
              {w.magic === "letter" ||
              w.magic === "wheel" ||
              w.magic === "cookie" ||
              w.general
                ? localize(
                    w.lang,
                    headlines[
                      w.general && w.magic !== "cookie"
                        ? "general"
                        : (w.magic as "letter" | "cookie" | "wheel")
                    ],
                  ) + (w.recipient ? ", " + w.recipient : "")
                : heading(w)}
            </h2>
            <p>{textFor(w, words(w))}</p>
            <b>{sign(w)}</b>
          </div>
          {w.magic && (
            <button
              className="secondary w-full mt-3"
              type="button"
              onClick={() => preview(true)}
            >
              Play preview
            </button>
          )}
        </section>
      </main>
      {demo && <Preview w={w} close={() => preview(false)} />}
      {sharing && (
        <Share path={path} w={w} local={local} close={() => show(false)} />
      )}
    </>
  );
}
