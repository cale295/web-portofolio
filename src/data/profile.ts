/**
 * Single source of truth for all CV content shown on the site.
 * Edit this file to update the portfolio; nothing else needs to change.
 */

export const profile = {
  name: "Muhammad Vargas Cahyadhi",
  initials: "MVC",
  title: "Software Engineering Student & IT Enthusiast",
  location: "Tangerang, Banten, Indonesia",
  email: "vargascahyadi@gmail.com",
  phone: "081219939081",
  // International format of the phone number above, used for the tel: link.
  phoneHref: "+6281219939081",
  github: {
    username: "cale295",
    url: "https://github.com/cale295",
  },
  heroDescription:
    "Software Engineering student with hands-on experience in web application development, software testing, and technical documentation. Interested in building reliable digital solutions, solving technical problems, and continuously learning new technologies.",
  summary: [
    "Software Engineering student with hands-on experience in web application development—including frontend development with React.js—and a strong interest in software testing, quality assurance, and technical documentation.",
    "Familiar with React.js, Next.js, Laravel, Flutter, PostgreSQL, Git, and Postman, with practical experience in interface implementation, manual and API testing, bug reporting, data processing, and system documentation.",
    "Alongside software development, interested in IT operations, IT administration, and data management, bringing strong communication, attention to detail, teamwork, and problem-solving skills to support reliable digital workflows.",
  ],
  // Cv file the visitor downloads. Place the PDF at public/cv/<this file name>.
  cvFile: "Muhammad-Vargas-Cahyadhi-CV.pdf",
} as const;

export const highlights = [
  {
    label: "Software Engineering Student",
    detail: "Bachelor of Software Engineering",
  },
  {
    label: "Web & Frontend Development",
    detail: "Frontend Developer, Diskominfo Kota Tangerang",
  },
  {
    label: "Web & Mobile Stack",
    detail: "React.js, Laravel, Flutter, PostgreSQL",
  },
  {
    label: "QA, Documentation & IT Ops",
    detail: "Software testing, data processing, and IT administration",
  },
] as const;

export const skillCategories = [
  {
    title: "Frontend Development",
    items: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Mobile Development",
    items: ["Flutter", "Android Studio"],
  },
  {
    title: "Backend & Database",
    items: ["PHP", "Laravel", "PostgreSQL"],
  },
  {
    title: "Testing & Quality Assurance",
    items: ["Manual Testing", "API Testing", "Bug Reporting", "SQL Testing"],
  },
  {
    title: "Tools & Others",
    items: ["Git", "GitHub", "Postman", "Microsoft Office"],
  },
  {
    title: "Design",
    items: ["Figma", "Canva", "Adobe Photoshop"],
  },
] as const;

export const softSkills = [
  "Attention to Detail",
  "Communication",
  "Teamwork",
  "Problem Solving",
  "Time Management",
] as const;

export const experience = [
  {
    role: "Frontend Developer",
    company: "Dinas Komunikasi dan Informatika Kota Tangerang",
    period: "October 2025 – February 2026",
    responsibilities: [
      "Developed web interfaces using React.js, HTML, CSS, and JavaScript.",
      "Created reusable components and managed application state using React Hooks and Context API.",
      "Integrated frontend applications with RESTful APIs developed by the backend team using CodeIgniter 4.",
      "Collaborated with backend developers and UI/UX designers to implement new features and resolve bugs.",
      "Performed testing and debugging to ensure application compatibility, functionality, and performance.",
    ],
  },
] as const;

export const education = [
  {
    school: "Global Institute of Technology & Business",
    program: "Bachelor of Software Engineering",
    period: "2023 – Present",
  },
  {
    school: "SMKS Binong Permai",
    program: "Vocational High School – Multimedia",
    period: "2020 – 2023",
  },
] as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
