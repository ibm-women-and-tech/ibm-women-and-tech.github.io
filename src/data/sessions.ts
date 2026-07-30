export interface Session {
  title: string;
  description: string;
  url: string;
  tag: string;
}

export const sessions: Session[] = [
  {
    title: "Session 2 — AI Risk & Compliance",
    description:
      "A hands-on lab covering the end-to-end AI governance lifecycle with watsonx.governance: use case creation, risk review, model development, validation, deployment, and incident management.",
    url: "https://ibm-women-and-tech.github.io/session-2-ai-governance",
    tag: "watsonx.governance",
  },
];
