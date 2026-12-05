/*
 * Every word on the case study page lives here, so editing the story never
 * means touching layout code.
 *
 * Honesty rules (see CLAUDE.md): personas are proto-personas, nothing here
 * is presented as research, and "results" are a test plan, not outcomes.
 */

import type { PersonId, Role } from "./types";

export const caseStudySections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "users", label: "Users" },
  { id: "process", label: "Process" },
  { id: "design", label: "Design" },
  { id: "prototype", label: "Prototype" },
  { id: "decisions", label: "Decisions" },
  { id: "next", label: "Next steps" },
] as const;

export type SectionId = (typeof caseStudySections)[number]["id"];

export const hero = {
  lede: "Veritrail is a fictional tool for regulated labs. Scientists submit records, QA reviewers approve them with an electronic signature, and auditors trace every change. I designed it so that what changed, who changed it and why is clear at a glance.",
  disclaimer:
    "Fictional project, not affiliated with any company. Every person and record in it is invented.",
};

export const overview = {
  intro: [
    "Labs that make or test medicines keep records that have to stand up to an audit years later. Veritrail is my take on the tool that takes a record from a scientist’s bench to an approved, signed result.",
    "I designed it end to end, from proto-personas and user flows to a design system, and built it as a working prototype you can try in your browser. The domain detail comes from my experience working on software for regulated labs.",
  ],
  facts: [
    { term: "Role", detail: "Solo designer and front-end developer" },
    { term: "Timeline", detail: "Self-initiated, December 2026" },
    {
      term: "Tools",
      detail:
        "Designed and built in code: Next.js, TypeScript, Tailwind CSS, Radix UI, Zustand",
    },
    {
      term: "Deliverables",
      detail:
        "Proto-personas, user flows, wireframes, a design system and an interactive prototype",
    },
  ],
};

export const problem = {
  intro:
    "Regulated labs follow data-integrity principles known as ALCOA+: every record must be attributable, legible, contemporaneous, original and accurate. In practice, every change needs a reason, every approval needs an electronic signature, and auditors must be able to reconstruct a record’s history. Tools built around those rules tend to be slow and opaque, so I focused on four pain points.",
  painPoints: [
    {
      id: "what-changed",
      role: "reviewer",
      question: "What changed?",
      detail:
        "Reviewers re-read whole records, because edits between versions aren’t highlighted.",
      answer:
        "Changes since the last version: only the changed fields, highlighted, beside the reviewer’s request and the scientist’s reason.",
    },
    {
      id: "where-is-it",
      role: "scientist",
      question: "Where’s my record, and why?",
      detail:
        "Submitters can’t see where a record is stuck, or why it came back.",
      answer:
        "A queue that says what each record needs next and who it’s waiting for, with the reviewer’s comment on the record itself.",
    },
    {
      id: "what-am-i-signing",
      role: "reviewer",
      question: "What am I signing?",
      detail:
        "Signature dialogs are cryptic, so people sign without knowing what they’re attesting to.",
      answer:
        "A signature dialog that states its meaning in plain words before it asks for a reason and a password.",
    },
    {
      id: "what-happened",
      role: "auditor",
      question: "What happened to this record?",
      detail:
        "Audit trails are raw log tables: hard to filter, and impossible to read as a story.",
      answer:
        "A timeline that reads as sentences, with filters, a table view and CSV export.",
    },
  ],
  howMightWe:
    "How might we make review and approval fast, without weakening traceability?",
} as const satisfies {
  intro: string;
  painPoints: readonly {
    id: string;
    role: Role;
    question: string;
    detail: string;
    answer: string;
  }[];
  howMightWe: string;
};

export type PainPointId = (typeof problem.painPoints)[number]["id"];

export const users = {
  intro:
    "Three proto-personas, one per role. They’re assumptions drawn from domain experience, not research findings: the test plan at the end is how I’d check them.",
  personas: [
    {
      personId: "ananya",
      role: "scientist",
      age: 29,
      does: "Runs tests and records the results.",
      goal: "Submit records correctly the first time, and always know where they are.",
      frustration: "Records bounce back with vague comments.",
    },
    {
      personId: "rohit",
      role: "reviewer",
      age: 41,
      does: "Checks submitted records and approves them with an electronic signature.",
      goal: "Review quickly, and approve with confidence.",
      frustration: "Has to hunt for what changed between versions.",
    },
    {
      personId: "meera",
      role: "auditor",
      age: 50,
      does: "Reconstructs what happened to any record. Can read everything, change nothing.",
      goal: "Reconstruct the full history of any record.",
      frustration: "Audit logs are unreadable walls of rows.",
    },
  ],
} as const satisfies {
  intro: string;
  personas: readonly {
    personId: PersonId;
    role: Role;
    age: number;
    does: string;
    goal: string;
    frustration: string;
  }[];
};

export type FlowStep = { title: string; detail?: string };

export type Flow = {
  id: string;
  title: string;
  personId: PersonId;
  steps: readonly FlowStep[];
  /** Where the flow forks after its last step. */
  branches?: readonly { label: string; steps: readonly FlowStep[] }[];
};

export const userFlows: { intro: string; flows: readonly Flow[] } = {
  intro:
    "One flow per role. The prototype supports all three end to end, so each step below is something you can do in it.",
  flows: [
    {
      id: "submit",
      title: "Submit a record",
      personId: "ananya",
      steps: [
        { title: "Open a draft", detail: "From My queue" },
        {
          title: "Fill in the record",
          detail: "Problems show as you leave each field",
        },
        {
          title: "Submit for review",
          detail: "From v2 on, with a reason for the change",
        },
        {
          title: "See it awaiting review",
          detail: "Back in the queue, highlighted",
        },
      ],
    },
    {
      id: "review",
      title: "Review and sign",
      personId: "rohit",
      steps: [
        { title: "Open the record", detail: "From Needs my action" },
        {
          title: "See what changed",
          detail: "Beside the request and the reason",
        },
        { title: "Decide", detail: "Send it back, or approve it" },
      ],
      branches: [
        {
          label: "If something’s wrong",
          steps: [
            { title: "Request changes", detail: "A comment is required" },
            {
              title: "Back to the scientist",
              detail: "Who resubmits as a new version",
            },
          ],
        },
        {
          label: "If it’s right",
          steps: [
            {
              title: "Approve and sign",
              detail: "Meaning, then reason and password",
            },
            { title: "Approved", detail: "With a signature stamp" },
          ],
        },
      ],
    },
    {
      id: "audit",
      title: "Trace a record",
      personId: "meera",
      steps: [
        { title: "Open the audit trail" },
        { title: "Filter", detail: "By record, person, action or date" },
        { title: "Read the timeline", detail: "Or switch to the table" },
        { title: "Export CSV", detail: "Of exactly what’s filtered" },
      ],
    },
  ],
};

export const design = {
  intro:
    "I wireframed the three key screens in greyscale first, to settle structure and priorities before colour and detail. Switch between the views to see what the final design added.",
  screens: {
    queue: {
      label: "My queue",
      wireframeNote:
        "What a reviewer needs before opening anything: who owns each record, its result, its status and the next step.",
      finalNote:
        "Status colours, each with its own icon and label, and monospaced IDs and results, so digits line up.",
    },
    review: {
      label: "Record review",
      wireframeNote:
        "Changed fields first, the reviewer’s request beside the scientist’s reason, and the two decisions at the top right.",
      finalNote:
        "The change highlight (removed text struck through on red, added text underlined on green) and a filled button for approving.",
    },
    audit: {
      label: "Audit trail",
      wireframeNote:
        "Each event as a sentence (who did what, to which record), grouped by day, with filters above.",
      finalNote:
        "An icon and colour for each kind of action, monospaced times and event IDs, and the same change highlight as the review screen.",
    },
  },
  systemIntro:
    "A small, token-based system. Colours come in two tiers, raw primitives and the semantic tokens components use, so each colour changes in one place. One type scale, an 8-point spacing grid, and components built on Radix primitives for keyboard and screen-reader support.",
};

export const prototype = {
  intro:
    "No sign-in: switch roles from the bar at the top. Your changes are saved in your browser, and Reset demo data starts over.",
  tasks: [
    "As Reviewer, open VT-0142, read what changed, then approve and sign it.",
    "Switch to Scientist, open the draft VT-0143, complete it and submit it.",
    "Switch to Auditor, open the audit trail and filter it to VT-0142.",
  ],
  note: "Built for laptop and desktop screens.",
};

export const decisions = {
  intro: "The calls that shaped the design, and what each one costs.",
  items: [
    {
      title: "The diff layout follows the screen",
      problem: "Reviewers re-read whole records to find what changed.",
      decision:
        "Show only the changed fields, with removed text struck through and added text underlined. Side by side on wide screens, inline on narrow ones, and the reviewer’s own choice wins.",
      tradeOff:
        "Two layouts to design, build and test. Unchanged fields are a click away instead of on screen.",
    },
    {
      title: "Status is colour, icon and text",
      problem:
        "Colour alone fails people with colour-vision deficiencies, and disappears in greyscale.",
      decision:
        "Every status pairs a colour with its own icon shape and a label: a dashed circle for Draft, a clock for Awaiting review, an alert for Changes requested, a check for Approved.",
      tradeOff: "Badges take more room in dense tables.",
    },
    {
      title: "The signature says what it means first",
      problem:
        "Cryptic signature dialogs leave people unsure what they’re attesting to.",
      decision:
        "The dialog states the meaning in plain words, “I approve this record as reviewed”, then asks for a reason and the password. The signature is tied to that exact version.",
      tradeOff:
        "One more thing to read on every approval, which frequent approvers may learn to skim.",
    },
    {
      title: "The audit trail is a timeline, with a table toggle",
      problem: "Raw log tables are hard to read as a story.",
      decision:
        "Default to a timeline grouped by day, where each event is a sentence, such as “Rohit Menon approved VT-0142 v3”. A table view and CSV export serve power users.",
      tradeOff: "The timeline fits fewer events on screen than a table.",
    },
    {
      title: "A failing result is a warning, not an error",
      problem:
        "If the form blocked out-of-spec results, people might re-test until they pass, or leave results out. That’s the real data-integrity risk.",
      decision:
        "Out-of-spec results can be submitted. They’re flagged in the form, in the queue and in the signature dialog.",
      tradeOff:
        "Reviewers have to notice the flag, so it appears in three places.",
    },
  ],
};

export const nextSteps = {
  testPlan: {
    intro:
      "I haven’t tested Veritrail with users yet. This is the plan: five moderated, think-aloud sessions with people who submit, review or audit lab records, using the prototype’s seed data.",
    tasks: [
      {
        role: "Reviewer",
        task: "Find out what changed in VT-0142 since you last saw it, and decide whether to approve it.",
        success:
          "Names both changes, the instrument and the bath temperature, without opening the history.",
      },
      {
        role: "Reviewer",
        task: "Approve VT-0142.",
        success:
          "Signs without help, and can say in their own words what the signature means.",
      },
      {
        role: "Scientist",
        task: "Complete and submit the draft VT-0143.",
        success:
          "Submits it, and fixes any error from the message alone, without asking.",
      },
      {
        role: "Scientist",
        task: "VT-0139 was sent back. Find out why, and resubmit it.",
        success:
          "Finds the reviewer’s comment and gives a reason for the change without being prompted.",
      },
      {
        role: "Auditor",
        task: "Find out who approved VT-0134, when and why, then export that record’s history.",
        success:
          "Answers from the timeline, and exports a CSV filtered to that record.",
      },
    ],
    measures:
      "For each task: whether it was completed, time on task, errors and how people recovered, and a confidence rating from 1 to 7.",
    hypotheses: [
      "The change view lets reviewers find every change without opening the history.",
      "Stating the signature’s meaning first means signers can explain what they attested to.",
      "The timeline answers who, when and why faster than the table does.",
    ],
  },
  openQuestions: [
    "Should approving an out-of-spec result need a second signature?",
    "How should the change view show edits to attachments, such as raw-data files?",
    "Who reviews when the assigned reviewer is away, and how is that handover recorded?",
  ],
  ideas: [
    "Comments pinned to a specific field, not the whole record",
    "Notifications when a record changes status",
    "Faster review for routine records, keeping each signature deliberate",
    "Dark mode",
  ],
};
