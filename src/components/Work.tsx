import "./styles/Work.css";
import { MdArrowOutward } from "react-icons/md";

const techStack = [
  "Java",
  "Spring Boot",
  "React",
  "MySQL",
  "Spring Security",
  "JWT",
  "BCrypt",
  "Spring AI",
  "LLM APIs",
  "RAG",
  "Docker",
  "AWS",
];

const highlights = [
  "Developing a healthcare platform integrating hospital appointment booking, doctor search & ranking, and centralized digital medical records.",
  "Designing AI-powered doctor recommendations and a healthcare chatbot using Spring AI/LLM APIs and Retrieval-Augmented Generation (RAG) for symptom-based guidance and doctor-reviewed preliminary prescription suggestions.",
  "Building secure authentication and role-based access using Spring Security, JWT, and BCrypt, with MySQL for structured patient, appointment, prescription, and health-tracking data.",
  "Planning interactive health-tracking dashboards with React charts and cloud deployment using Docker and AWS.",
];

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          <div className="work-box">
            {/* ── Left: info ── */}
            <div className="work-info">
              <div className="work-title">
                <h3>01</h3>
                <div>
                  <h4>MediAssist</h4>
                  <p>AI-Powered Healthcare Management Platform</p>
                </div>
              </div>

              {/* Tech stack tags */}
              <div className="work-tags">
                {techStack.map((t) => (
                  <span key={t} className="work-tag">{t}</span>
                ))}
              </div>

              {/* Bullet highlights */}
              <ul className="work-highlights">
                {highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              {/* GitHub link */}
              <a
                className="work-cta"
                href="https://github.com/manthan142005"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                View on GitHub <MdArrowOutward />
              </a>
            </div>

            {/* ── Right: image ── */}
            <div className="work-image">
              <div className="work-image-in">
                <img src="/images/mediassist.jpg" alt="MediAssist" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
