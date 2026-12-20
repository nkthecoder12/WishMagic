"use client";
import { useState } from "react";
type Results = {
  counts: Record<string, number>;
  reports: { id: string; festival: string; reports: number }[];
};
export default function Dashboard() {
  const [token, set] = useState(""),
    [result, load] = useState<Results>(),
    [error, err] = useState("");
  async function request(remove = "", dismiss = "") {
    if (remove && !confirm("Permanently remove this wish?")) return;
    try {
      const r = await fetch("/api/admin", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ remove, dismiss }),
      });
      if (!r.ok) throw Error();
      load(await r.json());
      err("");
    } catch {
      load(undefined);
      err("Access denied or service unavailable.");
    }
  }
  const counts = Object.entries(result?.counts || {});
  const total = (name: string, pos = 0) =>
    counts.reduce(
      (a, [key, n]) => a + (key.split("|")[pos] === name ? n : 0),
      0,
    );
  const grouped = (value: string, i: number) =>
    counts.reduce((a, [key, n]) => {
      const fields = key.split("|");
      return fields[0] === ["start", "created", "page_view"][i] &&
        fields[i + 1] === value
        ? a + n
        : a;
    }, 0);
  const rate = (a: string, b: string, percent = true) =>
    total(b)
      ? ((total(a) / total(b)) * (percent ? 100 : 1)).toFixed(2) +
        (percent ? "%" : "")
      : "—";
  return (
    <main className="paper">
      <h1>Administration</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          request();
        }}
      >
        <label>
          Administrator key
          <input
            type="password"
            required
            value={token}
            onChange={(e) => {
              load(undefined);
              set(e.target.value);
            }}
          />
        </label>
        <button className="secondary">Authenticate & refresh</button>
      </form>
      {error}
      {result && (
        <>
          <button
            onClick={() => {
              set("");
              load(undefined);
            }}
          >
            Sign out
          </button>
          <h2>Consenting traffic</h2>
          <p>
            Last 90 days in production. Local counters include all local
            sessions.
          </p>
          {Object.entries({
            "Creation per creator visit": rate("created", "creator"),
            "Completions per start": rate("complete", "start"),
            "Share clicks per start": rate("share", "start"),
            "Recipient to creator": rate("converted", "recipient_open"),
            "Views per greeting": rate("recipient_open", "created", false),
            "Estimated viral coefficient": rate("converted", "created", false),
          }).map(([k, v]) => (
            <p key={k}>
              {k} · {v}
            </p>
          ))}
          {[
            "Festival starts",
            "Languages at creation",
            "Acquisition by page view",
          ].map((name, i) => (
            <section key={name}>
              <h2>{name}</h2>
              {[...new Set(counts.map(([k]) => k.split("|")[i + 1]))]
                .filter((k) => k && grouped(k, i) > 0)
                .sort((a, b) => grouped(b, i) - grouped(a, i))
                .map((k) => (
                  <div key={k}>
                    {k} · {grouped(k, i)}
                  </div>
                ))}
            </section>
          ))}
          <h2>Experience starts</h2>
          {[
            ...new Set(
              counts
                .filter(([k]) => k.startsWith("start|"))
                .map(([k]) => k.split("|")[4])
                .filter(Boolean),
            ),
          ].map((id) => (
            <p key={id}>
              {id} ·{" "}
              {counts
                .filter(([k]) => k.startsWith("start|") && k.endsWith("|" + id))
                .reduce((a, [, n]) => a + n, 0)}
            </p>
          ))}
          <details>
            <summary>All event counts</summary>
            {counts.map(([k, n]) => (
              <div key={k}>
                {k} {n}
              </div>
            ))}
          </details>
          <h2>Moderation</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              request(String(new FormData(e.currentTarget).get("id")));
            }}
          >
            <input
              name="id"
              aria-label="Greeting ID"
              pattern="[a-f0-9]{32}"
              placeholder="Greeting ID"
              required
            />
            <button>Remove by ID</button>
          </form>
          {result.reports.map((r) => (
            <div key={r.id}>
              <a
                href={"/wish/" + r.festival + "/" + r.id}
                target="_blank"
                rel="noreferrer"
              >
                {r.id} ({r.reports})
              </a>
              <button onClick={() => request("", r.id)}>
                Dismiss reviewed reports
              </button>
              <button onClick={() => request(r.id)}>Remove</button>
            </div>
          ))}
        </>
      )}
    </main>
  );
}
