export type CareerRole = {
  slug: string;
  title: string;
  department: string;
  type: "Full-time" | "Internship";
  level: string;
  experience: string;
  location: string;
  description: string;
  highlights: string[];
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  whyOjas: string[];
};

export const careerRoles: CareerRole[] = [
  {
    slug: "ui-ux-designer", title: "UI/UX Designer", department: "Design", type: "Full-time", level: "Mid-level", experience: "2–4 years", location: "Kathmandu, Nepal",
    description: "Own user flows and turn complex requirements into polished, intuitive experiences. You’ll collaborate with developers and clients to create accessible digital products that feel clear and considered.",
    highlights: ["Shape real client experiences", "Work closely with developers", "Help evolve our design system"],
    responsibilities: ["Plan user journeys, wireframes and interactive prototypes.", "Design responsive web and mobile interfaces in Figma.", "Maintain design systems and collaborate with developers.", "Present design decisions and refine work from feedback."],
    requirements: ["Around 2–4 years of relevant design experience.", "Strong Figma, typography, layout and prototyping skills.", "Understanding of responsive design and accessibility.", "A portfolio showing your process and design decisions."],
    skills: ["Figma", "UI design", "User flows", "Prototyping", "Design systems", "Accessibility"],
    whyOjas: ["Ownership of real client and studio projects.", "Regular feedback and collaboration with developers.", "Room to shape design processes and grow your craft."]
  },
  {
    slug: "frontend-developer", title: "Frontend Developer", department: "Engineering", type: "Full-time", level: "Junior", experience: "0–2 years", location: "Kathmandu, Nepal",
    description: "Build fast, accessible interfaces with React and Next.js. You’ll work with a small team to plan, develop and improve digital experiences for real users.",
    highlights: ["Build responsive web applications", "Work across React, Node.js and APIs", "Collaborate on practical product work"],
    responsibilities: ["Build responsive pages and reusable React components.", "Integrate REST APIs and work with designers on implementation.", "Fix bugs, test across devices and improve application quality.", "Use Git and participate in code reviews."],
    requirements: ["Working knowledge of HTML, CSS, JavaScript and React.", "Basic familiarity with Next.js, Git and REST APIs.", "Comfort with responsive design and debugging.", "A portfolio, GitHub profile or projects you can explain."],
    skills: ["React", "Next.js", "JavaScript", "REST APIs", "Git", "Responsive design"],
    whyOjas: ["Guidance from experienced developers and regular code reviews.", "Practical work on live projects and a supportive learning environment.", "Opportunities to develop full-stack skills over time."]
  },
  {
    slug: "digital-marketing-associate", title: "Digital Marketing Associate", department: "Growth", type: "Internship", level: "Intern", experience: "Students and recent graduates", location: "Kathmandu, Nepal",
    description: "Help plan content and campaigns that connect brands with the right audience. Learn by contributing to real studio projects and measuring what works.",
    highlights: ["Learn through real campaigns", "Build practical marketing skills", "Get feedback and mentorship"],
    responsibilities: ["Assist with social media calendars, captions and content planning.", "Research audiences, trends and competitor activity.", "Support campaign setup and track basic performance.", "Prepare simple reports and suggest content ideas."],
    requirements: ["Interest in digital marketing, communications or creative work.", "Clear writing and familiarity with social platforms.", "Curiosity about Canva, analytics and advertising tools.", "Sample content is helpful but not required."],
    skills: ["Content planning", "Social media", "Canva", "Research", "Analytics basics"],
    whyOjas: ["Mentorship, practical tasks and feedback on your work.", "Exposure to real campaigns, content planning and reporting.", "A chance to build a portfolio and receive an internship certificate on successful completion."]
  },
  {
    slug: "senior-full-stack-developer", title: "Senior Full-Stack Developer", department: "Engineering", type: "Full-time", level: "Senior", experience: "4+ years", location: "Kathmandu, Nepal",
    description: "Lead delivery across frontend and backend, from architecture to production. Help us build dependable digital products and raise the quality of how we work.",
    highlights: ["Lead product delivery end to end", "Shape engineering standards", "Mentor and support the team"],
    responsibilities: ["Lead technical design and delivery of full-stack features.", "Build and maintain APIs, data models and modern frontend applications.", "Review code, mentor teammates and improve engineering practices.", "Own quality, security, performance and production readiness."],
    requirements: ["4+ years delivering production web applications.", "Strong React or Next.js, Node.js, database and deployment experience.", "Experience with architecture, API design, testing and security.", "Clear communication and a track record of technical ownership."],
    skills: ["React", "Next.js", "Node.js", "PostgreSQL", "API design", "Deployment"],
    whyOjas: ["Technical ownership and influence over engineering standards.", "Direct collaboration with design and business stakeholders.", "Opportunity to mentor developers and shape the studio’s technical direction."]
  }
];
