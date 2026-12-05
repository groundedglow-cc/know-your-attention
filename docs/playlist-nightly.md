# Playlist nightly job

`launchd/com.know-your-attention.playlist-nightly.plist` schedules the local
pipeline every day at 01:00 (the Mac's local timezone, currently Asia/Tokyo).

The runner deliberately refuses to invent lyrics. A Chrome-based extractor must
write validated files to `data/playlist-captions/<youtube-video-id>.json` with
rows shaped like `{ "start": 12, "end": 20, "ja": "…", "en": "…" }` and can
be supplied through `PLAYLIST_TRANSCRIPT_COMMAND`. The command receives
`PLAYLIST_VIDEO_IDS` and `PLAYLIST_CAPTIONS_DIR` in its environment.

The order is strict: finish the original 15 songs first; only then validate and
add the 15 expansion songs. The job commits and pushes only after every required
artifact passes validation. If Chrome/YouTube is unavailable, it writes a
reason to `output/playlist-nightly.log` and leaves the working tree unchanged.

Install or reload the job:

```sh
mkdir -p "$HOME/Library/LaunchAgents"
cp launchd/com.know-your-attention.playlist-nightly.plist "$HOME/Library/LaunchAgents/"
launchctl bootout "gui/$(id -u)/com.know-your-attention.playlist-nightly" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$HOME/Library/LaunchAgents/com.know-your-attention.playlist-nightly.plist"
```
