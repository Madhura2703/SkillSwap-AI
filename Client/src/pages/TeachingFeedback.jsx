import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/TeachingFeedback.css";

function TeachingFeedback() {

    const navigate = useNavigate();
    const location = useLocation();

    const session = location.state || {};
    const today = new Date().toLocaleDateString("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

    const [rating, setRating] = useState(5);
    const [feedback, setFeedback] = useState("");
    const [assignment, setAssignment] = useState("");
    const [goal, setGoal] = useState("");

    return (

        <>
            <Navbar />

            <section className="feedback-section">

                <div className="container">

                    <div className="feedback-header">

                        <h2>⭐ Teaching Feedback</h2>

                        <p>
                            Review your learner's performance and provide constructive feedback.
                        </p>

                    </div>

                    <div className="feedback-card">

                        <div className="summary-card">

                            <h3>📋 Session Summary</h3>

                            <div className="summary-grid">

                                <div className="summary-item">
                                    <span>📚 Skill</span>
                                    <strong>{session.skill || "Microsoft Excel"}</strong>
                                </div>

                                <div className="summary-item">
                                    <span>👤 Learner</span>
                                    <strong>{session.learner || "Aditi Sharma"}</strong>
                                </div>

                                <div className="summary-item">
                                    <span>📅 Date</span>
                                <span>{session.date || today}</span>
                                </div>

                                <div className="summary-item">
                                    <span>⏱ Duration</span>
                                    <strong>{session.duration || "60 Minutes"}</strong>
                                </div>

                            </div>

                        </div>
                                                <div className="form-section">

                            <label>⭐ Learner Rating</label>

                            <select
                                className="form-select"
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                            >
                                <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                                <option value="4">⭐⭐⭐⭐ Very Good</option>
                                <option value="3">⭐⭐⭐ Good</option>
                                <option value="2">⭐⭐ Needs Improvement</option>
                                <option value="1">⭐ Beginner</option>
                            </select>

                        </div>

                        <div className="form-section">

                            <label>💬 Feedback</label>

                            <textarea
                                rows="5"
                                className="form-control"
                                placeholder="Write your feedback for the learner..."
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                            />

                        </div>

                        <div className="form-section">

                            <label>📝 Homework / Assignment</label>

                            <textarea
                                rows="4"
                                className="form-control"
                                placeholder="Give homework or practice tasks..."
                                value={assignment}
                                onChange={(e) => setAssignment(e.target.value)}
                            />

                        </div>

                        <div className="form-section">

                            <label>🎯 Next Learning Goal</label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Example: Learn Excel Charts"
                                value={goal}
                                onChange={(e) => setGoal(e.target.value)}
                            />

                        </div>

                        <div className="submit-area">

                            <button
                                className="submit-feedback-btn"
                                onClick={() => navigate("/profile")}
                            >
                                ✅ Submit Feedback
                            </button>

                        </div>
                                            </div>

                </div>

            </section>

        </>

    );

}

export default TeachingFeedback;