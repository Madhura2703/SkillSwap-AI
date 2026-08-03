import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/MentorSkillSession.css";

function MentorSkillSession() {

    const navigate = useNavigate();
    const location = useLocation();

    const session = location.state || {};
    const today = new Date().toLocaleDateString("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

    const [notes, setNotes] = useState("");
    const [code, setCode] = useState("");
    const [meetingLink, setMeetingLink] = useState("");

    return (
        <>
            <Navbar />

            <section className="mentor-session">

                <div className="container">

                    <div className="mentor-header">

                        <h2>🎓 Mentor Skill Session</h2>

                        <p>
                            Conduct your mentoring session and share learning resources with your learners.
                        </p>

                    </div>

                    <div className="mentor-card">

                        <div className="row g-4">

                            <div className="col-lg-4 col-md-6">

                                <div className="info-card">

                                    <h5>📚 Skill</h5>

                                    <span>{session.skill || "Microsoft Excel"}</span>

                                </div>

                            </div>

                            <div className="col-lg-4 col-md-6">

                                <div className="info-card">

                                    <h5>👤 Learner</h5>

                                    <span>{session.learner || "Aditi Sharma"}</span>

                                </div>

                            </div>

                            <div className="col-lg-4 col-md-6">

                                <div className="info-card">

                                    <h5>📅 Date</h5>

                                    <span>{session.date || today}</span>

                                </div>

                            </div>

                            <div className="col-lg-6 col-md-6">

                                <div className="info-card">

                                    <h5>⏰ Time</h5>

                                    <span>{session.time || "10:00 AM"}</span>

                                </div>

                            </div>

                            <div className="col-lg-6 col-md-6">

                                <div className="info-card">

                                    <h5>⌛ Duration</h5>

                                    <span>{session.duration || "60 Minutes"}</span>

                                </div>

                            </div>

                        </div>

                        <div className="resource-box">

                            <h3>📝 Session Notes</h3>

                            <textarea
                                rows="5"
                                className="form-control"
                                placeholder="Write notes for learners..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />

                        </div>
                                                <div className="resource-box">

                            <h3>💻 Code Snippets</h3>

                            <textarea
                                rows="6"
                                className="form-control"
                                placeholder="Paste your code example here..."
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                            />

                        </div>

                        <div className="resource-box">

                            <h3>📹 Meeting Link</h3>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="https://meet.google.com/..."
                                value={meetingLink}
                                onChange={(e) => setMeetingLink(e.target.value)}
                            />

                        </div>

                        <div className="resource-box">

                            <h3>📁 Upload Learning Resources</h3>

                            <label htmlFor="uploadFile" className="upload-btn">
                                📂 Upload Resources
                            </label>

                            <input
                                id="uploadFile"
                                type="file"
                                multiple
                                hidden
                            />

                        </div>

                        <div className="action-buttons">

                            <button className="start-btn">
                                ▶ Start Session
                            </button>

                            <button
                                className="assistant-btn"
                                onClick={() => navigate("/mentor-ai")}
                            >
                                🤖 AI Teaching Assistant
                            </button>

                            <button
                                className="end-btn"
                                onClick={() =>
                                    navigate("/teaching-feedback", {
                                        state: session
                                    })
                                }
                            >
                                ✅ End Session
                            </button>

                        </div>
                                            </div>

                </div>

            </section>

        </>

    );

}

export default MentorSkillSession;