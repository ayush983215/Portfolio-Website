import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowOutward } from "react-icons/md";

interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  image?: string;
  link: string;
  grantOrAward?: string;
}

const projects: Project[] = [
  {
    id: "samridh",
    number: "01",
    title: "Samridh: AI Fighter Pilot Helmet",
    category: "Defence & Avionics",
    description:
      "Designed a high-precision AI-powered helmet for fighter pilots enabling 360° battlefield situational awareness. Authored 3 research papers and drafted a patent for the system.",
    tools: ["PyTorch", "TensorFlow", "CNNs", "ESP32", "n8n", "Telemetry"],
    grantOrAward: "Awarded ₹15 Lakh MSME Grant under Ministry of Defence",
    image: "/images/projects/samridh_helmet.jpg",
    link: "https://github.com/ayush983215",
  },
  {
    id: "bharatfarms",
    number: "02",
    title: "BharatFarms: Satellite AI Platform",
    category: "AgriTech & Deep Learning",
    description:
      "Engineered an end-to-end AI crop intelligence platform utilizing multispectral satellite data for crop yield prediction, disease detection, soil moisture analysis, and crop recommendations.",
    tools: ["PyTorch", "Scikit-Learn", "CNNs", "XGBoost", "SVR", "Flask", "Django"],
    grantOrAward: "Won 3rd Prize at SRISHTI Innovation Challenge",
    image: "/images/projects/bharatfarms.png",
    link: "https://github.com/ayush983215",
  },
  {
    id: "biorythm",
    number: "03",
    title: "BioRythm: Portable ECG & Vitals Monitor",
    category: "MedTech & Embedded IoT",
    description:
      "Developed a portable, low-cost medical device that continuously monitors patient Blood Pressure, SpO2 levels, and real-time ECG waveforms as a compact replacement for bulky ECG machines.",
    tools: ["ESP32", "AD8232 (ECG)", "MAX30102", "MPU6500", "Python", "MongoDB", "REST APIs"],
    grantOrAward: "Design Patent Filed",
    image: "/images/projects/biorythm.jpg",
    link: "https://github.com/ayush983215",
  },
];

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <div className="work-list">
          {projects.map((project) => (
            <div className="work-card" key={project.id}>
              <div className="work-card-info">
                <div className="work-card-header">
                  <span className="work-card-number">{project.number}</span>
                  <span className="work-card-category">{project.category}</span>
                </div>
                <h3 className="work-card-title">{project.title}</h3>
                {project.grantOrAward && (
                  <div className="work-card-badge">{project.grantOrAward}</div>
                )}
                <p className="work-card-description">{project.description}</p>
                <div className="work-card-tools">
                  {project.tools.map((tool, idx) => (
                    <span className="work-tool-tag" key={idx}>
                      {tool}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-card-btn"
                  data-cursor="disable"
                >
                  <span>View Project Details</span>
                  <MdArrowOutward />
                </a>
              </div>
              <div className="work-card-visual">
                <WorkImage
                  image={project.image}
                  alt={project.title}
                  link={project.link}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
