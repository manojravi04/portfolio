export type Project = {
  name: string;
  category: string;
  summary: string;
  contribution?: string;
  highlights?: { fact: string; detail: string }[];
  technologies: string[];
  githubUrl: string;
  secondaryLink?: { label: string; url: string };
};

export const projects: Project[] = [
  {
    name: "ShopCheckQA",
    category: "Test automation, personal project",
    summary:
      "Java framework that tests the interface of a practice online store and a separate practice API, with a public report of the latest run.",
    highlights: [
      { fact: "31 UI and API tests", detail: "run on Chrome and Firefox with every push" },
      { fact: "63 to 32 seconds", detail: "local suite runtime after running test classes in parallel" },
      {
        fact: "8 documented defects",
        detail: "each backed by an automated check, including an unrounded order total",
      },
    ],
    technologies: ["Java", "Selenium WebDriver", "TestNG", "REST Assured", "Maven", "GitHub Actions"],
    githubUrl: "https://github.com/manojravi04/ShopCheck-QA-Framework",
    secondaryLink: {
      label: "Live test report",
      url: "https://manojravi04.github.io/ShopCheck-QA-Framework/",
    },
  },
  {
    name: "DeployWatch",
    category: "Backend and reliability, personal project",
    summary:
      "Checks HTTP services on a schedule, records availability and response times, and opens an incident when one keeps failing. The core features work. It runs locally with Docker and has no hosted demo.",
    highlights: [
      {
        fact: "Incidents open and resolve themselves",
        detail: "after two matching checks in a row by default, with in-app and webhook alerts",
      },
      {
        fact: "A full outage is tested in CI",
        detail: "a browser test follows it from detection to recovery",
      },
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "React", "TypeScript", "Docker"],
    githubUrl: "https://github.com/manojravi04/deploywatch",
  },
  {
    name: "CSA Collision Avoidance Detection System",
    category: "Canadian Space Agency-sponsored team capstone",
    summary:
      "Web-based decision-support prototype that helps satellite operators interpret conjunction data messages (CDMs) and see how collision risk changes.",
    contribution:
      "I built the event data layer: grouping CDMs into encounters, comparing revisions, and saving events in the browser. I also added satellite subscription filtering, with tests for each part.",
    highlights: [
      { fact: "Same grouping in any order", detail: "CDMs form the same encounters however they arrive" },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Vitest", "IndexedDB"],
    githubUrl: "https://github.com/eszain/project12_code",
    secondaryLink: { label: "Live demo", url: "https://project12-code.vercel.app/" },
  },
  {
    name: "Smart Laundromat",
    category: "Full-stack team project",
    summary:
      "Laundromat web app for checking machine availability, booking a machine and making simulated payments.",
    contribution:
      "I built the customer notification API, with database rules that limit customers to their own notifications, and the worker that starts and finishes simulated machine cycles.",
    technologies: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "Supabase", "PostgreSQL"],
    githubUrl: "https://github.com/Ammar9faisal/smart-laundromat",
  },
  {
    name: "BookAtlas",
    category: "Full-stack team project",
    summary:
      "Book discovery and personal library app with search, book details, ratings and reading status.",
    contribution:
      "I built the book details window, status dropdown and star ratings, connected them to the library, and wrote frontend tests.",
    highlights: [
      { fact: "17 of 19 frontend test suites", detail: "include tests I wrote or updated (214 tests in total)" },
    ],
    technologies: ["React", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "Supabase", "Vitest"],
    githubUrl: "https://github.com/OwenHZhu/EECS4314-Project",
  },
];
