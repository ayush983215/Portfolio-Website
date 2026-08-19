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
                <h4>AI & LLM Systems Evaluation Intern</h4>
                <h5>Caudal AI Labs</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Built and validated hard-difficulty coding tasks for Terminal-Bench 2.0 (AI agent evaluation benchmark) using Docker, Python, TypeScript, and Java. Designed isolated task sandboxes, oracle solutions, and automated pytest verifiers with multi-stage quality and flakiness validation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Developer</h4>
                <h5>Araxys</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed and integrated backend microservices and REST APIs enabling reliable telemetry exchange across aerospace and defence modules, including the Samridh fighter-pilot helmet, Kraken-V, and Connected Airspace systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical HR & Screener</h4>
                <h5>Newton School of Technology</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Guided 100+ technical candidate screenings, resume shortlisting, and problem-solving coding assessments. Built structured candidate evaluation databases for engineering roles.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development Intern</h4>
                <h5>CueMath</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Tested and debugged responsive frontend UI components across devices. Built dynamic backend URL routing, request handling, and templating with Flask.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
