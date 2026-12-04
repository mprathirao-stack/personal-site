// Edit this file to update all portfolio content. Most things you'll
// want to personalize live here rather than scattered across components.

export const profile = {
  name: "Manasa Prathi",
  initials: "MP",
  title: "Technical Product Manager",
  // What kind of TPM, in the résumé's words (shown under the title in the hero).
  focus: ["Enterprise data platforms", "Cloud cost & governance", "Financial controls"],
  tagline:
    "Building scalable platforms, intelligent workflows, and measurable outcomes at the intersection of data, AI, cloud, and business strategy.",
  location: "",
  avatarUrl: "/avatar.jpg",
  // The same photo, cropped 4:5 and sized for the page (the .jpg stays for link previews and schema.org).
  photoUrl: "/avatar.webp",
  linkedinAvatarUrl: "/linkedin-avatar.webp",
  resumeUrl: "", // e.g. "/resume.pdf" (place file in /public)
  social: {
    github: "https://github.com/mprathirao-stack",
    linkedin: "https://www.linkedin.com/in/manasa-prathi-827b9ba7/",
    twitter: "", // leave blank to hide
  },
}

export const about = {
  pronunciation: "MON-sa",
  bio: [
    "I'm a Technical Product Manager with 10+ years of experience at Pinterest, Seagate, Deloitte and Microsoft. I turn complex business problems into working platforms and measurable results.",
    "Most recently at Pinterest, I owned the data platform: moving it from Hive to Iceberg, bringing in machine-learning feature data, and cutting storage and compute costs. Before that, I led security and compliance programs at Seagate and built data, fraud and risk tools for Deloitte's clients.",
    "I work well between leadership and engineering. I take a broad goal, turn it into a clear plan with milestones and success measures, and keep teams aligned until it ships. I'm always curious about new technology and love building things with it; lately that means AI tools. I'm looking for my next full-time role.",
  ],
}

// "Results I've delivered": her three strongest results, in the band under the hero, in plain
// words. Only facts from the résumé or this site. The 30% is on the site but not yet on the
// résumé: confirm it with her before publishing.
export const topWins: { where: string; logo: string; stat: string; unit: string; line: string }[] = [
  {
    where: "Pinterest",
    logo: "/logos/color/pinterest.png",
    stat: "30%",
    unit: "lower AWS storage costs",
    line: "I owned the storage governance tools teams used to forecast, budget and clean up their storage.",
  },
  {
    where: "Seagate",
    logo: "/logos/color/seagate.png",
    stat: "42",
    unit: "business units audited",
    line: "I led a global security audit, gave every gap an owner, and tracked each fix to closure.",
  },
  {
    where: "Deloitte",
    logo: "/logos/color/deloitte.png",
    stat: "Month-end",
    unit: "close, audit-ready",
    line: "I built the SQL checks that proved a Fortune 500 client's financial reports matched the source data.",
  },
]




export type Experience = {
  role: string
  org: string
  period: string
  description: string
  logo?: string
}

export const experience: Experience[] = [
  {
    role: "Technical Product Manager",
    org: "Pinterest",
    period: "Feb 2025 - Dec 2026",
    description:
      "Led evolution of Pinterest's large-scale data platform, driving the migration from Hive to Iceberg and partnering with ML engineers on feature signal lifecycle and ingestion pipelines using Spark, Flink, and PyTorch.",
    logo: "/logos/pinterest.png",
  },
  {
    role: "Program Manager",
    org: "Seagate Technology",
    period: "May 2024 - Jan 2025",
    description:
      "Redefined InfoSec risk tiers and data flows, optimized the Authorized Device Management System (ADMS), and led data-driven collaboration systems across 47+ global sites.",
    logo: "/logos/seagate.png",
  },
  {
    role: "Senior Consultant",
    org: "Deloitte",
    period: "May 2019 - Jul 2023",
    description:
      "Built the Smart Pools Tool for data ingestion and matching, designed fraud detection and risk-scoring dashboards, and led enterprise-scale HRIS/CRM migrations with a focus on secure data flows and compliance.",
    logo: "/logos/deloitte.png",
  },
  {
    role: "Product Owner",
    org: "SAHAVE Inc",
    period: "Sep 2017 - May 2019",
    description:
      "Led product strategy for an AI-powered donation platform focused on transaction legitimacy, managing third-party data integrations and owning the roadmap for data quality and risk modeling.",
    logo: "/logos/sahave.png",
  },
  {
    role: "Business Analyst",
    org: "Gild, UK",
    period: "Nov 2016 - May 2017",
    description:
      "Conducted risk assessments and fraud-resistant onboarding for talent acquisition platforms, leading onshore-offshore Agile teams.",
    logo: "/logos/gild.png",
  },
  {
    role: "Systems Data Analyst",
    org: "Microsoft",
    period: "May 2015 - Nov 2016",
    description:
      "Led end-to-end business analysis for Microsoft's enterprise CRM platforms, spearheading UAT and system enhancements.",
    logo: "/logos/microsoft.png",
  },
]

export const education: Experience[] = [
  {
    role: "Masters",
    org: "Northern Illinois University, Chicago, US",
    period: "2023 - 2024",
    description: "GPA: 4.0",
    logo: "/logos/niu.png",
  },
  {
    role: "B.Tech,",
    org: "JNTU, India",
    period: "2011 - 2015",
    description: "GPA: 3.75",
    logo: "/logos/jntu.png",
  },
]


export const laurels = {
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      // The official badge image AWS issues through Credly. Add her Credly link to make it verifiable.
      badge: "/badges/aws-certified-cloud-practitioner.png",
      verifyUrl: "",
    },
  ],
}

export const github = {
  login: "mprathirao-stack",
  avatar_url: "https://avatars.githubusercontent.com/u/260183812?v=4&s=128",
  // From her GitHub profile (bio and README), so the two say the same thing.
  bio: "Technical product manager who codes. Data platforms, cloud cost and AI tooling.",
  // Her profile README; a daily Action rewrites its "What I'm shipping" list, which the site reads live.
  readmeRaw: "https://raw.githubusercontent.com/mprathirao-stack/mprathirao-stack/main/README.md",
}

// "Tools I love" from her GitHub profile README, with her reason for each.
export const toolsILove: { name: string; href: string; why: string }[] = [
  { name: "Bun", href: "https://bun.sh", why: "Runs, installs and tests TypeScript in one fast tool." },
  {
    name: "Cloudflare",
    href: "https://www.cloudflare.com/developer-platform/",
    why: "Puts an app on the internet in one command, free for a demo.",
  },
  { name: "TanStack", href: "https://tanstack.com", why: "Type-safe pages and data without the glue code." },
  {
    name: "uv",
    href: "https://docs.astral.sh/uv/",
    why: "Sets up Python projects and their dependencies in seconds, the same way every time.",
  },
  {
    name: "marimo",
    href: "https://marimo.io",
    why: "Notebooks that are plain Python files: they diff cleanly in review and run as apps.",
  },
]

// Public code samples on GitHub, each with a live demo: the "Projects I've built" section, /llms.txt, /index.md and the
// page's structured data. Images are each repo's social preview (public/code/).
export type CodeSample = {
  name: string // the repo name
  title: string
  kind: string // the kind of role it speaks to
  description: string
  stack: string[]
  liveUrl: string // the running demo
}

export const codeOnGitHub: CodeSample[] = [
  {
    name: "s3-cost-governance",
    title: "S3 Cost Governance",
    kind: "Cloud cost · FinOps",
    description:
      "Attributes S3 storage spend to owners and teams, flags over-budget teams and overdue reviews, and routes cleanups through approval. Synthetic data.",
    stack: ["TypeScript", "Bun", "TanStack Start", "React"],
    liveUrl: "https://s3.mprathi.com",
  },
  {
    name: "payment-reconciliation",
    title: "Payment Reconciliation",
    kind: "Finance data · Controls",
    description:
      "Matches a payment processor export against the general ledger, explains every break, and keeps an audit trail. Synthetic data.",
    stack: ["Python", "Polars", "DuckDB", "marimo"],
    liveUrl: "https://recon.mprathi.com",
  },
  {
    name: "jd-resume-gap-map",
    title: "JD to Résumé Gap Map",
    kind: "AI-assisted matching",
    description:
      "Paste a job description and a résumé to see which requirements are covered, partly covered or missing, with the evidence for each.",
    stack: ["TypeScript", "Workers AI", "Cloudflare"],
    liveUrl: "https://gapmap.mprathi.com",
  },
  {
    name: "ghost-job-detector",
    title: "Ghost Job Detector",
    kind: "Risk scoring",
    description:
      "Paste a job posting and get a ghost-job risk score, with a plain-English reason behind every red flag.",
    stack: ["TypeScript", "React", "Explainable rules"],
    liveUrl: "https://ghostjobs.mprathi.com",
  },
]

export type Testimonial = {
  name: string
  title: string
  avatar: string
  relationship: string
  quote: string[] // paragraphs, verbatim
  // One line copied word for word from the quote, shown large on the card (a test checks it).
  pull: string
  companyLogo?: string
}

export const testimonials: Testimonial[] = [
  {
    name: "Ragini Ramalingam",
    title: "Director of Enterprise Security at Snowflake",
    avatar: "/testimonials/ragini.png",
    companyLogo: "/logos/snowflake.png",
    relationship: "Ragini managed Manasa directly",
    pull: "She impressed us by getting up to speed very quickly on complex systems and business processes",
    quote: [
      "Manasa did amazing work for us as a Project Management Intern. She impressed us by getting up to speed very quickly on complex systems and business processes, analyzing data from those systems and processes to come up with actionable items to meet audit requirements.",
      "She also worked wonderfully well with cross functional team in IT to drive those items to completion.",
      "Her remarkable experience and technical expertise coupled with her dedication, enthusiasm, and her affable personality make her a great asset to any organization. Highly recommend Manasa!",
    ],
  },
  {
    name: "Biagio Palese",
    title: "Associate Professor at Northern Illinois University (OM&IS department)",
    avatar: "/testimonials/biagio.png",
    companyLogo: "/logos/niu.png",
    relationship: "Biagio was Manasa's teacher",
    pull: "Manasa consistently demonstrated a strong work ethic and a willingness to challenge herself.",
    quote: [
      "I had the pleasure of teaching Manasa during the Fall 2024 semester, in my Advanced Predicting Modeling course. Where she distinguished herself by placing in the top 3 on my class Learning leaderboard. Her commitment to truly understanding and mastering the course material was evident through her insightful questions both in and out of class.",
      "Manasa consistently demonstrated a strong work ethic and a willingness to challenge herself. She went above and beyond in tackling the challenges presented to her, showcasing her dedication and perseverance.",
      "In addition to her academic prowess, Manasa possesses excellent communication and soft skills. She is articulate, approachable, and works well in team settings, making her a valuable asset to any team.",
      "I will genuinely miss Manasa in my class but I am confident that she will continue to excel and make significant contributions wherever she goes. I highly recommend her for any opportunity she pursues in the data analytics field.",
    ],
  },
  {
    name: "Sudhakar Chilukuri",
    title: "CIO, Coherent Corp (NASDAQ: COHR)",
    avatar: "/testimonials/sudhakar.png",
    companyLogo: "/logos/coherent.png",
    relationship: "Sudhakar was Manasa's mentor",
    pull: "I am confident in her ability to navigate complex situations and contribute significantly to any team or project.",
    quote: [
      "It is my pleasure to provide a strong recommendation for Manasa, whom I have had the privilege of observing grow and excel over the years. Manasa served as a senior consultant at Deloitte, bringing with them over 7.5 years of invaluable experience in data, business, and project management. Her dedication and resilience have consistently set them apart in the professional landscape.",
      "Currently pursuing a Master's in Management Information Systems at NIU with an impressive GPA of 4.0/4.0, she continues to demonstrate a commitment to excellence and a thirst for knowledge.",
      "Having observed Manasa's growth over the years, I am confident in her ability to navigate complex situations and contribute significantly to any team or project. Her unique blend of experience, dedication, and academic excellence makes her a valuable asset to any organization.",
    ],
  },
  {
    name: "Paramesh Gopalakrishnan",
    title: "",
    avatar: "/testimonials/paramesh.png",
    companyLogo: "/logos/gild.png",
    relationship: "Paramesh managed Manasa directly",
    pull: "She played a pivotal role in Talent Acquisition product implementation",
    quote: [
      "In her role as a Senior Business Systems Analyst on our team, Manasa has consistently demonstrated exceptional skills, dedication, and a strong commitment to successful outcomes. Manasa possesses excellent understanding of business processes and has a keen analytical mindset that enables her to identify opportunities for improvement and implement effective solutions.",
      "She played a pivotal role in Talent Acquisition product implementation, where her expertise in requirements gathering, system analysis, and stakeholder management significantly contributed to the project's success. One of Manasa's standout qualities is her ability to collaborate effectively with cross-functional teams.",
      "In addition to her technical acumen, Manasa is known for her proactive approach and attention to detail. She has consistently gone above and beyond to deliver high-quality work, often exceeding expectations.",
      "Manasa is a reliable and adaptable team member who thrives in fast-paced environments. I am fully confident that Manasa will bring exceptional value to any organization.",
    ],
  },
  {
    name: "Pradeep Kandimalla",
    title: "Chief Delivery Officer at TJ Tech Co",
    avatar: "/testimonials/pradeep.png",
    relationship: "Pradeep managed Manasa directly",
    pull: "Manasa is dedicated, self-motivated, methodical and very capable.",
    quote: [
      "Manasa is wonderful to work with, and has exceptional expertise in leadership, coaching and motivation.",
      "She consistently demonstrated a solid work ethic at SAHAVE plus a dedication to success. Manasa is dedicated, self-motivated, methodical and very capable. She is not only reliable and forward thinking Business Analyst but also an inspiring team player.",
    ],
  },
  {
    name: "David James Dunworth",
    title: "Managing Trustee, Trinity International Ministries",
    avatar: "/testimonials/david.png",
    relationship: "David was Manasa's mentor",
    pull: "As the Product Owner, Manasa took charge of all technology development initiatives",
    quote: [
      "Manasa consistently demonstrated a remarkable blend of technical expertise, strategic vision, and leadership skills. As the Product Owner, Manasa took charge of all technology development initiatives, steering the company towards innovative solutions and driving the successful execution of various projects.",
      "One of Manasa's standout qualities is its ability to lead multidisciplinary teams effectively. Manasa fostered a collaborative and dynamic work environment, encouraging open communication and idea-sharing among team members. Their strong leadership played a pivotal role in achieving project milestones and ensuring the seamless integration of technology solutions.",
      "Moreover, Manasa's strategic mindset was evident in their approach to problem-solving and decision-making. They possess a keen understanding of market trends and emerging technologies, enabling them to make informed choices that contribute significantly to the company's growth and success.",
      "Their dedication to continuous learning and improvement further exemplified Manasa's commitment to excellence. They actively sought opportunities to expand their knowledge, staying abreast of the latest industry developments and incorporating cutting-edge technologies into the company's projects.",
      "In addition to their professional prowess, Manasa's interpersonal skills were a critical asset. They consistently displayed effective communication, adaptability, and a positive attitude, making them valuable colleagues and a pleasure to work alongside.",
    ],
  },
]


// "What I do": the business case. Three kinds of problem she solves, matched to the jobs she
// targets, with the projects she led for each. Only facts on her résumé or this site; no
// employer-internal names. Results' numbers live in topWins, not here.
export type WhatIDoProject = { name: string; where: string; logo: string; line: string }
export const whatIDo: { title: string; what: string; projects: WhatIDoProject[] }[] = [
  {
    title: "Cloud cost & data platforms",
    what: "I help engineering teams see, forecast and control what their data and infrastructure cost.",
    projects: [
      {
        name: "Storage & compute governance",
        where: "Pinterest",
        logo: "/logos/color/pinterest.png",
        line: "Own the tools teams use to forecast, budget and clean up their storage and compute.",
      },
      {
        name: "Hive to Iceberg migration",
        where: "Pinterest",
        logo: "/logos/color/pinterest.png",
        line: "Moved the data platform to Iceberg for more reliable, real-time-ready machine-learning data.",
      },
    ],
  },
  {
    title: "Security, risk & compliance",
    what: "I turn security and audit requirements into checks that teams can actually pass.",
    projects: [
      {
        name: "Global compliance audit",
        where: "Seagate",
        logo: "/logos/color/seagate.png",
        line: "Audited 42 business units, gave every gap an owner, and tracked each fix to closure.",
      },
      {
        name: "Security tiers",
        where: "Seagate",
        logo: "/logos/color/seagate.png",
        line: "Defined the security controls each application and system has to meet.",
      },
    ],
  },
  {
    title: "Financial data, fraud & risk",
    what: "I make sure the numbers leaders rely on are right, and that bad activity gets caught.",
    projects: [
      {
        name: "Month-end reconciliation",
        where: "Deloitte",
        logo: "/logos/color/deloitte.png",
        line: "Built SQL checks proving a Fortune 500 client's financial reports matched the source data.",
      },
      {
        name: "Smart Pools tool",
        where: "Deloitte",
        logo: "/logos/color/deloitte.png",
        line: "Built the data ingestion and matching workflows behind the tool.",
      },
      {
        name: "Fraud & risk scoring",
        where: "SAHAVE",
        logo: "/logos/color/sahave.png",
        line: "Led product strategy for a donation platform, cutting fraud with better data signals and scoring rules.",
      },
    ],
  },
]

// "How I work": her own leadership principles (from her earlier site), shortened, each with one
// piece of proof from her résumé. Keep proofs to facts on base-resume.ts; no client names.
export const howIWork: { line: string; proof: string }[] = [
  {
    line: "I make the unclear clear.",
    proof: "At Pinterest I wrote the PRDs that set the business rules and success metrics for storage and compute governance.",
  },
  {
    line: "Every technical choice ties to a business result.",
    proof: "I worked with Finance and Infrastructure leaders to bring cost forecasts and budgets into Pinterest's planning.",
  },
  {
    line: "You hear about risks early, not late.",
    proof: "I led Seagate's compliance audit across 42 business units: every gap written down, each with an owner to fix it.",
  },
  {
    line: "I use data, and I keep the customer in the room.",
    proof: "At Deloitte I built leadership dashboards on customer engagement and how the business was running.",
  },
  {
    line: "I build simple checks that keep working as things grow.",
    proof: "At Seagate I set the data standards and SQL quality checks that keep ownership and dependency records reliable.",
  },
]

// "Technology": only tools on her résumé, her site's experience, or her public code.
export const technology: { group: string; items: string[] }[] = [
  { group: "Data processing", items: ["SQL", "Presto", "Hive", "Spark", "Flink", "Iceberg"] },
  { group: "Databases", items: ["Snowflake", "PostgreSQL", "MySQL", "MongoDB", "DuckDB", "SQLite"] },
  { group: "Cloud & AI", items: ["AWS", "Cloudflare", "Workers AI"] },
  { group: "Languages & data", items: ["Python", "TypeScript", "Polars", "pandas", "marimo"] },
  { group: "Apps", items: ["React", "TanStack Start", "Tailwind CSS", "Streamlit"] },
  { group: "Testing & CI", items: ["pytest", "Playwright", "GitHub Actions"] },
]
