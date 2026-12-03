# Opening chronicle

Full-viewport cinematic overlay on a fresh homepage entry. The five-minute white/gold/black crawl starts automatically; no playback buttons or timeline are exposed. Reduced-motion visitors and direct record bookmarks bypass the automatic opening. An entry in navigation replays it on demand. Skip/Escape and automatic completion unload the frame and stop both audio elements. The saved “Don’t show again” preference is browser-local, with a separate session marker preventing repeat interruptions in the same tab.

Prima Strings starts at 0:00. The last five seconds crossfade into Carry the Flame using equal-power gains. Carry the Flame fades over the final four seconds of the crawl. Browser sound restrictions expose a small Enable sound button without stopping the film. Parent soundtrack audio is suspended during the opening.

Audio assets are outside assets/music because the current Pages package deliberately excludes that existing soundtrack directory. Original uploaded recordings are preserved byte-for-byte:

```json
[
  {
    "title": "Prima Strings (2).mp3",
    "asset": "site/assets/opening/prima-strings.mp3",
    "sha256": "213965e1d1d31907d3a5fb03b5694cff165c340cd181fdf9c9446b74129b401e",
    "bytes": 4799580
  },
  {
    "title": "Carry the Flame.mp3",
    "asset": "site/assets/opening/carry-the-flame.mp3",
    "sha256": "be4555bd6d2eecc00ad1d72fdd143475495942223ae17326cc0180bdde47b19b",
    "bytes": 6814023
  }
]
```

Validation: JavaScript syntax, public record build, browser checks of automatic entry, audio metadata/playback, skip, persisted preference and replay; controlled-clock checks of the transition gains, final fade, automatic dismissal and stopping both tracks. Full existing-media integrity checks run in CI; the local sparse checkout omits those unrelated assets.
