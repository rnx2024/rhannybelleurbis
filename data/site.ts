export const profile = {
  name: "Rhanny Belle Urbis",
  role: "AI & Automation Engineer | Backend Systems | QA Automation",
  shortBio:
    "I build backend services, AI workflows, and automations that help teams reduce manual work, run reliably, and handle business data securely.",
  location: "Ilocos Sur, Philippines",
  email: "raniurbis@gmail.com",
  linkedin: "https://www.linkedin.com/in/rhanny-belle-urbis",
  github: "https://www.github.com/rnx2024",
};

export type ProjectImage = { src: string; alt: string; label: string; strip?: boolean };
export type Project = {
  name: string;
  summary: string;
  built: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  images?: ProjectImage[];
  snippet?: string;
};

export const workProjects: Project[] = [
  {
    name: "Predictive lead scoring",
    summary: "Sales teams had many open leads and had to read notes and activity to decide who to contact first.",
    built: "A scoring API that compares open leads with past conversions using fixed rules and a trained model, then produces a PDF report. A language model writes the explanations and next steps.",
    stack: ["Python", "FastAPI", "Pydantic", "LiteLLM", "Google Workspace APIs"],
    images: [{ src: "projects/lead-scoring-flow.svg", alt: "Flow: lead records, rules and trained model, ranked leads, PDF report", label: "Flow", strip: true }],
  },
  {
    name: "Candidate sourcing agent",
    summary: "Hiring teams searched many job sites by hand for each open role.",
    built: "An agent that searches the web for each role, checks every result with rules first and AI where rules are not enough, and tracks candidates from saved to applied, with templated email.",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Claude API", "n8n"],
    images: [{ src: "projects/candidate-sourcing-flow.svg", alt: "Flow: open role, web search, rule and AI checks, shortlist, email", label: "Flow", strip: true }],
  },
  {
    name: "Quality system for business apps",
    summary: "Fixes need proof that the problem existed and that it is gone.",
    built: "A process that records each finding, reproduces it, fixes it and retests it. It includes CI checks, static analysis, browser tests and a sync that opens and closes tickets from pull requests.",
    stack: ["Playwright", "GitHub Actions", "Semgrep", "Docker", "Google Apps Script"],
    images: [{ src: "projects/quality-system-flow.svg", alt: "Flow: finding, reproduce, fix, retest, ticket closed", label: "Flow", strip: true }],
  },
  {
    name: "Email to support ticket automation",
    summary: "Requests arrived by email with attachments and had to become support tickets.",
    built: "A durable workflow that reads each attachment, archives it and opens a ticket. Retries do not open a second ticket, and unclear cases are flagged for a person.",
    stack: ["TypeScript", "Bun", "OpenWorkflow", "PostgreSQL", "Microsoft Graph API", "Azure Document Intelligence"],
    images: [{ src: "projects/email-to-ticket-flow.svg", alt: "Flow: email arrives, read attachment, archive copy, open ticket. Unclear cases go to a person", label: "Flow", strip: true }],
  },
];

export const projectCategories: { title: string; items: Project[] }[] = [
  {
    title: "AI Apps",
    items: [
      {
        name: "TripBites",
        summary: "A travel assistant built with Next.js and LangGraph. It uses a multi-step workflow to gather trip information and return useful answers in one place.",
        built: "Built the interface in Next.js and the workflow in LangGraph, using a ReAct-style approach to break requests into smaller tasks.",
        stack: ["TypeScript", "Next.js", "LangGraph", "ReAct"],
        href: "https://news-weather-agent-frontend.vercel.app",
        linkLabel: "View project",
        images: [{ src: "projects/tripbites-main.png", alt: "TripBites main screen with the trip assistant", label: "Main screen" }],
      },
      {
        name: "CarInsure Bot",
        summary: "Answers questions about policies, coverage and exclusions for car insurance policy owners and applicants, using the policy documents to keep answers accurate.",
        built: "Built a Streamlit interface with LlamaIndex to retrieve relevant content before generating an answer.",
        stack: ["Python", "Streamlit", "LlamaIndex"],
        href: "https://chatbot-insurance-ver1.streamlit.app",
        linkLabel: "View project",
        images: [
          { src: "projects/carinsure-bot-chatbox.png", alt: "CarInsure Bot chat box answering a policy question", label: "Chat box" },
          { src: "projects/carinsure-bot-login-reg.png", alt: "CarInsure Bot login and registration page", label: "Login and registration" },
        ],
      },
    ],
  },
  {
    title: "Libraries",
    items: [
      {
        name: "retryguard",
        summary: "A Python library on PyPI that classifies exceptions as retryable or non-retryable, so services stop blindly retrying errors and validation failures.",
        built: "Published a dependency-light classifier that returns a decision with a stable reason code and a retry delay. It covers HTTP clients, Postgres, SQLAlchemy, Redis, and the AWS, Google Cloud and Azure SDKs, and works alongside Tenacity and Celery.",
        stack: ["Python", "PyPI", "Tenacity", "Celery"],
        href: "https://pypi.org/project/retryguard/",
        linkLabel: "View on PyPI",
        secondaryHref: "https://github.com/rnx2024/retryguard",
        secondaryLabel: "GitHub",
        snippet: `from retryguard import ErrorClassifier

classifier = ErrorClassifier()

try:
    ...
except Exception as exc:
    decision = classifier.classify(exc)
    if decision.retryable:
        delay = decision.retry_after_seconds or 2.0
        print("retry", delay, decision.reason_code)
    else:
        print("fail", decision.reason_code)`,
      },
    ],
  },
];

export const workExperience = [
  {
    role: "AI & Automation Engineer",
    company: "Cadence Education",
    period: "June 2026 – Present",
    highlights: [
      "Main point person for the company's production automations. Handle every failure fix and feature request.",
      "Run end-to-end testing and QA automation so the systems stay reliable.",
      "Improve the automation architecture so changing business rules are always captured.",
      "Build secure automations and migrations that connect Microsoft, CRM and third-party systems, and turn business needs into clear requirements, designs and documentation.",
    ],
  },
  {
    role: "Backend & QA Automation Engineer",
    company: "Freelance",
    period: "January 2026 – Present",
    highlights: [
      "Deliver QA automation and end-to-end testing for client applications.",
      "Build backend and distributed systems.",
      "Build knowledge bases and OCR extraction systems for digital libraries.",
      "Built a lead scoring system for an AI consultancy that cut manual lead review by up to 75%, and a client onboarding automation that saves up to 3 hours per client.",
      "Turn client needs into working workflows, and review existing workflows to fix integration issues and find the next automation opportunities.",
    ],
  },
  {
    role: "AI Automation Engineer",
    company: "PopAI Technologies",
    period: "August 2025 – April 2026",
    highlights: [
      "One of the main backend engineers for the company's flagship AI agents: Knowledge Manager, Sales Agent and Recruitment Agent.",
      "Built backend systems that bring together APIs, databases, CRMs and internal platforms to support daily operations, reporting and KPI tracking.",
      "Reviewed, improved and migrated existing agents and workflows.",
      "Ran end-to-end testing and QA automation, resolved performance issues, and wrote feature records, process documents and QA guides.",
      "Worked with product and project managers, frontend, DevOps, QA and client stakeholders to keep solutions aligned with business needs. Researched new AI tools and workflow technologies and turned them into working business features.",
    ],
  },
  {
    role: "Team Lead / AI Specialist",
    company: "Behavior Education Services Team (BEST)",
    period: "March 2025 – August 2025",
    highlights: [
      "Led process improvements, workflow development and AI solutions, including custom GPTs that improved team efficiency by 50%.",
      "Built AI and automation tools that made recruitment 44% faster, along with AI applications connected to third-party tools for document intake, data processing and reporting.",
      "Delivered practical, task-based AI training that raised AI fluency to 86% across the business.",
    ],
  },
  {
    role: "Remote Placement Specialist / Data Analyst",
    company: "Talents2Germany",
    period: "August 2024 – March 2025",
    highlights: [
      "Maintained accurate candidate dashboards and analyzed data to find improvements to processes and workflows.",
      "Identified bottlenecks and resolved them with AI tools and automation, including automated candidate application updates and an FAQ chatbot, increasing team productivity by 50%.",
      "Mentored interns through guidance on AI tools and prompt engineering training.",
    ],
  },
];

export const articles = [
  {
    title: "Embeddings vs. Re-Ranking: How to Use Each",
    summary: "When embeddings are enough, when re-ranking is justified, and how to combine both in production retrieval pipelines.",
    href: "https://medium.com/@raniurbis/embeddings-vs-re-ranking-how-to-use-each-8ead57f4edfa?source=your_stories_outbox---writer_outbox_published-----------------------------------------",
    tags: ["RAG", "Retrieval", "Embeddings", "Re-ranking"],
  },
  {
    title: "How to Build a Fast & Reliable API for an ETL/Report Generation Agent",
    summary: "A practical pattern for keeping FastAPI thin while moving heavy ETL and report generation work off the request path.",
    href: "https://medium.com/@raniurbis/how-to-build-a-fast-reliable-api-for-an-etl-report-generation-agent-56f5c3f581ba?source=your_stories_outbox---writer_outbox_published-----------------------------------------",
    tags: ["FastAPI", "ETL", "Agents", "Architecture"],
  },
  {
    title: "Building Production-Ready Apps Without Over-Engineering",
    summary: "How to keep systems dependable and maintainable without adding unnecessary complexity too early.",
    href: "https://medium.com/@raniurbis/building-production-ready-apps-without-over-engineering-ce79ef7904b5?source=your_stories_outbox---writer_outbox_published-----------------------------------------",
    tags: ["Architecture", "Backend", "Production"],
  },
  {
    title: "Why Most Systems Don’t Have Real Error Handling",
    summary: "A production-minded look at failure handling, stability, and what real operational resilience requires.",
    href: "https://medium.com/@raniurbis/why-most-systems-dont-have-real-error-handling-e277d1471314?source=your_stories_outbox---writer_outbox_published-----------------------------------------",
    tags: ["Reliability", "Error Handling", "Backend"],
  },
  {
    title: "How To Use SignalRCore in Python",
    summary: "A targeted technical article on wiring Python systems to SignalR-based realtime communication patterns.",
    href: "https://medium.com/@raniurbis/how-to-use-signalrcore-in-python-3250203ceb14?source=your_stories_outbox---writer_outbox_published-----------------------------------------",
    tags: ["Python", "SignalR", "Realtime"],
  },
  {
    title: "How n8n Can Complement Backend Implementations",
    summary: "Where workflow automation belongs, where backend code should take over, and how to combine both sanely.",
    href: "https://medium.com/@raniurbis/how-n8n-can-complement-backend-implementations-13804550a33a?source=your_stories_outbox---writer_outbox_published-----------------------------------------",
    tags: ["n8n", "Automation", "Backend"],
  },
];
