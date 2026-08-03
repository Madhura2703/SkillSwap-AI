import Navbar from "../components/Navbar";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "../styles/ExchangeSkills.css";

function ExchangeSkills() {

  const navigate = useNavigate();
  const location = useLocation();

  const selectedSkill = location.state?.skill || "React.js";
  const selectedMentor = location.state?.mentor || {
    name: "Priya Sharma",
    role: "React Developer",
    rating: "⭐ 4.9 | 5 Years Experience",
    avatar: "👩‍💻"
  };

  const [mySkill, setMySkill] = useState(selectedSkill);
  const [learnSkill, setLearnSkill] = useState("");
  const [message, setMessage] = useState("");

  return (
    <>
      <Navbar />

      <section className="exchange-section">

        <div className="container">

          {/* Header */}

          <div className="exchange-header">

            <h2>🤝 Exchange Skills</h2>

            <p>
              Connect with your matched mentor and start your learning journey.
            </p>

          </div>

          {/* Mentor Card */}

          <div className="mentor-info">

            <div className="mentor-avatar">

              {selectedMentor.avatar}

            </div>

            <div>

              <h4>{selectedMentor.name}</h4>

              <p>{selectedMentor.role}</p>

              <span>{selectedMentor.rating}</span>

            </div>

          </div>

          {/* Exchange Form */}

          <div className="exchange-form">

            <div className="row">

              <div className="col-md-6">

                <label>Your Skill</label>

                <select
                  value={mySkill}
                  onChange={(e) => setMySkill(e.target.value)}
                >

                  <option>React.js</option>

                  <option>Java</option>

                  <option>Python</option>

                  <option>Node.js</option>

                  <option>Machine Learning</option>

                  <option>UI / UX Design</option>

                </select>

              </div>

              <div className="col-md-6">

                <label>Skill You Want to Learn</label>

                <select
                  value={learnSkill}
                  onChange={(e) => setLearnSkill(e.target.value)}
                >

                  <option value="">Select Skill</option>

                  <option>React.js</option>

                  <option>Java</option>

                  <option>Python</option>

                  <option>Node.js</option>

                  <option>Machine Learning</option>

                  <option>UI / UX Design</option>

                </select>

              </div>

            </div>

            <div className="mt-4">

              <label>Message</label>

              <textarea
                rows="5"
                placeholder="Write a message to your mentor..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

            </div>

            <div className="button-group">

              <button
                className="send-btn"
                onClick={() =>
                  navigate("/skill-session", {
                    state: {
                      skill: mySkill,
                      mentor: selectedMentor
                    }
                  })
                }
              >
                Send Request
              </button>

              <button
                className="cancel-btn"
                onClick={() => navigate("/aimatch")}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default ExchangeSkills;