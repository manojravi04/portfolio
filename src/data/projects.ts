export type Project = {
  name: string;
  category: string;
  summary: string;
  contribution?: string;
  highlights?: { fact: string; detail: string }[];
  technologies: string[];
  githubUrl: string;
  secondaryLink?: { label: string; url: string };
  /** A 1280 x 800 file in public/projects */
  image: { file: string; alt: string };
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
    image: {
      file: "shopcheckqa.webp",
      alt: "Test report dashboard showing 31 tests passed and none failed",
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
    image: {
      file: "deploywatch.webp",
      alt: "Monitor page with availability, a response time chart with shaded outages, and resolved incidents",
    },
  },
  {
    name: "CSA Collision Avoidance Detection System",
    category: "Canadian Space Agency-sponsored team capstone",
    summary:
      "Web-based decision-support prototype that helps satellite operators interpret conjunction data messages (CDMs) and see how collision risk changes. It uses non-sensitive demonstration data.",
    contribution:
      "I built the event data layer: grouping CDMs into encounters, comparing revisions, and saving events in the browser. I also added satellite subscription filtering, with tests for each part.",
    highlights: [
      { fact: "Same grouping in any order", detail: "CDMs form the same encounters however they arrive" },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Vitest", "IndexedDB"],
    githubUrl: "https://github.com/eszain/project12_code",
    secondaryLink: { label: "Live demo", url: "https://project12-code.vercel.app/" },
    image: {
      file: "csa.webp",
      alt: "Dashboard for a synthetic test satellite, with collision probability and miss distance over time beside a risk analysis",
    },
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
    secondaryLink: {
      label: "Live demo (slow to start)",
      url: "https://smart-laundromat-web.onrender.com/",
    },
    image: {
      file: "smart-laundromat.webp",
      alt: "Machine list with a time slot search and each washer or dryer's status, capacity and price",
    },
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
    image: {
      file: "bookatlas.webp",
      alt: "Book details window for The Great Gatsby with a description, an add to library button and star rating",
    },
  },
];
