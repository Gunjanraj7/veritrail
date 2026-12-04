import type { Person, PersonId, Role } from "./types";

// Every person here is invented.
export const people: Record<PersonId, Person> = {
  ananya: {
    id: "ananya",
    name: "Ananya",
    fullName: "Ananya Kulkarni",
    role: "scientist",
    title: "Lab Scientist",
  },
  kabir: {
    id: "kabir",
    name: "Kabir",
    fullName: "Kabir Shah",
    role: "scientist",
    title: "Lab Scientist",
  },
  rohit: {
    id: "rohit",
    name: "Rohit",
    fullName: "Rohit Menon",
    role: "reviewer",
    title: "QA Reviewer",
  },
  vikram: {
    id: "vikram",
    name: "Vikram",
    fullName: "Vikram Bose",
    role: "reviewer",
    title: "QA Reviewer",
  },
  meera: {
    id: "meera",
    name: "Meera",
    fullName: "Meera Pillai",
    role: "auditor",
    title: "Auditor",
  },
};

/**
 * Who you act as for each "View as" choice: the three proto-personas.
 * Kabir and Vikram only appear in the seeded history, so the queue and audit
 * trail show more than one person's work.
 */
export const personaByRole: Record<Role, PersonId> = {
  scientist: "ananya",
  reviewer: "rohit",
  auditor: "meera",
};

export const roleLabels: Record<Role, string> = {
  scientist: "Scientist",
  reviewer: "Reviewer",
  auditor: "Auditor",
};

/** In switcher order: the order work flows through the lab. */
export const roles: readonly Role[] = ["scientist", "reviewer", "auditor"];
