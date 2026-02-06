import { FaReact, FaNodeJs, FaPython, FaGitAlt } from "react-icons/fa";
import {
    SiNextdotjs,
    SiTailwindcss,
    SiMongodb,
    SiExpress,
    SiFirebase,
    SiJavascript,
    SiTypescript,
    SiLinux,
} from "react-icons/si";

export const SKILL_GROUPS = [
    {
        title: "Frontend",
        skills: [
            { icon: <FaReact />, name: "React" },
            { icon: <SiNextdotjs />, name: "Next.js" },
            { icon: <SiTailwindcss />, name: "Tailwind CSS" },
            { icon: <SiJavascript />, name: "JavaScript" },
            { icon: <SiTypescript />, name: "TypeScript" },
        ],
    },
    {
        title: "Backend",
        skills: [
            { icon: <FaNodeJs />, name: "Node.js" },
            { icon: <SiExpress />, name: "Express" },
            { icon: <SiMongodb />, name: "MongoDB" },
            { icon: <SiFirebase />, name: "Firebase" },
        ],
    },
    {
        title: "AI & Tools",
        skills: [
            { icon: <FaPython />, name: "Python" },
            { icon: <FaGitAlt />, name: "Git & GitHub" },
            { icon: <SiLinux />, name: "Linux" },
        ],
    },
];