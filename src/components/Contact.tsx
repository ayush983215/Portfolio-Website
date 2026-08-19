import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:pundhir.ayush9@gmail.com" data-cursor="disable">
                pundhir.ayush9@gmail.com
              </a>
            </p>
            <p style={{ marginTop: "-10px", fontSize: "14px", opacity: 0.75 }}>
              <a href="mailto:aypu23ainds@cmrit.ac.in" data-cursor="disable">
                aypu23ainds@cmrit.ac.in
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+919108335167" data-cursor="disable">
                +91 9108335167
              </a>
            </p>
            <h4>Location</h4>
            <p style={{ color: "#adacac", fontSize: "14px", marginTop: "5px" }}>
              Bengaluru, Karnataka, India
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/ayush983215"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/ayush-pundhir-96387b2b6/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://leetcode.com/u/5HnP26okIz/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LeetCode <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Ayush Pundhir</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
