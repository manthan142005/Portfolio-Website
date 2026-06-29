import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Intern</h4>
                <h5>TechnoHacks Solutions</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Developed responsive and scalable full-stack web applications using the MERN stack. Designed and implemented RESTful APIs, and integrated third-party APIs to enhance application functionality.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AWS Academy Graduate</h4>
                <h5>Cloud Architecting</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed comprehensive cloud training focused on AWS architecture, covering services like EC2, S3, RDS, IAM, and VPC networking to design robust and scalable cloud solutions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>J.P. Morgan Forage</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed J.P. Morgan's Software Engineering Job Simulation, working on engineering tasks such as codebase analysis, system debugging, and financial data stream visualization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
