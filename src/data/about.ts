// src/data/about.ts

export interface AboutBio {
  text: string;
}

export interface ExperienceItem {
  role: string;
  timeframe: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  description?: string;
}

export interface InterestItem {
  name: string;
  icon: string;
  description: string;
}

export const ABOUT_BIO: AboutBio = {
  text:
    "I'm Eyosiyas Gezahegn a Full-Stack Developer, Mobile App Developer & UI Designer with 4 years of Software Engineering learning journey I got a strong theoretical foundation. Based in Ethiopia, I specializes in modern JavaScript/TypeScript ecosystems including React, Node.js, and Tailwind CSS.\n\nCurrently attending BSc in Software Engineering from Addis Ababa Science and Technology University, This let me combine academic foundations with hands-on experience delivering production-grade software. my approach centers on turning complex problems into simple, elegant solutions — prioritizing user experience, code quality, and performance at every layer.\n\n",
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Strugling to Get Chance",
    timeframe: "2023–Present",
    description:
      "I was applying for different with strong passion , and I got some internship opotunities",
    highlights: [
      "Built responsive web applications using React, TypeScript, and Tailwind CSS",
      "Designed and implemented RESTful APIs with Node.js and Express",
      "Managed project lifecycles from requirements gathering to deployment",
      "Achieved 95%+ client satisfaction rate through iterative feedback",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "BSc in Software Engineering",
    school: "Addis Ababa Science and Technology University",
    description:
      "Focused on software engineering, algorithms, and data structures.",
  },
];

export const INTERESTS: InterestItem[] = [
  {
    name: "Exploring facts / Dedication",
    icon: "Camera",
    description: "Digging out facts and understanding the nature",
  },
  {
    name: "Communication",
    icon: "Code2",
    description: "Listening to others and sharing my ideas",
  },
  {
    name: "Planning/ Scheduling the Future",
    icon: "PenTool",
    description: "Deciding the future path by by small pen",
  },
  {
    name: "Spritual Songs / Singing",
    icon: "Music",
    description: "Give time for my spritual life",
  },
];

export const ABOUT_TECH_IDS = [1, 2, 3, 4, 5, 6, 7, 9, 11, 12] as const;
