import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/SessionPlanner.css";

function SessionPlanner() {

  const navigate = useNavigate();
  const location = useLocation();

  const selectedSkill = location.state?.skill || "";
  const selectedLearner = location.state?.learner || "";

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("60 Minutes");
  const [level, setLevel] = useState("Beginner");
  const [maxLearners, setMaxLearners] = useState("20");
  const [description, setDescription] = useState("");

  return (
    <>
      <Navbar />

      <section className="planner-section">

        <div className="container">

          <div className="planner-header">

            <h2>📅 Session Planner</h2>

            <p>
              Schedule your mentoring session for the selected learner.
            </p>

          </div>

          <div className="planner-card">

                      <div className="row g-4">

              <div className="col-md-6">

                <label>Session Title</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter session title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

              </div>

              <div className="col-md-6">

                <label>Skill</label>

                <input
                  type="text"
                  className="form-control"
                  value={selectedSkill}
                  readOnly
                />

              </div>

              <div className="col-md-6">

                <label>Learner</label>

                <input
                  type="text"
                  className="form-control"
                  value={selectedLearner}
                  readOnly
                />

              </div>

              <div className="col-md-6">

                <label>Date</label>

                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />

              </div>

              <div className="col-md-6">

                <label>Time</label>

                <input
                  type="time"
                  className="form-control"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />

              </div>

              <div className="col-md-6">

                <label>Duration</label>

                <select
                  className="form-select"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                >
                  <option>30 Minutes</option>
                  <option>45 Minutes</option>
                  <option>60 Minutes</option>
                  <option>90 Minutes</option>
                  <option>120 Minutes</option>
                </select>

              </div>

              <div className="col-md-6">

                <label>Level</label>

                <select
                  className="form-select"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>

              </div>

              <div className="col-md-6">

                <label>Maximum Learners</label>

                <input
                  type="number"
                  className="form-control"
                  value={maxLearners}
                  onChange={(e) => setMaxLearners(e.target.value)}
                />

              </div>

              <div className="col-12">

                <label>Description</label>

                <textarea
                  rows="5"
                  className="form-control"
                  placeholder="Write a short description about your session..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

              </div>

              <div className="col-12 text-center mt-4">

                <button
                  className="create-session-btn"
                  onClick={() =>
                    navigate("/mentor-skillsession",{
                      state: {
                        skill: selectedSkill,
                        learner: selectedLearner,
                        title,
                        date,
                        time,
                        duration,
                        level,
                        maxLearners,
                        description
                      }
                    })
                  }
                >
                  🚀 Create Session
                </button>

              </div>

            </div>
                      </div>

        </div>

      </section>

    </>

  );

}

export default SessionPlanner;