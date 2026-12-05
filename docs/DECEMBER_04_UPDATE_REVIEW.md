# December 4 quest and regional update

Publication explicitly approved by the user on 4 December 2026, followed by a request for the original illustration of Deraya being drawn into the Maw. Deployment verification is recorded separately below when complete.

## Delivered changes

- Full **Deraya Thorne** dossier and major **The End of the Maw** chronicle; stable historic route and spelling aliases. The user confirms Deraya was the Maw, gave herself to Death and was defeated. Her later refusal remains recorded testimony. The surviving ash, four motes, Knights components, mourning and departures are recorded without completing the Chains or Voraketh’s restoration. Murr’s fate remains unknown.
- The exact quest attachment showing Deraya reaching from a black swirling Maw is visually verified, encoded as WebP with its original composition, and added to her entry and the chronicle. A small directory preview and image provenance/hash receipt are included. Her entry uses an uncropped scene layout on desktop and mobile.
- Full walking-hut defense of Pristinia: Ruben kills the hag, Bohlale brings down the building, Olsen dies in the hag’s cold, and two wall breaches remain. Camilla and Clive’s dispute is attributed, without a council verdict or invented causality. Pell preserves Olsen; no resurrection is completed.
- Larkhollow’s continuing quest: Maelys’s narrated death and zombification, the interrupted song-taking, captives at Talla’s house, Minerva’s departure before the overnight aftermath, Pin’s observation of the missing stall, Lucido’s failed threat and changed approach, Vaelith’s escape, and an Infernal letter naming Serethis. The Queen and passage remain unidentified beyond the letter.
- Prima, Babel and Gael histories include Uriel’s appeal, Dorothea’s actual move, Kiralyn and Aurélia’s hunt, Clive’s confirmed working, Zera’s attributed history, newcomers, civic care, Scribonia’s stated apotheosis goal, Nymera’s history, proposed mist tests, settlement work, transport limits and Tower conversations. Proposals, claimed origins and unfinished repairs remain bounded.
- Vessalia and Di’trillio are engaged after an explicit proposal, acceptance and ring. Marriage and children remain future possibilities.
- Public Cala War V RP supplies characterization, not permanent campaign deaths or an inferred winner.
- Gedankin remains separate: Kishi and Haldrek, Ossi’s welcome, regional relationships, and the lethal Khars Madar tournament. Sombra’s mercy, Eudora’s execution, Vaerik’s intervention and Kaia’s stabilization are distinguished. Kishi’s origin and voice mechanics remain self-report.

The source recovery also corrects an identity issue: Tyson explicitly says he was Empty, so his scenes extend **Empty’s existing history** and `#tyson` is an alias. Pell, Pin and Pelagia remain the established **Pelegia** identity. Earlier draft totals are superseded by the recovered, validated build: **685 Fenumion articles and 3,317 sections**, 56 existing articles updated and 13 new ones. There are **756 newly added primary-source URLs**, all matched to available source identities (683 native message content versions, 73 parsed handoff text versions). Gedankin has 11 updated records, two new characters and one new arrival event.

## Coverage and limits

The supplied package SHA-256 is `93033dd1203e2231bdc670cee30837b835a8764cf0177eb91ee52f6e08d3de16`. The selected primary groups were indexed across 11,714 rows. Reviewed narrative scopes contain 4,717 rows, including OOC, commands and empty rows screened rather than promoted into prose.

| Scope | Rows | Treatment |
| --- | ---: | --- |
| Main quest | 609 | Larkhollow, walking hut and Maw sequences reviewed |
| Prima | 1,539 | 1,296 nonempty/noncommand text candidates reviewed |
| Gael | 709 | Narrative and context reviewed; bot mechanics distinguished |
| Babel/Ashur | 794 | 510 text candidates reviewed; 284 bot/command/empty rows excluded |
| Gedankin regional | 243 | 174 IC, 40 Avrae, 29 OOC rows distinguished |
| Other quest/public RP | 431 | Reviewed; Fenumion and Gedankin separated |
| Cala War V public RP | 390 | Reviewed as training-contest characterization |
| Voraketh regional packet | 2 | Punctuation placeholders; no lore promoted |
| Private Cala team material | 6,557 | Indexed, excluded from public updates |
| Older Cala public RP | 440 | Indexed, not close-read in this pass |

The full handoff contains 34,372 rows across broader categories. This is not exhaustive historical review. OOC, private business/governance and player-made context are not automatically public canon. Only the specifically requested Deraya image is newly visually inspected; other unseen attachments and linked designs are not reconstructed. Private archived-thread discovery has permission gaps; old edits/deletions are not exhaustive. Source archives remain outside Git and unchanged.

[Source receipts](../content/reference/source-update-2026-12-04.json) distinguish native content hashes from parsed handoff text hashes. [Image receipt](../content/reference/deraya-image-2026-12-04.json) identifies the attachment, source message, original and output hashes. [Deraya’s readable dossier](DERAYA_THORNE_DOSSIER.md) accompanies the live entry.

## Verification

Canonical build; content identity/status/reference/route/protected-boundary/consequence audit; calendar tests; calendar display/idempotency; opening-intro checks; Gedankin syntax and whitespace pass. The sparse local audit defers only existing public-film on-disk dependencies to the complete unmodified hosted CI suite. Gedankin IDs and internal links are checked separately.

Browser checks verify the requested image loads from its local asset, the Deraya route, story chapters and selected new routes. Responsive spot checks cover 390-pixel mobile and desktop layouts. Some inherited artwork is absent only from the sparse local preview. Public-image preview coverage and full hosted browser/media checks run in deployment CI. No raw archive, private tactics, protected article payload, bot or authentication change is included. The display changes preserve Deraya’s complete scene illustration and keep expanded biography chapter labels readable on narrow phones.

The first complete CI run passed canonical/media/build/syntax gates, then exposed stale fixed totals in the browser harness (nine consequence chains instead of the new ten; four campaign chapters before Voraketh’s resolution). Those expectations now use the canonical lists and additionally verify each campaign section anchor. No reader behavior or validation gate was removed.

The timeline regression then found four new events hidden by missing participant metadata. Named participants are now supplied from their cited scenes, and the canonical audit rejects public events missing required display fields. The requested image’s intrinsic dimensions are registered for stable rendering.

The quote collection and its deferred-search catalog are synchronized at 55 entries, retaining the original 53-quote review and adding a separate exact-wording/source/context review for Deraya’s two lines. The synchronized collection is an additional connected-surface update beyond the narrative-article totals above. The complete biography regression also exposed chapter-label overflow at 320 pixels; narrow phones now use one column and labels may wrap safely. Spot checks pass at 320, 360 and 390 pixels; all original touch targets remain.

## Publication verified · 5 December 2026

Release `d31c38fd9b42508aad95b454ad35cb46c7ae7993` deployed successfully in [Pages run 47535718447](https://github.com/noahbakker34/Fenumion-Codex/actions/runs/47535718447). All canonical, media-integrity, build, syntax and hosted browser gates passed, including reading/search, timeline, 51 event stories/41 major milestones, calendar, 55 quotations, responsive biographies, regional navigation, playback and protected-content boundaries.

Fourteen live files match the tested build byte-for-byte: index, both changed stylesheets, catalog, Gedankin data, the full requested image and its browsing preview, and seven selected lazy records. The live Deraya dossier and seven-chapter Maw story show the original source image; the live 320-pixel chapter controls fit without horizontal overflow, and Gedankin’s Kishi record loads separately. This is responsive browser verification, not a physical-phone or native Safari certification. Exact release/hash receipts: [RELEASE_2026_12_05.json](RELEASE_2026_12_05.json). Documentation-only receipt changes do not alter the verified deployable bytes.
