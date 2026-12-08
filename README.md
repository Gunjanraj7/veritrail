# Veritrail

**A UX case study and interactive prototype for regulated lab record approvals.**
Scientists submit records, QA reviewers approve them with an electronic signature, and auditors trace every change. I designed it so that what changed, who changed it and why is clear at a glance.

**[Read the case study →](https://veritrail-ux.vercel.app)** · **[Try the prototype →](https://veritrail-ux.vercel.app/app)**

> Veritrail is fictional. Every person, record and organisation in it is invented, and it isn't affiliated with any company. Frontend only: there's no backend, and demo data lives in your browser.

![The Veritrail case study: the headline "Reviewers re-read the whole record, only what changed" shown as a tracked change, above the record review screen](docs/screenshots/case-study.png)

## The problem

Regulated labs follow data-integrity principles known as ALCOA+: every record must be attributable, legible, contemporaneous, original and accurate. In practice, every change needs a reason, every approval needs an electronic signature, and auditors must be able to reconstruct a record's history. Tools built around those rules tend to be slow and opaque. I focused on four pain points:

| Who       | Question                          | What Veritrail does                                                                                   |
| --------- | --------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Reviewer  | **What changed?**                 | Shows only the changed fields, highlighted, beside the reviewer's request and the scientist's reason. |
| Scientist | **Where's my record, and why?**   | A queue that says what each record needs next and who it's waiting for.                               |
| Reviewer  | **What am I signing?**            | A signature dialog that states its meaning in plain words before it asks for a reason and a password. |
| Auditor   | **What happened to this record?** | A timeline that reads as sentences, with filters, a table view and CSV export.                        |

_How might we make review and approval fast, without weakening traceability?_

## Users

Three **proto-personas**, drawn from experience with software for regulated labs. They're assumptions to test, not research findings:

- **Ananya, Lab Scientist**: submits records and fixes them when they're sent back.
- **Rohit, QA Reviewer**: checks what changed and approves with an e-signature.
- **Meera, Auditor**: reconstructs any record's history from the audit trail.

The prototype has a **View as** switch for each of them, so every flow can be tried in a minute without logging in.

## The design

### Review: only what changed

![Record VT-0142 showing changes since v2: the instrument DIS-02 struck out and DIS-03 inserted, and "bath at 37.0 °C" added to the observations, beside the reviewer's request and the scientist's reason](docs/screenshots/review-diff.png)

Removed text is struck through on red and added text underlined on green: three cues each, so a change reads in greyscale too. Side by side on wide screens, inline on narrow ones, and the reviewer's own choice wins.

### Sign: meaning first

![The Approve and sign dialog: "By signing, you state: I approve this record as reviewed", then a required reason and password](docs/screenshots/signature-dialog.png)

The dialog says what the signature means before asking for a reason and a password, then ties the signature to that exact version. If the record changes afterwards, its fingerprint stops matching:

![An approved record's signature stamp: who signed, when, the meaning, the version signed, the reason, and a fingerprint that matches the record](docs/screenshots/signature-stamp.png)

### Audit: a story, not a log

![The audit trail as a timeline grouped by day, each event a sentence such as "Ananya Kulkarni submitted VT-0142 v3", with the change reason and the diff inline](docs/screenshots/audit-trail.png)

Filters live in the URL, so a filtered view can be bookmarked or shared. A table view and a CSV export (formula-safe, UTF-8) serve power users.

### From wireframe to final

The case study shows each key screen as a greyscale wireframe and as the final design, with a switch between them. The "screenshots" are the app's real components, scaled with CSS, so they can't drift from the product.

| Wireframe                                                                                     | Final design                                                                                                     |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| ![The queue as a greyscale wireframe, with data as grey bars](docs/screenshots/wireframe.png) | ![The same queue in the final design, with status colours and monospaced IDs](docs/screenshots/final-design.png) |

## Key decisions and trade-offs

| Decision                                               | Why                                                                                       | Cost                                                  |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| **The diff layout follows the screen**                 | Reviewers re-read whole records to find what changed.                                     | Two layouts to design, build and test.                |
| **Status is colour, icon and text**                    | Colour alone fails people with colour-vision deficiencies (WCAG 1.4.1).                   | Badges take more room in dense tables.                |
| **The signature says what it means first**             | Cryptic dialogs leave people unsure what they're attesting to.                            | One more thing to read on every approval.             |
| **The audit trail is a timeline, with a table toggle** | A sentence per event reads as a story; the table suits power users.                       | Fewer events fit on screen.                           |
| **A failing result is a warning, not an error**        | Blocking out-of-spec results invites re-testing until they pass: the real integrity risk. | The flag has to appear in three places to be noticed. |

## Accessibility

- Every flow works with the keyboard alone; focus is always visible, dialogs trap focus, and Esc closes them.
- All colour pairs meet WCAG AA (lowest text pair 5.55:1). The case study measures them live from the CSS.
- Status is never shown by colour alone. Changes are `<del>`/`<ins>` with hidden "Removed:"/"Added:" text for screen readers.
- `prefers-reduced-motion` is respected: animations drop their movement or finish instantly.
- A skip link on every page. Tables that scroll sideways become focusable, labelled regions only while they overflow.

## What I'd do next

I haven't tested Veritrail with users. The case study includes a **usability test plan**: five moderated, think-aloud tasks across the three roles, what success looks like for each, what I'd measure, and the hypotheses I'd test. Open questions and v2 ideas sit alongside it.

## How it's built

| Concern               | Choice                                                                            |
| --------------------- | --------------------------------------------------------------------------------- |
| Framework             | Next.js (App Router) + TypeScript (strict), statically rendered                   |
| Styling               | Tailwind CSS with two-tier design tokens (primitives → semantic) as CSS variables |
| Accessible primitives | Radix UI (Dialog, Tabs, Tooltip, Popover, Radio group)                            |
| State                 | Zustand with `persist` to `localStorage`; "Reset demo data" reseeds it            |
| Diff                  | jsdiff, word by word with `Intl.Segmenter` so numbers like 37.0 stay whole        |
| Motion                | Motion, in the prototype only; CSS transitions elsewhere                          |
| Icons                 | Lucide                                                                            |

A few details worth a look:

- **Every state change is a pure function** in [`lib/workflow.ts`](lib/workflow.ts). The seed data is replayed through the same functions, so it can't break the rules the prototype enforces.
- **Versions lock on submit.** Editing after "changes requested" starts a new version, and from v2 a change reason is required.
- **The case-study mockups are real components** coded at a 1280px design width and scaled with container query units ([`app/globals.css`](app/globals.css), `mock-screen`). No images, no JavaScript, no layout shift.
- **The wireframe↔final switch flips one attribute.** A custom Tailwind variant (`wire:`) restyles everything beneath it.
- **The link-preview image is generated in code** at build time ([`app/opengraph-image.tsx`](app/opengraph-image.tsx)).

Lighthouse on the case study page: 100 in all four categories on desktop; 96–100 Performance and 100 in the rest on mobile.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 for the case study and http://localhost:3000/app for the prototype.

| Command                | What it does                                     |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Start the dev server                             |
| `npm run build`        | Production build, including the TypeScript check |
| `npm run lint`         | ESLint; fails on any warning                     |
| `npm run format`       | Format everything with Prettier                  |
| `npm run format:check` | Check formatting without changing files          |

## Credits

Fonts: [Inter](https://rsms.me/inter/) and [IBM Plex Mono](https://github.com/IBM/plex), both under the SIL Open Font License (licences in [`assets/og`](assets/og)).

Designed and built by Gunjan Raj.
