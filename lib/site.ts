// The owner's details and links live in one place: the footer and page metadata
// read from here, so replacing the placeholders before launch is a one-file change.

type Site = {
  name: string;
  description: string;
  /** The live address: link previews need absolute image URLs. */
  url: string;
  author: string;
  /** A link left as null isn't shown, rather than pointing nowhere. */
  portfolioUrl: string | null;
  githubUrl: string | null;
};

export const site: Site = {
  name: "Veritrail",
  description:
    "A UX case study and interactive prototype for regulated lab record approvals: change diffs, e-signatures and a readable audit trail. Fictional, built as a portfolio project.",
  url: "https://veritrail.vercel.app", // confirmed when deploying (Phase 7)
  author: "Your Name", // placeholder until the owner shares it
  portfolioUrl: null, // until the portfolio hub exists (SPEC §0)
  githubUrl: null, // until the repo is public (Phase 7)
};
