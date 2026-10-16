import { useState } from "react";
import "./styles/TechStack.css";
import { IconType } from "react-icons";
import {
  FaJava,
  FaPython,
  FaReact,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaLinux,
  FaUsers,
} from "react-icons/fa6";
import {
  SiSpringboot,
  SiMysql,
  SiFastapi,
  SiTailwindcss,
  SiSpringsecurity,
  SiKubernetes,
  SiPostman,
  SiDbeaver,
  SiIntellijidea,
  SiOpenai,
  SiJsonwebtokens,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  TbApi,
  TbDatabaseSearch,
  TbBulb,
  TbMessages,
  TbArrowsExchange,
} from "react-icons/tb";

interface Skill {
  name: string;
  category: "Languages" | "Frameworks" | "Databases" | "Tools & Cloud" | "AI & Architecture" | "Soft Skills";
  icon: IconType;
  color: string;
}

const allSkills: Skill[] = [
  // Programming Languages
  { name: "Java", category: "Languages", icon: FaJava, color: "#f89820" },
  { name: "Python", category: "Languages", icon: FaPython, color: "#3776ab" },

  // Frameworks & Libraries
  { name: "Spring Boot", category: "Frameworks", icon: SiSpringboot, color: "#6db33f" },
  { name: "React", category: "Frameworks", icon: FaReact, color: "#61dafb" },
  { name: "FastAPI", category: "Frameworks", icon: SiFastapi, color: "#009688" },
  { name: "Tailwind CSS", category: "Frameworks", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Spring Security", category: "Frameworks", icon: SiSpringsecurity, color: "#6db33f" },

  // Databases
  { name: "MySQL", category: "Databases", icon: SiMysql, color: "#4479a1" },

  // Tools & Cloud
  { name: "AWS Cloud", category: "Tools & Cloud", icon: FaAws, color: "#ff9900" },
  { name: "Docker", category: "Tools & Cloud", icon: FaDocker, color: "#2496ed" },
  { name: "Kubernetes", category: "Tools & Cloud", icon: SiKubernetes, color: "#326ce5" },
  { name: "Git", category: "Tools & Cloud", icon: FaGitAlt, color: "#f05032" },
  { name: "GitHub", category: "Tools & Cloud", icon: FaGithub, color: "#ffffff" },
  { name: "Postman", category: "Tools & Cloud", icon: SiPostman, color: "#ff6c37" },
  { name: "VS Code", category: "Tools & Cloud", icon: VscVscode, color: "#007acc" },
  { name: "IntelliJ IDEA", category: "Tools & Cloud", icon: SiIntellijidea, color: "#fe315d" },
  { name: "DBeaver", category: "Tools & Cloud", icon: SiDbeaver, color: "#a57754" },
  { name: "Linux", category: "Tools & Cloud", icon: FaLinux, color: "#fcc624" },

  // AI & Architecture
  { name: "Spring AI / LLMs", category: "AI & Architecture", icon: SiOpenai, color: "#10a37f" },
  { name: "RAG", category: "AI & Architecture", icon: TbDatabaseSearch, color: "#c2a4ff" },
  { name: "RESTful APIs", category: "AI & Architecture", icon: TbApi, color: "#61dafb" },
  { name: "JWT & BCrypt", category: "AI & Architecture", icon: SiJsonwebtokens, color: "#d63aff" },

  // Soft Skills
  { name: "Problem Solving", category: "Soft Skills", icon: TbBulb, color: "#ffd166" },
  { name: "Leadership", category: "Soft Skills", icon: FaUsers, color: "#06d6a0" },
  { name: "Adaptability", category: "Soft Skills", icon: TbArrowsExchange, color: "#118ab2" },
  { name: "Communication", category: "Soft Skills", icon: TbMessages, color: "#ef476f" },
];

const categories = [
  "All",
  "Languages",
  "Frameworks",
  "Databases",
  "Tools & Cloud",
  "AI & Architecture",
  "Soft Skills",
] as const;

type FilterCategory = (typeof categories)[number];

const TechStack = () => {
  const [activeTab, setActiveTab] = useState<FilterCategory>("All");

  const filteredSkills =
    activeTab === "All"
      ? allSkills
      : allSkills.filter((s) => s.category === activeTab);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div className="techstack-section section-container" id="techstack">
      <div className="techstack-header">
        <h2>
          My <span>Techstack</span>
        </h2>
        <p className="techstack-subtitle">
          Technologies, frameworks, databases, and engineering tools derived from my hands-on full-stack development and projects.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="tech-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tech-tab-btn ${activeTab === cat ? "active" : ""}`}
            onClick={() => setActiveTab(cat)}
            type="button"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="tech-grid">
        {filteredSkills.map((skill) => {
          const Icon = skill.icon;
          return (
            <div
              key={skill.name}
              className="tech-card"
              onMouseMove={handleMouseMove}
              style={
                {
                  "--icon-glow": skill.color,
                } as React.CSSProperties
              }
            >
              <div
                className="tech-icon-wrap"
                style={{
                  color: skill.color,
                }}
              >
                <Icon />
              </div>
              <div className="tech-details">
                <span className="tech-name">{skill.name}</span>
                <span className="tech-category-tag">{skill.category}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TechStack;
