# Deutsch in 14

A 14-day spoken-German course for a **native Spanish speaker starting from zero**, built as a
static web app with no backend and no build step.

## What it does

- **230+ phrases** taught as reusable sentence frames (`Ich möchte ___`), never as word lists
- **Tap-to-hear audio** on every phrase via the browser's German text-to-speech, at normal and slow speed
- **Microphone grading** — speak your answer, the app transcribes German and scores it (Chrome/Edge)
- **Spaced repetition** with expanding Leitner intervals (0/1/2/4/8/16/32 days)
- **14 role-plays** where the app speaks German and you must answer in full sentences
- **Day 7 and Day 14 tests** with keyword-based grading, a per-skill breakdown and a generated fix-list
- **Personalised** — your name, country, city, age and job are substituted into every phrase, drill and role-play
- **22 pronunciation cards** mapping each German sound to the nearest Spanish equivalent

## Design rationale

| Principle | Why |
|---|---|
| High-frequency first | In spoken-German subtitle corpora the top 100 words cover ~61% of everyday speech; conversational words (`du, ja, danke`) are 9–74× rarer in news German. Drill function words and set phrases, not nouns. |
| Chunks, not words | Retrieving one prefabricated chunk costs one slot of working memory; assembling six words costs six. |
| Spaced repetition | The spacing effect (Ebbinghaus, 1885) is among the most replicated findings in cognitive psychology. |
| Repair phrases on Day 5 | What ends beginner conversations is freezing when you miss a word, not bad grammar. Taught early, recycled daily. |
| Grammar deliberately skipped | No case tables, no adjective endings, no der/die/das drilling. Wrong article + right sentence = understood. |

## Running locally

No dependencies, no build:

```bash
python3 -m http.server 8899
# open http://localhost:8899
```

## Architecture

```
index.html          shell
styles.css          all styling (dark, mobile-first)
js/app.js           hash router + event delegation
js/views.js         every screen
js/ui.js            shared components (phrase card, answer box, feedback)
js/store.js         progress + spaced-repetition engine (localStorage)
js/speech.js        Web Speech API wrappers (TTS + STT)
js/match.js         umlaut-blind, typo-tolerant answer grading
js/course.js        course index + profile token substitution
js/days-*.js        the 14 days of content
js/sounds.js        Spanish → German pronunciation map
```

## Progress storage

Progress is kept in `localStorage` in **one browser only** — it is not sent anywhere and does not sync
across devices. Settings → *Download backup* exports a JSON file you can restore on another device.
