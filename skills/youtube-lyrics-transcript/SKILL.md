---
name: youtube-lyrics-transcript
description: Extract and align Japanese lyrics with YouTube Show transcript timestamps for the playlist caption data workflow. Use when a playlist video needs verified time-aligned Japanese and English lines; do not use to infer missing text from an iframe or fabricate unavailable captions.
---

# YouTube lyrics and transcript extraction

Use this workflow to turn one YouTube song into reviewed bilingual caption data for the playlist player.

## Source and scope

- Work from the YouTube watch page in Chrome. The required sources are the expanded description's **Lyrics** section and the page's **Show transcript** panel.
- This is a batch/pre-processing workflow. Do not try to read captions from the embedded iframe at runtime.
- If Chrome, the transcript panel, login, consent, or anti-bot checks prevent access, record the video as blocked and report it; never invent lyrics or timestamps.

## Extraction

1. Open `https://www.youtube.com/watch?v=<videoId>` and expand the description with **more**.
2. Copy the Japanese Lyrics in display order. Remove UI-only repeat markers (for example `×2`) only when the repeated text is represented as separate lyric lines; preserve meaningful punctuation and section order.
3. Click **Show transcript** and capture every transcript segment with its displayed start time and English text. Scroll the panel until the end; do not assume the first viewport is complete.
4. Normalize timestamps to seconds and make them strictly non-decreasing. Keep the original displayed time in notes when a conversion is ambiguous.
5. Align Japanese lines to transcript segments using phrase order, repetitions, and timing. Do not blindly pair by array index when counts differ. Mark uncertain alignments for review.

## Data contract

Store reviewed lines in the playlist's caption data as objects with:

```js
{ start: 11, end: 18, ja: '日本語', en: 'English meaning' }
```

Use the next segment's start as the preceding line's end; use the video duration for the final end when available. Keep the video ID as the top-level key or the existing project structure requires. Do not replace existing verified captions without checking the diff.

## Quality checks

- Every line has non-empty `ja` and `en` text, numeric `start`/`end`, and `start < end`.
- Lines are ordered by time and cover the transcript through its final segment.
- Repeated chorus lines remain repeated when they occur at different times.
- Japanese Lyrics and English transcript are both visibly sourced from the same video; if either source is unavailable, leave the item pending in the backlog.
- Before committing, run the project's relevant tests and inspect the generated diff. Report any manual alignments or unresolved lines.

## Batch order

Finish all pending videos in the current playlist before adding the later expansion list. The project backlog in `docs/playlist-todo.md` is the source of truth for this order.
