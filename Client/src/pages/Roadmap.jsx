import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Roadmap.css";
import { useEffect } from "react";
import axios from "axios";

function Roadmap() {

  const navigate = useNavigate();
  const location = useLocation();

  const selectedSkill = location.state?.skill || "React.js";
  const loggedUser = JSON.parse(localStorage.getItem("user"));

useEffect(() => {

  if (!loggedUser) return;

  axios
    .put(
      `http://localhost:5000/api/profile/${loggedUser._id}/learning-skill`,
      {
        skill: selectedSkill,
      }
    )
    .then((res) => {
      console.log(res.data.message);
    })
    .catch((err) => {
      console.log(err);
    });

}, [selectedSkill]);
   const user = JSON.parse(localStorage.getItem("user"));

useEffect(() => {

  if (user) {

    axios.put(
      `http://localhost:5000/api/users/${user._id}/learning-skill`,
      {
        skill: selectedSkill
      }
    )
    .then((res) => {
      console.log(res.data.message);
    })
    .catch((err) => {
      console.log(err);
    });

  }

}, [selectedSkill]);
  const roadmaps = {

    "React.js": {
      title: "React Development Roadmap",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React Basics",
        "Components",
        "Hooks",
        "React Router",
        "Redux",
        "Project"
      ]
    },

    "Java": {
      title: "Java Full Stack Roadmap",
      skills: [
        "C Basics",
        "Java",
        "OOP",
        "Collections",
        "JDBC",
        "Servlet",
        "Spring Boot",
        "SQL",
        "Project"
      ]
    },

    "Python": {
      title: "Python Full Stack Roadmap",
      skills: [
        "Python Basics",
        "Functions",
        "OOP",
        "Django",
        "REST API",
        "SQL",
        "Git",
        "Project"
      ]
    },

    "Node.js": {
      title: "Node.js Backend Roadmap",
      skills: [
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "JWT",
        "Project"
      ]
    },

    "Machine Learning": {
      title: "Machine Learning Roadmap",
      skills: [
        "Python",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Machine Learning",
        "TensorFlow",
        "Project"
      ]
    },

    "UI / UX Design": {
      title: "UI / UX Design Roadmap",
      skills: [
        "Design Principles",
        "Figma",
        "Wireframes",
        "Prototype",
        "User Research",
        "Portfolio"
      ]
    }

  };

  const roadmap =
    roadmaps[selectedSkill] || roadmaps["React.js"];

  return (
    <>
      <Navbar />

      <section className="roadmap-section">

        <div className="container">

          <div className="roadmap-header">

            <h2>{roadmap.title}</h2>

            <p>
              Follow this AI-generated roadmap to master {selectedSkill}.
            </p>

          </div>

          <div className="roadmap-card">

            <div className="roadmap-flow">

              {roadmap.skills.map((item, index) => (

                <div key={index} className="flow-item">

                  <div className="skill-box">

                    {item}

                  </div>

                  {index !== roadmap.skills.length - 1 && (

                    <div className="arrow">

                      ➜

                    </div>

                  )}

                </div>

              ))}

            </div>

            <div className="roadmap-footer">

              <button
                className="start-btn"
                onClick={() =>
  navigate("/aimatch", {
    state: { skill: selectedSkill }
  })
}
              >
                Continue to AI Match
              </button>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Roadmap;