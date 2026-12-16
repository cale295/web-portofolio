/**
 * Single source of truth for all CV content shown on the site.
 * Edit this file to update the portfolio; nothing else needs to change.
 */

export const profile = {
  name: "Muhammad Vargas Cahyahdi",
  initials: "MVC",
  title: "Software Engineering Student & Frontend Developer",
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
    "I build web and mobile applications with a focus on clean interfaces, with hands-on frontend experience in React.js and a growing interest in UI/UX and software quality assurance.",
  summary: [
    "Software Engineering student with experience in web application development and an interest in UI/UX and Quality Assurance.",
    "Familiar with React.js, Laravel, Flutter, PostgreSQL, Git, and Postman, with hands-on experience in interface implementation, application testing, data processing, and documentation.",
    "Strong communication, teamwork, attention to detail, and problem-solving skills that support work in a dynamic environment.",
  ],
  // Cv file the visitor downloads. Place the PDF at public/cv/<this file name>.
  cvFile: "Muhammad-Vargas-Cahyahdi-CV.pdf",
} as const;

export const highlights = [
  {
    label: "Software Engineering Student",
    detail: "Bachelor of Informatics Engineering",
  },
  {
    label: "Frontend Development Experience",
    detail: "Frontend Developer, Diskominfo Kota Tangerang",
  },
  {
    label: "Web & Mobile Development",
    detail: "React.js, Laravel, Flutter",
  },
  {
    label: "UI/UX and Quality Assurance Interest",
    detail: "Interface implementation and application testing",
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
    program: "Bachelor of Informatics Engineering",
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
