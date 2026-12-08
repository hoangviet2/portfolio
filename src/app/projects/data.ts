export type Category = "AI & Data" | "Mobile" | "Hackathon" | "Personal";

export interface Project {
  title: string;
  slug: string;
  year?: string;
  category: Category;
  featured?: boolean;
  role: string;
  description: string;
  tech: string[];
  links?: { label: string; href: string }[];
  note?: string;
}

export const categories: ("All" | Category)[] = ["All", "AI & Data", "Mobile", "Hackathon", "Personal"];

// Keep in sync with info/portfolio_summary.md. Roles are scoped exactly as that file allows.
export const projects: Project[] = [
  {
    title: "ThreadNews",
    slug: "threadnews",
    year: "2026",
    category: "Hackathon",
    featured: true,
    role: "Lead developer, #BuildHybridAI 2026",
    description:
      "A Chrome extension and website that tells you whether a news article's facts still hold or the story has moved on. It checks each claim as revised, contradicted or overtaken, and never labels a story true or fake. I wrote most of the code: hybrid on-device and cloud AI with Firebase AI Logic, so Gemini Nano in Chrome reads the article and its text never leaves the browser; a GraphRAG knowledge graph on Cloud SQL with pgvector, so a story checked once is re-checked on-device; and a FastAPI backend calling Gemini on Vertex AI with Google Search grounding.",
    tech: ["TypeScript", "React", "Chrome extension (WXT)", "Firebase", "Gemini", "FastAPI", "PostgreSQL + pgvector"],
    links: [
      { label: "Live site", href: "https://threadnews-4c8bd.web.app" },
      { label: "GitHub", href: "https://github.com/hoangviet2/ThreadNews" },
      { label: "Demo", href: "https://youtu.be/IbgO2obi9Pc" },
    ],
  },
  {
    title: "BEVIJEN: The Resource Engine",
    slug: "bevijen",
    year: "2026",
    category: "AI & Data",
    featured: true,
    role: "Lead architect, AWS Breaking Barriers Hackathon 2026",
    description:
      "A community-resource database that keeps itself up to date. It ingests 211 data, converts it to the Open Referral HSDS standard, and runs AI verifier and discovery agents that write evidence-backed findings for human specialists to approve. As lead architect I designed and built the backend pipelines, the agents, the Cedar policies, the deploy tooling, a 102-test suite and the React specialist UI, and deployed it end to end on AWS.",
    tech: ["Python", "FastAPI", "React", "Amazon Bedrock AgentCore", "Claude", "DynamoDB", "S3", "SQS", "Terraform"],
    links: [{ label: "GitHub", href: "https://github.com/hoangviet2/BEVIJEN" }],
  },
  {
    title: "Gator Guide",
    slug: "gator-guide",
    year: "2026",
    category: "AI & Data",
    featured: true,
    role: "Project lead, AI",
    description:
      "An AI-powered advising platform serving 100+ transfer and high school students with personalized degree-pathway recommendations. I cut recommendation latency by 78% (700–900 ms to 150 ms) through offline processing, caching and optimized retrieval, and built a pipeline that stores user–chatbot interaction metadata in Chroma Cloud and Supabase for semantic search, user profiling and long-term context.",
    tech: ["Python", "Flutter", "Multi-agent RAG", "Chroma", "Supabase"],
    note: "Source code is private",
  },
  {
    title: "AskDMV: DMV Practice Test",
    slug: "askdmv",
    category: "Mobile",
    featured: true,
    role: "Co-developer",
    description:
      "A published App Store app for iPhone, iPad, Mac and Apple Vision with about 1,000 practice questions, 100 road signs, a free AI tutor, spaced review, 38 state settings and 7 languages. I co-develop it with my father at Thomas Hoang Labs, working on the app code and on the AI tutor and its backend across releases.",
    tech: ["Swift", "iOS", "macOS", "visionOS", "LLM tutor"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/dmv-practice-test-askdmv/id6743694687" },
      { label: "Website", href: "https://askdmv.thomashoanglab.com" },
    ],
  },
  {
    title: "PayTogether",
    slug: "paytogether",
    year: "2026",
    category: "Hackathon",
    role: "Co-builder, PayPal AI Hackathon 2026",
    description:
      "A group-trip planner where an AI host, Wayfinder, plans the trip in the group chat and each member pays their own share from their own PayPal account, so nobody fronts the money. Co-built with Anh Vo: I designed and guided Wayfinder, the AI trip host, set up the project's Claude Code config and wrote the final README.",
    tech: ["TypeScript", "React", "Node.js", "OpenAI Responses API", "PayPal Orders v2"],
    links: [
      { label: "Live site", href: "https://paytogether-web.onrender.com" },
      { label: "GitHub", href: "https://github.com/hoangviet2/PayTogether" },
      { label: "Demo", href: "https://youtu.be/_tzAlkr8_Fw" },
    ],
  },
  {
    title: "HuskyCart",
    slug: "huskycart",
    year: "2026",
    category: "Hackathon",
    role: "Mobile frontend, DubHacks ’26",
    description:
      "An AI grocery assistant in iMessage, built by a team of four at DubHacks ’26. I was the main author of the mobile frontend: receipt OCR with the Perceptron model, barcode lookup with Open Food Facts, Supabase sign-in, and the nutrition, pantry and cart views, wired to the team's FastAPI backend. I also built the landing page on Vercel.",
    tech: ["React Native", "Expo", "TypeScript", "FastAPI", "Supabase", "Vercel"],
    links: [
      { label: "Live site", href: "https://huskycart.vercel.app/" },
      { label: "GitHub", href: "https://github.com/EvanMarshmellow/pAIntry" },
      { label: "Devpost", href: "https://devpost.com/software/paintry" },
      { label: "Demo", href: "https://www.youtube.com/watch?v=hdWnlKWeRAg" },
    ],
  },
  {
    title: "Digital Fridge",
    slug: "digital-fridge",
    year: "2025",
    category: "Hackathon",
    role: "Backend, DubHacks ’25",
    description:
      "A fridge inventory app with expiry tracking and AI meal suggestions, built at DubHacks ’25. I built the Flask REST API that stores each user's inventory in AWS S3, with its API docs and test script, and prototyped Amazon Bedrock flows for meal suggestions.",
    tech: ["Python", "Flask", "AWS S3", "Amazon Bedrock"],
    links: [
      { label: "GitHub", href: "https://github.com/MagmaOverlord/Dubhacks-2025" },
      { label: "Devpost", href: "https://devpost.com/software/digital-fridge-x57im3" },
      { label: "Demo", href: "https://vimeo.com/1128650588" },
    ],
  },
  {
    title: "Chess neural net",
    slug: "chess-neural-net",
    year: "2026",
    category: "Personal",
    role: "Solo project",
    description:
      "Pawn, a 0.94M-parameter chess transformer, fine-tuned on ~8,600 of my own chess.com games to play the move I would. It matches my move 56% of the time on my 500 most recent games, up from 48% for the original model. No engine and no search: one forward pass per move, run entirely in the browser with a hand-written TypeScript transformer.",
    tech: ["PyTorch", "TypeScript", "Transformer", "Next.js"],
    links: [{ label: "Play it", href: "/chess/" }],
  },
];
