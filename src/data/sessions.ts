export interface Session {
  number: string;
  title: string;
  description: string;
  summary?: string;
  date: string;
  url: string | null;
  registrationUrl?: string;
  tag: string;
  status: 'live' | 'coming-soon' | 'in-progress' | 'no-lab' | 'registration-open';
}

export const sessions: Session[] = [
  {
    number: "01",
    title: "Build Your Agent Day",
    description: "Build hands-on agents with watsonx Orchestrate and IBM Bob.",
    summary: "Participants built a personalized newsletter agent: a multi-agent pipeline in watsonx Orchestrate that turns one keyword into a finished newsletter. Four agents expand the keyword, fetch live news, curate articles by relevance and recency, and write the newsletter. They then built two orchestrators for the same agents, one conversational that pauses for user input and one automated flow, and used IBM Bob as a prompt engineering partner.",
    date: "3 July",
    url: "https://github.com/ibm-women-and-tech/session-1-build-your-agent",
    tag: "watsonx Orchestrate",
    status: "in-progress",
  },
  {
    number: "02",
    title: "AI Governance",
    description: "AI governance with watsonx.governance, paired with a consulting offering on frameworks and implementation.",
    summary: "The lab follows Jose, who works at TechCorp Inc., a large enterprise using AI in HR processes like hiring and employee planning. Nobody knew who built what, whether models were fair and safe, or what to do when something went wrong. His team uses watsonx.governance to make AI governance easy, clear and reliable.",
    date: "4 September",
    url: "https://ibm-women-and-tech.github.io/session-2-ai-governance",
    tag: "watsonx.governance",
    status: "in-progress",
  },
  {
    number: "03",
    title: "Future-Proof for the Quantum Era",
    description: "Quantum computing, quantum-safe security and why organisations are preparing for them today.",
    summary: "An accessible introduction to quantum computing, a collaborative workshop to identify critical business assets and potential quantum-related risks, and a panel of industry experts on starting the quantum-safe journey in their organisations. Participants took home the Quantum Journey kit.",
    date: "6 November",
    url: "/quantum-journey",
    tag: "Quantum safe",
    status: "no-lab",
  },
  {
    number: "04",
    title: "Emerging tech trends",
    description: "We kick off the new year of Women & Tech with the IBM Institute for Business Value, who share their new research on the five trends for 2027 and the Enterprise of 2030. At themed tables you work with trend cards, discuss what they mean for your organisation and imagine the headline it could make by the end of 2027. A guided reflection then turns to your own year ahead: the role you are growing into, the skills you want to build and the people who can help. We close with a panel of foresight and strategy practitioners on how they turn trends into real decisions.",
    date: "22 January",
    url: null,
    registrationUrl: "https://ibm.briefingsource.com/register/BFUGIMKZ",
    tag: "Emerging tech",
    status: "registration-open",
  },
];
