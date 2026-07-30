export interface Session {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  url: string | null;
  tag: string;
  status: 'live' | 'coming-soon';
}

export const sessions: Session[] = [
  {
    number: "01",
    title: "Build Your Agent Day",
    subtitle: "watsonx Orchestrate",
    description: "Building hands-on agents with watsonx Orchestrate & IBM Bob.",
    date: "3 July",
    url: null,
    tag: "watsonx Orchestrate",
    status: "coming-soon",
  },
  {
    number: "02",
    title: "AI Governance",
    subtitle: "watsonx.governance",
    description: "Orchestrate governance, paired with a consulting offering on frameworks & implementation.",
    date: "4 September",
    url: "https://ibm-women-and-tech.github.io/session-2-ai-governance",
    tag: "watsonx.governance",
    status: "live",
  },
  {
    number: "03",
    title: "Coming Soon",
    subtitle: "",
    description: "A new session is in the works. Stay tuned.",
    date: "",
    url: null,
    tag: "",
    status: "coming-soon",
  },
];
