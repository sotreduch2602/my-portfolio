import project1 from "../assets/project1.webp";
import project2 from "../assets/project2.webp";
import personImage from "../assets/testimonial.webp";
import sneaker1 from "../assets/3DModel/Sneaker1-snapshot.jpg";
import sneaker2 from "../assets/3DModel/Sneaker2-snapshot.jpg";
import sneaker3 from "../assets/3DModel/Sneaker3-snapshot.jpg";
import sneaker4 from "../assets/3DModel/Sneaker4-snapshot.jpg";
import sneaker5 from "../assets/3DModel/Sneaker5-snapshot.jpg";
import sneaker6 from "../assets/3DModel/Sneaker6-snapshot.jpg";

import {
  RiHtml5Line,
  RiCss3Line,
  RiJavascriptLine,
  RiReactjsLine,
} from "@remixicon/react";
import { RiDatabaseLine, RiCodeSSlashLine } from "@remixicon/react";

export const NAVIGATION_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "3D Projects", href: "#dprojects" },
  { label: "Skills", href: "#skills" },
  { label: "Work Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "Nguyen Le Nguyen",
  role: "Full Stack Developer",
  subheading:
    "Dedicated Full Stack Developer with over 2 years of experience in database management, frontend technologies (HTML/CSS/JavaScript, React). Seeking to leverage my technical skills and knowledge in a collaborative team environment to deliver high-quality project outcomes.",
};

export const PROJECTS = [
  {
    id: 1,
    title: "Techshop Project",
    description:
      "A full-featured e-commerce website built with React and Node.js. It includes user authentication, product management, and an integrated payment gateway.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    imgSrc: project1,
    link: "https://tinyurl.com/3kfj9yn7",
  },
  {
    id: 2,
    title: "Social Media App",
    description:
      "A real-time social media app with chat, notifications, and a customizable profile page. Built with React, Firebase, and Redux for state management.",
    techStack: ["HTML", "CSS", "JS", "Blade", "PHP"],
    imgSrc: project2,
    link: "https://github.com/sotreduch2602/booking_motels_laravel_final",
  },
];

export const DPROJECTS = [
  {
    id: 1,
    title: "SNEAKER 1",
    description: "Sporty sneaker with optimized topology for smooth rendering.",
    techStack: ["Maya", "Substance Painter", "Zbrush", "Marmoset"],
    imgSrc: sneaker1,
    link: "https://go.echo3d.co/6QKg",
  },
  {
    id: 2,
    title: "SNEAKER 2",
    description: "Detailed 3D sneaker model with realistic textures.",
    techStack: ["Maya", "Substance Painter", "Zbrush", "Marmoset"],
    imgSrc: sneaker2,
    link: "https://go.echo3d.co/odXx",
  },
  {
    id: 3,
    title: "SNEAKER 3",
    description: "Casual sneaker model with realistic material finishes.",
    techStack: ["Maya", "Substance Painter", "Zbrush", "Marmoset"],
    imgSrc: sneaker3,
    link: "https://go.echo3d.co/W7kD",
  },
  {
    id: 4,
    title: "SNEAKER 4",
    description: "Classic design with clean lines and high-quality textures.",
    techStack: ["Maya", "Substance Painter", "Zbrush", "Marmoset"],
    imgSrc: sneaker4,
    link: "https://go.echo3d.co/b9iX",
  },
  {
    id: 5,
    title: "SNEAKER 5",
    description: "High-performance sneaker optimized for 3D applications.",
    techStack: ["Maya", "Substance Painter", "Zbrush", "Marmoset"],
    imgSrc: sneaker5,
    link: "https://go.echo3d.co/PHUq",
  },
  {
    id: 6,
    title: "SNEAKER 6",
    description: "Modern sneaker with detailed mesh and color variants.",
    techStack: ["Maya", "Substance Painter", "Zbrush", "Marmoset"],
    imgSrc: sneaker6,
    link: "https://go.echo3d.co/Kr22",
  },
];

export const SKILLS = [
  {
    name: "HTML5",
    icon: <RiHtml5Line className="text-orange-600" />,
  },
  {
    name: "CSS3",
    icon: <RiCss3Line className="text-blue-500" />,
  },
  {
    name: "JavaScript",
    icon: <RiJavascriptLine className="text-yellow-500" />,
  },
  {
    name: "React",
    icon: <RiReactjsLine className="text-blue-400" />,
  },

  {
    name: "SQL DBMS",
    icon: <RiDatabaseLine className="text-green-600" />,
  },
  {
    name: "Tailwind CSS",
    icon: <RiCodeSSlashLine className="text-teal-400" />,
  },
  {
    name: "Zbrush",
    icon: (
      <img
        src="https://images.seeklogo.com/logo-png/15/1/zbrush-logo-png_seeklogo-155828.png"
        className="text-pink-400"
        style={{ width: "24px" }}
      />
    ),
  },
  {
    name: "Substance Painter",
    icon: (
      <img
        src="https://images.seeklogo.com/logo-png/44/1/substance-painter-logo-png_seeklogo-440135.png"
        className="text-pink-400"
        style={{ width: "24px" }}
      />
    ),
  },
  {
    name: "Maya",
    icon: (
      <img
        src="https://images.seeklogo.com/logo-png/30/1/autodesk-maya-logo-png_seeklogo-308077.png"
        className="text-pink-400"
        style={{ width: "24px" }}
      />
    ),
  },
];

export const EXPERIENCES = [
  {
    yearRange: "2023 - Present",
    role: "Senior Full Stack Developer",
    company: "Google Inc.",
    description:
      "Led a team in developing and maintaining web applications using JavaScript, React.js, and Node.js. Implemented RESTful APIs and integrated with MongoDB databases. Collaborated with stakeholders to define project requirements and timelines.",
    techStack: ["Javascript", "React.js", "Next.js", "MongoDB"],
  },
  {
    yearRange: "2022 - 2023",
    role: "Frontend Developer",
    company: "Adobe",
    description:
      "Designed and developed user interfaces for web applications using Next.js and React. Worked closely with backend developers to integrate frontend components with Node.js APIs. Implemented responsive designs and optimized frontend performance.",
    techStack: ["HTML", "CSS", "Vue.js", "MySQL"],
  },
  {
    yearRange: "2021 - 2022",
    role: "Full Stack Developer",
    company: "Facebook",
    description:
      "Developed and maintained web applications using JavaScript, React.js, and Node.js. Designed and implemented RESTful APIs for data communication. Collaborated with cross-functional teams to deliver high-quality software products on schedule.",
    techStack: ["Python", "Svelte", "Three.js", "Postgres"],
  },
  {
    yearRange: "2020 - 2021",
    role: "Software Engineer",
    company: "PayPal",
    description:
      "Contributed to the development of web applications using JavaScript, React.js, and Node.js. Managed databases and implemented data storage solutions using MongoDB. Worked closely with product managers to prioritize features and enhancements.",
    techStack: ["Ruby", "Rails", "PHP", "SQLite"],
  },
];

export const EDUCATION = [
  {
    id: 1,
    degree: "Bachelor of Science in Computer Science",
    institution: "Stanford University",
    duration: "2012 - 2016",
    description:
      "Graduated with honors in Computer Science, focusing on algorithms, data structures, and web development. Completed a capstone project on scalable cloud architectures.",
  },
  {
    id: 2,
    degree: "Master of Science in Software Engineering",
    institution: "MIT",
    duration: "2016 - 2018",
    description:
      "Focused on advanced software engineering concepts, system design, and AI technologies. Completed a thesis on machine learning applications in real-time data processing.",
  },
  {
    id: 3,
    degree: "Certified React Developer",
    institution: "Udacity Nanodegree",
    duration: "2019",
    description:
      "Earned a certification in advanced React.js development, including hooks, context API, and performance optimization.",
  },
];

export const TESTIMONIAL = {
  name: "Sarah Doe",
  title: "CEO, TechCorp",
  quote:
    "Working with David was a game-changer. His expertise in full-stack development helped us scale our product with ease. His attention to detail and passion for quality are unmatched.",
  image: personImage,
};
