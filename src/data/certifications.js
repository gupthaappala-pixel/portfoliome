import { FaJava, FaReact, FaDatabase, FaCloud, FaNodeJs, FaBriefcase } from 'react-icons/fa';
import { SiUdemy, SiJavascript } from 'react-icons/si';

export const CERTIFICATIONS_DATA = [
  {
    id: "cert-1",
    title: "Java",
    issuer: "HackerRank",
    date: "Verified",
    credentialId: "c8fc068f082a",
    credentialUrl: "https://www.hackerrank.com/certificates/c8fc068f082a",
    icon: FaJava,
    color: "#5382A1",
    skills: ["Java", "OOP", "Data Structures", "Problem Solving"]
  },
  {
    id: "cert-2",
    title: "Full Stack Web Development – MEAN, MERN, MongoDB",
    issuer: "Udemy",
    date: "Completed",
    credentialId: "UDEMY-MERN-MEAN",
    icon: SiUdemy,
    color: "#A435F0",
    skills: ["MEAN Stack", "MERN Stack", "MongoDB", "Express.js", "React.js", "Node.js"]
  },
  {
    id: "cert-3",
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    date: "Verified",
    credentialId: "40f5d912495c",
    credentialUrl: "https://www.hackerrank.com/certificates/40f5d912495c",
    icon: FaReact,
    color: "#61DAFB",
    skills: ["React.js", "JavaScript", "CSS3", "UI Architecture"]
  },
  {
    id: "cert-4",
    title: "JavaScript",
    issuer: "HackerRank",
    date: "Verified",
    credentialId: "288d28114371",
    credentialUrl: "https://www.hackerrank.com/certificates/288d28114371",
    icon: SiJavascript,
    color: "#F7DF1E",
    skills: ["JavaScript (ES6+)", "Async Programming", "DOM & Algorithms"]
  },
  {
    id: "cert-5",
    title: "Node (Basic)",
    issuer: "HackerRank",
    date: "Verified",
    credentialId: "590e4756e0ee",
    credentialUrl: "https://www.hackerrank.com/certificates/590e4756e0ee",
    icon: FaNodeJs,
    color: "#339933",
    skills: ["Node.js", "Event Loop", "REST APIs", "Backend Logic"]
  },
  {
    id: "cert-6",
    title: "Database Management Systems",
    issuer: "Udemy",
    date: "Verified",
    credentialId: "UC-f81f4ed3-386c-4ed2-9e99-9bcd5b7448d8",
    credentialUrl: "https://www.udemy.com/certificate/UC-f81f4ed3-386c-4ed2-9e99-9bcd5b7448d8/",
    icon: FaDatabase,
    color: "#4169E1",
    skills: ["DBMS", "SQL", "Normalization", "Indexing", "Transactions"]
  },
  {
    id: "cert-7",
    title: "AWS Simulation",
    issuer: "Forage",
    date: "Verified",
    credentialId: "FORAGE-AWS-SIM",
    credentialUrl: "https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_5uXRQZTpbAkdRwrPv_1733498732984_completion_certificate.pdf",
    icon: FaCloud,
    color: "#FF9900",
    skills: ["AWS Architecture", "Cloud Infrastructure", "Scalability"]
  },
  {
    id: "cert-8",
    title: "Accenture Developer and Technology Job Simulation",
    issuer: "Forage",
    date: "Verified",
    credentialId: "FORAGE-ACCENTURE",
    credentialUrl: "https://www.theforage.com/completion-certificates/ovyvuqqNRQKBjNxbj/3xnZEj9kfpoQKW885_ovyvuqqNRQKBjNxbj_5uXRQZTpbAkdRwrPv_1755873825856_completion_certificate.pdf",
    icon: FaBriefcase,
    color: "#A100FF",
    skills: ["SDLC", "Software Engineering", "Debugging", "Agile Delivery"]
  }
];

export const certifications = CERTIFICATIONS_DATA;
export default CERTIFICATIONS_DATA;
