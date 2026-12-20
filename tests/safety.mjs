import { test } from "node:test";
import assert from "node:assert/strict";
import { acceptable, clientAddress } from "../lib/safety.ts";
for (const [label, values, expected] of [
  [
    "ordinary multilingual wishes",
    [
      "Let’s celebrate at 6.30!",
      "இனிய கிறிஸ்துமஸ்!",
      "कल मिलेंगे।",
      "O’Connor",
      "J. Smith",
      "Have a great 2027!",
    ],
    true,
  ],
  [
    "links, controls and markup",
    [
      "example.com",
      "www.example.test",
      "<b>hello</b>",
      "https://example.org",
      "hello\u202E",
      "javascript:alert",
      "claim your prize",
    ],
    false,
  ],
  [
    "threats and explicit requests",
    [
      "I will hurt you",
      "send nudes",
      "जान से मार",
      "नंगी तस्वीर",
      "கொலை செய்வேன்",
      "நிர்வாணப் படம்",
      "white power",
      "ओटीपी भेज",
      "கடவுச்சொல்லை அனுப்பு",
    ],
    false,
  ],
])
  test(label, () => {
    for (const value of values)
      assert.equal(acceptable(value), expected, value);
  });
test("proxy selection and malformed IP fallback", () => {
  const h = new Headers({
    "X-Real-IP": "192.0.2.1",
    "X-Nf-Client-Connection-Ip": "2001:db8::1",
  });
  assert.equal(clientAddress(h, "netlify"), "2001:db8::1");
  assert.equal(clientAddress(h, "vercel"), "unknown");
  h.set("X-Nf-Client-Connection-Ip", "invalid");
  assert.equal(clientAddress(h, "netlify"), "unknown");
});
import { adConfigured, validPublisher, publicInbox } from "../lib/publisher.ts";
test("missing or invalid publisher configuration stays inactive", () => {
  assert.equal(adConfigured(), false);
  assert.equal(adConfigured(undefined, undefined, "yes"), false);
  assert.equal(validPublisher("invalid"), false);
  assert.equal(
    adConfigured(
      process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
      process.env.NEXT_PUBLIC_ADSENSE_SLOT,
      "no",
    ),
    false,
  );
});
test("unconfigured and malformed mail links stay hidden", () => {
  assert.equal(publicInbox(), null);
  assert.equal(publicInbox("mailto:invalid"), null);
  assert.equal(publicInbox("bad\nheader"), null);
});
import { adPermission } from "../lib/consent.ts";
test("Google CMP fails closed on missing, refused, stale or restricted choices", () => {
  const accepted = {
    gdprApplies: true,
    eventStatus: "useractioncomplete",
    cmpStatus: "loaded",
    tcString: "synthetic",
    vendor: { consents: { 755: true }, legitimateInterests: { 755: true } },
    purpose: {
      consents: { 1: true, 3: true, 4: true },
      legitimateInterests: { 2: true, 7: true, 9: true, 10: true },
    },
  };
  assert.equal(adPermission(accepted, true), true);
  assert.equal(adPermission(undefined, false), false);
  assert.equal(adPermission(accepted, false), false);
  for (const change of [
    { cmpStatus: "error" },
    { gdprApplies: false },
    { eventStatus: "cmpuishown" },
    { tcString: "" },
    { vendor: {} },
    { purpose: {} },
    { publisher: { restrictions: { 1: { 755: 0 } } } },
  ])
    assert.equal(adPermission({ ...accepted, ...change }, true), false);
});
import {
  ids,
  experiences,
  settingsFit,
  validResult,
  wheelAngle,
  closing,
  choose,
} from "../lib/magic.ts";
test("seven unique canonical routes, legacy compatibility, restricted combinations", () => {
  assert.equal(new Set(ids.map((id) => experiences[id].path)).size, 7);
  assert(settingsFit({ festival: "christmas" }));
  assert(!settingsFit({ festival: "new-year", magic: "santa" }));
  assert(settingsFit({ festival: "christmas", magic: "stars" }));
  assert(
    !settingsFit({ festival: "new-year", magic: "letter", topic: "malformed" }),
  );
});
test("every slice aligns with the pointer and repeat spins change the note", () => {
  for (let i = 0; i < 24; i++) {
    assert.equal(closing(wheelAngle(i % 8)), i % 8);
    assert.equal(validResult("wheel", String(i)), i);
    assert.notEqual(
      choose("wheel", undefined, i, () => i / 24),
      i,
    );
  }
  assert.equal(validResult("cookie", "12"), undefined);
  assert.equal(validResult("stars", "3"), undefined);
  assert.equal(validResult("wheel", "-1"), undefined);
  assert.equal(
    choose("cookie", "Friendship", undefined, () => 0.35),
    4,
  );
});
