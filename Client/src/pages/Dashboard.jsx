import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

useEffect(() => {
  const loggedInUser = JSON.parse(localStorage.getItem("user"));

  if (loggedInUser) {
    setUser(loggedInUser);
  }
}, []);

  return (
    <>
      <Navbar />

      <section className="dashboard-section">

        <div className="container">

          {/* Welcome */}

          <div className="dashboard-header">

            
              <h2>
  👋 Good Evening, <span>{user ? user.name : "Guest"}</span>
</h2>
        

            <p>
              What would you like to do today?
            </p>

          </div>
          {/* Search */}

          <div className="search-box">

            <input
  type="text"
  placeholder="🔍 Search any skill (React, Java, Python...)"
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      navigate("/explore");
    }
  }}
/>

          </div>

          

          {/* Action Cards */}

          <div className="row g-4 mt-2">

            <div className="col-md-6">

              <div className="action-card">

                <div className="action-icon">📚</div>

                <h4>Learn Skill</h4>

                <p>
                  Explore courses and start learning new skills.
                </p>

                <button onClick={() => navigate("/explore")}>
  Start Learning
</button>

              </div>

            </div>

            <div className="col-md-6">

              <div className="action-card">

                <div className="action-icon">🎓</div>

                <h4>Teach Skill</h4>

                <p>
                  Share your knowledge with other learners.
                </p>

                <button onClick={() => navigate("/share-skills")}>
  Share Skill
</button>
              </div>

            </div>
            </div>


              

          {/* Schedule */}

          <div className="schedule-card mt-4">

            <h4>📅 Today's Schedule</h4>

            <div className="schedule-item">

              <span>2:00 PM</span>

              <p>React Development</p>

            </div>

            <div className="schedule-item">

              <span>6:00 PM</span>

              <p>Java Mentor Session</p>

            </div>

            <div className="schedule-item">

              <span>8:00 PM</span>

              <p>AI Interview Practice</p>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Dashboard;