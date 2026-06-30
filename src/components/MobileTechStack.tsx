import "./styles/MobileTechStack.css";

const MobileTechStack = () => {
  const techs = [
    { name: "React.js", img: "/images/react2.webp" },
    { name: "Next.js", img: "/images/next2.webp" },
    { name: "Node.js", img: "/images/node2.webp" },
    { name: "Express.js", img: "/images/express.webp" },
    { name: "MongoDB", img: "/images/mongo.webp" },
    { name: "MySQL", img: "/images/mysql.webp" },
    { name: "TypeScript", img: "/images/typescript.webp" },
    { name: "JavaScript", img: "/images/javascript.webp" },
  ];

  return (
    <div className="techstack-mobile section-container" id="techstack-mobile">
      <h2>My Techstack</h2>
      <div className="tech-grid-mobile">
        {techs.map((tech) => (
          <div className="tech-card-mobile" key={tech.name}>
            <img src={tech.img} alt={tech.name} />
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileTechStack;
