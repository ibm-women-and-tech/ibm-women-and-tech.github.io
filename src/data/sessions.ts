export interface Session {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  url: string | null;
  tag: string;
  status: 'live' | 'coming-soon' | 'in-progress';
}

export const sessions: Session[] = [
  {
    number: "01",
    title: "Build Your Agent Day",
    subtitle: "watsonx Orchestrate",
    description: "Building hands-on agents with watsonx Orchestrate & IBM Bob.",
    date: "3 July",
    url: "https://github.com/ibm-women-and-tech/session-1-build-your-agent",
    tag: "WATSONX.ORCHESTRATE",
    status: "in-progress",
  },
  {
    number: "02",
    title: "AI Governance",
    subtitle: "watsonx.governance",
    description: "Orchestrate governance, paired with a consulting offering on frameworks & implementation.",
    date: "4 September",
    url: "https://ibm-women-and-tech.github.io/session-2-ai-governance",
    tag: "watsonx.governance",
    status: "in-progress",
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
