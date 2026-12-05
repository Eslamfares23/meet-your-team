import { getInitialsAvatar } from "../lib/avatar";
// Comprehensive Realistic Mock Data for MeetYourTeam SaaS Platform

export const CURRENT_USER = {
  id: "usr_01",
  name: "Alex Rivera",
  role: "Full-Stack Developer",
  university: "Stanford University",
  major: "Computer Science (HCI Track)",
  year: "Senior (Class of '25)",
  email: "alex.rivera@stanford.edu",
  avatar: getInitialsAvatar("User"),
  bio: "Passionate about building intuitive web apps with React, TypeScript, and AI integrations. Previously built tools for campus clubs and won 1st place at TreeHacks 2024.",
  location: "Stanford, CA (PST / UTC-8)",
  hoursPerWeek: 15,
  workingPreference: "Hybrid (Synchronous sprints + Async deep work)",
  matchRate: "96%",
  links: {
    github: "github.com/alexrivera",
    linkedin: "linkedin.com/in/alex-rivera-dev",
    portfolio: "alexrivera.design"
  },
  skills: [
    { name: "React", level: "Expert", category: "Frontend", years: 3, verified: true },
    { name: "TypeScript", level: "Advanced", category: "Frontend", years: 2, verified: true },
    { name: "Node.js", level: "Advanced", category: "Backend", years: 3, verified: true },
    { name: "Tailwind CSS", level: "Expert", category: "Frontend", years: 3, verified: true },
    { name: "Next.js", level: "Advanced", category: "Frontend", years: 2, verified: false },
    { name: "PostgreSQL", level: "Intermediate", category: "Backend", years: 2, verified: true },
    { name: "Figma", level: "Intermediate", category: "Design", years: 1.5, verified: false },
    { name: "Docker", level: "Beginner", category: "DevOps", years: 1, verified: false },
  ],
  interests: ["HealthTech", "AI Agents", "Collaborative Tools", "Clean Energy", "Developer Experience"],
  preferredRoles: ["Lead Frontend Engineer", "Full-Stack Developer", "Product Architect"]
};

export const MOCK_STUDENTS = [
  {
    id: "stu_1",
    name: "Elena Rostova",
    preferredRole: "UI/UX & Product Designer",
    university: "UC Berkeley",
    major: "Cognitive Science & Design",
    avatar: getInitialsAvatar("User"),
    matchPercentage: 96,
    availability: "15-20 hrs/week",
    timezone: "PST (San Francisco)",
    workStyle: "Design sprints, user testing & wireframing",
    bio: "Figma wizard obsessed with design systems, accessible micro-interactions, and high-fidelity prototyping. 2x design intern at Stripe & Figma Community Advocate.",
    skills: ["Figma", "Design Systems", "User Research", "Prototyping", "Tailwind CSS"],
    synergyScore: "Very High",
    strengths: ["Fills design gaps", "Complimentary frontend knowledge", "Identical PST timezone"],
    pastProjects: 6,
    rating: 4.95
  },
  {
    id: "stu_2",
    name: "Marcus Vance",
    preferredRole: "Backend & Systems Architect",
    university: "Carnegie Mellon",
    major: "Computer Systems",
    avatar: getInitialsAvatar("User"),
    matchPercentage: 93,
    availability: "12-15 hrs/week",
    timezone: "EST (Pittsburgh)",
    workStyle: "Async-first, automated CI/CD & clean unit tests",
    bio: "Passionate about high-throughput distributed microservices, Redis caching, and Go/Rust backends. Built an algorithmic trading engine for student investment fund.",
    skills: ["Go", "Python", "PostgreSQL", "Docker", "Kubernetes", "Redis", "Kafka"],
    synergyScore: "High",
    strengths: ["Deep backend power", "Infrastructure & DevOps coverage", "Strong code review culture"],
    pastProjects: 8,
    rating: 4.9
  },
  {
    id: "stu_3",
    name: "Aaliyah Patel",
    preferredRole: "AI / Machine Learning Engineer",
    university: "MIT",
    major: "AI & Data Systems",
    avatar: getInitialsAvatar("User"),
    matchPercentage: 89,
    availability: "10-15 hrs/week",
    timezone: "EST (Cambridge)",
    workStyle: "Jupyter experimentation then modular production API deployment",
    bio: "NLP & LLM fine-tuning specialist with published research at NeurIPS workshop. Experienced with LangChain, PyTorch, and vector databases (Pinecone, Chroma).",
    skills: ["PyTorch", "Python", "LangChain", "Vector DBs", "FastAPI", "Transformers"],
    synergyScore: "High",
    strengths: ["Core AI domain mastery", "Rapid prototyping of ML models"],
    pastProjects: 5,
    rating: 4.88
  },
  {
    id: "stu_4",
    name: "Kenji Sato",
    preferredRole: "Mobile & React Native Specialist",
    university: "University of Washington",
    major: "Informatics",
    avatar: getInitialsAvatar("User"),
    matchPercentage: 86,
    availability: "15 hrs/week",
    timezone: "PST (Seattle)",
    workStyle: "Rapid cross-platform iterations, component library reuse",
    bio: "Shipped 3 React Native apps to the App Store with 40k+ total downloads. Specializes in animations, local caching, and offline-first architectures.",
    skills: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Supabase", "GraphQL"],
    synergyScore: "Moderate-High",
    strengths: ["Cross-platform mobile reach", "Proven store deployment record"],
    pastProjects: 7,
    rating: 4.82
  },
  {
    id: "stu_5",
    name: "Sophia Lindqvist",
    preferredRole: "Product Manager & Full-Stack",
    university: "University of Michigan",
    major: "Industrial & Operations Engineering",
    avatar: getInitialsAvatar("User"),
    matchPercentage: 84,
    availability: "10 hrs/week",
    timezone: "EST (Ann Arbor)",
    workStyle: "Agile sprints, user stories, milestone tracking, pitch decks",
    bio: "Former YC Startup School batch participant. Excels at converting ambiguous student project ideas into clear, milestone-driven technical roadmaps.",
    skills: ["Product Roadmapping", "User Stories", "React", "Next.js", "SQL", "Market Analysis"],
    synergyScore: "Moderate",
    strengths: ["Clear project organization", "Great pitch and demo presentation skills"],
    pastProjects: 4,
    rating: 4.75
  },
  {
    id: "stu_6",
    name: "David O'Connor",
    preferredRole: "Cloud & Security Engineer",
    university: "Georgia Tech",
    major: "Cybersecurity & CS",
    avatar: getInitialsAvatar("User"),
    matchPercentage: 81,
    availability: "12 hrs/week",
    timezone: "EST (Atlanta)",
    workStyle: "Infrastructure as code, zero-trust security & AWS architecture",
    bio: "AWS Certified Solutions Architect. Passionate about safeguarding user authentication, cryptographic standards, and automated deployment pipelines.",
    skills: ["AWS", "Terraform", "OAuth2", "Linux", "Docker", "Python", "Node.js"],
    synergyScore: "Moderate",
    strengths: ["Production-readiness", "Security compliance"],
    pastProjects: 5,
    rating: 4.8
  }
];

export const MOCK_PROJECTS = [
  {
    id: "proj_1",
    title: "NeuroPulse — Real-Time Study Focus Coach",
    category: "AI & Productivity",
    type: "Capstone Project",
    status: "Active Recruitment",
    summary: "An intelligent browser companion that tracks focus states, summarizes dense academic papers, and prompts active recall breaks.",
    teamLead: {
      name: "Alex Rivera",
      avatar: getInitialsAvatar("Alex Rivera"),
      role: "Lead Frontend"
    },
    membersCount: 3,
    maxMembers: 4,
    compatibilityScore: 94,
    deadline: "Dec 15, 2026",
    urgency: "High",
    lookingFor: ["AI/ML Engineer", "UI/UX Designer"],
    tags: ["React", "PyTorch", "Tailwind CSS", "FastAPI", "WebExtension"],
    milestones: [
      { name: "Problem Definition & Wireframes", done: true },
      { name: "Frontend Core UI & Component Library", done: true },
      { name: "ML Inference Model Integration", done: false },
      { name: "Beta Testing on 50 Students", done: false },
    ],
    members: [
      { id: "m_1", name: "Alex Rivera", role: "Lead Frontend", avatar: getInitialsAvatar("Alex Rivera") },
      { id: "m_2", name: "Elena Rostova", role: "UI/UX Designer", avatar: getInitialsAvatar("Elena Rostova") },
      { id: "m_3", name: "Marcus Vance", role: "Backend Engineer", avatar: getInitialsAvatar("Marcus Vance") },
    ]
  },
  {
    id: "proj_2",
    title: "EcoTransit — Campus Sustainable Rideshare",
    category: "Smart Campus & Mobility",
    type: "Hackathon / Startup",
    status: "Recruiting",
    summary: "Peer-to-peer verified electric vehicle and carpool routing for universities to cut student commuting emissions and parking congestion.",
    teamLead: {
      name: "Kenji Sato",
      avatar: getInitialsAvatar("Kenji Sato"),
      role: "Mobile Lead"
    },
    membersCount: 2,
    maxMembers: 5,
    compatibilityScore: 88,
    deadline: "Nov 30, 2026",
    urgency: "Medium",
    lookingFor: ["Backend Developer", "Product Manager", "Data Analyst"],
    tags: ["React Native", "Node.js", "Mapbox", "PostgreSQL", "Expo"],
    milestones: [
      { name: "Routing API Specs", done: true },
      { name: "Student Verification Flow", done: false },
      { name: "MVP Launch at UW Campus", done: false }
    ],
    members: [
      { id: "m_4", name: "Kenji Sato", role: "Mobile Lead", avatar: getInitialsAvatar("Kenji Sato") },
      { id: "m_5", name: "Alex Rivera", role: "UI Contributor", avatar: getInitialsAvatar("Alex Rivera") },
    ]
  },
  {
    id: "proj_3",
    title: "MedSync — Clinical Trial Matching for Rare Diseases",
    category: "HealthTech & Research",
    type: "Research Project",
    status: "Team Full",
    summary: "Graph-database driven semantic matching of decentralized patient records with open experimental clinical trials.",
    teamLead: {
      name: "Aaliyah Patel",
      avatar: getInitialsAvatar("Aaliyah Patel"),
      role: "Lead Researcher"
    },
    membersCount: 4,
    maxMembers: 4,
    compatibilityScore: 91,
    deadline: "Jan 20, 2027",
    urgency: "Low",
    lookingFor: [],
    tags: ["Python", "Neo4j", "BioBERT", "FastAPI", "React"],
    milestones: [
      { name: "IRB Ethics Clearance", done: true },
      { name: "Graph Schema Definition", done: true },
      { name: "NLP Extraction Pipeline", done: true },
      { name: "Paper Draft Submission", done: false }
    ],
    members: [
      { id: "m_6", name: "Aaliyah Patel", role: "Lead Researcher", avatar: getInitialsAvatar("Aaliyah Patel") },
      { id: "m_7", name: "Elena Rostova", role: "Design Lead", avatar: getInitialsAvatar("Elena Rostova") },
    ]
  },
  {
    id: "proj_4",
    title: "Veritas — Anti-Hallucination Fact-Checking Engine",
    category: "AI & Cybersecurity",
    type: "Independent Startup",
    status: "Recruiting",
    summary: "A real-time citation verifier that cross-references generative AI answers against peer-reviewed journals and primary news wires.",
    teamLead: {
      name: "Sophia Lindqvist",
      avatar: getInitialsAvatar("Sophia Lindqvist"),
      role: "Product Lead"
    },
    membersCount: 2,
    maxMembers: 4,
    compatibilityScore: 85,
    deadline: "Dec 31, 2026",
    urgency: "Medium",
    lookingFor: ["Full-Stack Dev", "NLP Engineer"],
    tags: ["Next.js", "LangChain", "Vector DB", "Tailwind CSS", "TypeScript"],
    milestones: [
      { name: "Competitor Benchmark", done: true },
      { name: "Scraper & Embedding Index", done: false },
      { name: "Chrome Extension Prototype", done: false }
    ],
    members: [
      { id: "m_8", name: "Sophia Lindqvist", role: "Product Lead", avatar: getInitialsAvatar("Sophia Lindqvist") },
      { id: "m_9", name: "David O'Connor", role: "Backend Architect", avatar: getInitialsAvatar("David O'Connor") },
    ]
  }
];

export const COMPATIBILITY_DATA = {
  overallScore: 94,
  matchTier: "Exceptional Synergy",
  summary: "This team possesses an exceptionally balanced skill distribution with 0 critical functional overlaps and 100% core stack coverage.",
  radarData: [
    { subject: 'Frontend Dev', current: 95, benchmark: 80, fullMark: 100 },
    { subject: 'Backend & DB', current: 92, benchmark: 75, fullMark: 100 },
    { subject: 'UI/UX Design', current: 96, benchmark: 70, fullMark: 100 },
    { subject: 'System Arch', current: 88, benchmark: 65, fullMark: 100 },
    { subject: 'AI / ML Core', current: 85, benchmark: 60, fullMark: 100 },
    { subject: 'DevOps / Cloud', current: 78, benchmark: 70, fullMark: 100 },
  ],
  roleDistribution: [
    { role: "Frontend Engineering", percentage: 35, color: "#7C3AED", count: "1 Member (Alex)" },
    { role: "Backend & Systems", percentage: 30, color: "#2563EB", count: "1 Member (Marcus)" },
    { role: "UI/UX & Product Design", percentage: 25, color: "#10B981", count: "1 Member (Elena)" },
    { role: "AI / ML Specialization", percentage: 10, color: "#F59E0B", count: "Open Role (Target)" }
  ],
  availabilityMatrix: [
    { day: "Monday", alex: "18:00 - 21:00", marcus: "18:00 - 22:00", elena: "17:00 - 21:00", overlap: "18:00 - 21:00 (3h)" },
    { day: "Wednesday", alex: "18:00 - 21:00", marcus: "19:00 - 22:00", elena: "18:00 - 20:30", overlap: "19:00 - 20:30 (1.5h)" },
    { day: "Friday", alex: "16:00 - 20:00", marcus: "16:00 - 19:00", elena: "16:00 - 19:30", overlap: "16:00 - 19:00 (3h)" },
    { day: "Saturday", alex: "10:00 - 16:00", marcus: "11:00 - 17:00", elena: "10:00 - 15:00", overlap: "11:00 - 15:00 (4h Sprint)" },
  ],
  strengths: [
    { title: "No Role Duplication", desc: "Each member owns a distinct vertical (Frontend, Backend, Design), reducing conflict and decision paralysis." },
    { title: "Aligned Timezones & Schedules", desc: "All core members have 11.5 hours of weekly synchronous overlap during evenings and Saturday sprints." },
    { title: "Proven Track Record", desc: "Combined 19 shipped university & hackathon projects with average 4.9+ student peer rating." },
    { title: "Modern Shared Tech Stack", desc: "Proficiency in TypeScript, Git, Tailwind CSS, and REST/GraphQL across all members." }
  ],
  gaps: [
    { title: "DevOps & Production Monitoring", severity: "Low", recommendation: "Add Docker containerization or invite a cloud engineering contributor for final deployment." },
    { title: "Specialized ML Model Fine-Tuning", severity: "Medium", recommendation: "Currently matching with Aaliyah Patel (89% match) to lead ML architecture." }
  ]
};

export const WORKSPACE_DATA = {
  teamName: "NeuroPulse Team",
  projectTitle: "NeuroPulse — Real-Time Study Focus Coach",
  description: "AI-assisted attention trainer and active recall companion for university students.",
  progress: 68,
  daysLeft: 24,
  githubRepo: "github.com/orgs/neuropulse-ai/repo",
  announcements: [
    {
      id: "ann_1",
      author: "Alex Rivera",
      date: "Today at 2:30 PM",
      title: "Sprint 3 Review & Prototype Demo Scheduled",
      content: "Hey team! Saturday sprint at 11 AM will include our end-to-end integration test with Elena's high-fidelity Figma components."
    },
    {
      id: "ann_2",
      author: "Elena Rostova",
      date: "Yesterday",
      title: "Design System v2.1 Uploaded",
      content: "All button variants, tokenized Tailwind color palettes, and focus state illustrations are now ready in the Figma workspace."
    }
  ],
  kanbanColumns: [
    {
      id: "backlog",
      title: "Backlog",
      color: "bg-slate-100 text-slate-700",
      tasks: [
        { id: "task_1", title: "Offline IndexedDB sync engine", tag: "Backend", priority: "Low", assignee: "Marcus Vance", avatar: getInitialsAvatar("Marcus Vance"), comments: 2 },
        { id: "task_2", title: "Dark mode contrast audit (WCAG AAA)", tag: "Design", priority: "Low", assignee: "Elena Rostova", avatar: getInitialsAvatar("Elena Rostova"), comments: 1 },
      ]
    },
    {
      id: "todo",
      title: "To Do",
      color: "bg-blue-50 text-blue-700",
      tasks: [
        { id: "task_3", title: "Integrate vector search endpoint in FastAPI", tag: "AI / Backend", priority: "High", assignee: "Marcus Vance", avatar: getInitialsAvatar("Marcus Vance"), comments: 5 },
        { id: "task_4", title: "Build audio tone notification for break alerts", tag: "Frontend", priority: "Medium", assignee: "Alex Rivera", avatar: getInitialsAvatar("Alex Rivera"), comments: 3 },
      ]
    },
    {
      id: "inprogress",
      title: "In Progress",
      color: "bg-amber-50 text-amber-700",
      tasks: [
        { id: "task_5", title: "Interactive focus session timer with Recharts", tag: "Frontend", priority: "High", assignee: "Alex Rivera", avatar: getInitialsAvatar("Alex Rivera"), comments: 8 },
        { id: "task_6", title: "Onboarding questionnaire component & state", tag: "Design / UI", priority: "Medium", assignee: "Elena Rostova", avatar: getInitialsAvatar("Elena Rostova"), comments: 4 },
      ]
    },
    {
      id: "review",
      title: "In Review",
      color: "bg-purple-50 text-purple-700",
      tasks: [
        { id: "task_7", title: "PostgreSQL Prisma schema migration for user sessions", tag: "Database", priority: "Urgent", assignee: "Marcus Vance", avatar: getInitialsAvatar("Marcus Vance"), comments: 12 },
      ]
    },
    {
      id: "done",
      title: "Done",
      color: "bg-emerald-50 text-emerald-700",
      tasks: [
        { id: "task_8", title: "Initial Tailwind configuration & brand tokens", tag: "Foundation", priority: "High", assignee: "Alex Rivera", avatar: getInitialsAvatar("Alex Rivera"), comments: 3 },
        { id: "task_9", title: "Figma wireframe flows approved by professor", tag: "Design", priority: "High", assignee: "Elena Rostova", avatar: getInitialsAvatar("Elena Rostova"), comments: 6 },
      ]
    }
  ],
  deadlines: [
    { title: "Mid-Term Architecture Defense", date: "Nov 12, 2026", daysLeft: 10, type: "Academic" },
    { title: "Sprint 3 Feature Freeze", date: "Nov 18, 2026", daysLeft: 16, type: "Milestone" },
    { title: "Final Deliverable & Live Pitch", date: "Dec 15, 2026", daysLeft: 43, type: "Final Demo" }
  ]
};

export const NOTIFICATIONS_DATA = [
  {
    id: "notif_1",
    type: "invite",
    title: "Team Invitation Received",
    description: "Elena Rostova invited you to join 'NeuroPulse — Real-Time Study Focus Coach' as Lead Frontend.",
    time: "10 mins ago",
    read: false,
    avatar: getInitialsAvatar("User"),
    actions: true
  },
  {
    id: "notif_2",
    type: "match",
    title: "High Synergy Match Found (96%)",
    description: "Elena Rostova's skill profile matches 96% with your active project needs.",
    time: "2 hours ago",
    read: false,
    avatar: getInitialsAvatar("User"),
    actions: false
  },
  {
    id: "notif_3",
    type: "task",
    title: "Task Assigned to You",
    description: "Marcus Vance assigned 'Build audio tone notification for break alerts' to you.",
    time: "Yesterday",
    read: true,
    avatar: getInitialsAvatar("User"),
    actions: false
  },
  {
    id: "notif_4",
    type: "system",
    title: "University Domain Verified",
    description: "Your Stanford University (.edu) account credentials were automatically verified.",
    time: "3 days ago",
    read: true,
    avatar: getInitialsAvatar("User"),
    actions: false
  }
];

export const ADMIN_DATA = {
  metrics: {
    totalStudents: 14820,
    studentsGrowth: "+18.4% this month",
    activeTeams: 2940,
    teamsGrowth: "+12.1% this month",
    successfulMatchRate: 91.4,
    avgFormationDays: 3.2,
    projectCompletionRate: 88.6
  },
  monthlyGrowth: [
    { month: 'Jun', students: 5200, teams: 980 },
    { month: 'Jul', students: 6800, teams: 1320 },
    { month: 'Aug', students: 8900, teams: 1750 },
    { month: 'Sep', students: 11400, teams: 2280 },
    { month: 'Oct', students: 13500, teams: 2710 },
    { month: 'Nov', students: 14820, teams: 2940 },
  ],
  categoryStats: [
    { name: 'AI & Machine Learning', value: 38, color: '#7C3AED' },
    { name: 'Full-Stack Web/SaaS', value: 27, color: '#2563EB' },
    { name: 'Mobile Apps (iOS/Android)', value: 16, color: '#10B981' },
    { name: 'Hardware & IoT', value: 11, color: '#F59E0B' },
    { name: 'Game Dev & XR', value: 8, color: '#EC4899' },
  ],
  users: [
    { id: "usr_01", name: "Alex Rivera", email: "alex.rivera@stanford.edu", university: "Stanford University", major: "Computer Science", role: "Student Lead", teams: 2, status: "Active", joined: "Sep 2026" },
    { id: "usr_02", name: "Elena Rostova", email: "elena.r@berkeley.edu", university: "UC Berkeley", major: "Cognitive Science", role: "Student Member", teams: 2, status: "Active", joined: "Aug 2026" },
    { id: "usr_03", name: "Marcus Vance", email: "mvance@cmu.edu", university: "Carnegie Mellon", major: "Computer Systems", role: "Student Member", teams: 3, status: "Active", joined: "Jul 2026" },
    { id: "usr_04", name: "Aaliyah Patel", email: "a.patel@mit.edu", university: "MIT", major: "AI Systems", role: "Student Lead", teams: 1, status: "Active", joined: "Sep 2026" },
    { id: "usr_05", name: "Kenji Sato", email: "ksato@uw.edu", university: "Univ of Washington", major: "Informatics", role: "Student Lead", teams: 1, status: "Active", joined: "Oct 2026" },
    { id: "usr_06", name: "David O'Connor", email: "doconnor@gatech.edu", university: "Georgia Tech", major: "Cybersecurity", role: "Student Member", teams: 1, status: "Flagged Review", joined: "Oct 2026" },
    { id: "usr_07", name: "Sophia Lindqvist", email: "sophia.l@umich.edu", university: "Univ of Michigan", major: "IOE & Tech", role: "Student Lead", teams: 2, status: "Active", joined: "Sep 2026" },
  ],
  projects: [
    { id: "proj_1", title: "NeuroPulse AI Focus Coach", lead: "Alex Rivera", university: "Stanford University", category: "AI & Productivity", members: "3 / 4", status: "Active", health: "94%" },
    { id: "proj_2", title: "EcoTransit Campus Rideshare", lead: "Kenji Sato", university: "Univ of Washington", category: "Smart Mobility", members: "2 / 5", status: "Active", health: "88%" },
    { id: "proj_3", title: "MedSync Clinical Trials Match", lead: "Aaliyah Patel", university: "MIT", category: "HealthTech", members: "4 / 4", status: "Completed", health: "98%" },
    { id: "proj_4", title: "Veritas Fact-Checking Engine", lead: "Sophia Lindqvist", university: "Univ of Michigan", category: "Cybersecurity", members: "2 / 4", status: "Pending Verification", health: "85%" },
    { id: "proj_5", title: "Decentralized Course Syllabus Archive", lead: "Liam Kelly", university: "Cornell University", category: "EdTech", members: "1 / 4", status: "Archived", health: "62%" },
  ]
};

