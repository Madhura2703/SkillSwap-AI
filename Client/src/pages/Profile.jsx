import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Profile.css";
function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

useEffect(() => {

    const loggedUser = JSON.parse(localStorage.getItem("user"));

axios
    .get(`http://localhost:5000/api/profile/${loggedUser._id}`)
        .then((res) => {
            setUser(res.data);
        })
        .catch((err) => {
            console.log(err);
        });

}, []);
if (!user) {
    return (
        <>
            <Navbar />
            <div
                style={{
                    color: "white",
                    textAlign: "center",
                    marginTop: "100px",
                    fontSize: "24px"
                }}
            >
                Loading Profile...
            </div>
        </>
    );
}

    return (

        <>

            <Navbar />

            <section className="profile-section">

                <div className="container">

                    <div className="profile-header">

                        <h2>👤 My Profile</h2>

                        <p>

                            Manage your learning journey and mentoring achievements.

                        </p>

                    </div>

                    <div className="profile-card">

                        <div className="profile-top">

                            <div className="profile-avatar">

                                👩

                            </div>

                            <div className="profile-info">

                                <h3>{user?.name}</h3>

                                <p>{user?.email}</p>

                                <span>{user?.role}</span>

                                   <h6>📍 {user.location || "Location not added"}</h6>

                            </div>

                            <button
                                className="edit-btn"
                                onClick={() => alert("Edit Profile Coming Soon")}
                            >
                                ✏ Edit Profile
                            </button>

                        </div>
                                                {/* Learning & Teaching Skills */}

                        <div className="row mt-5">

                            <div className="col-lg-6">

                                <div className="profile-box">

                                    <h4>📚 Learning Skills</h4>

                                    <div className="skill-list">

                                        {user.learningSkills && user.learningSkills.length > 0 ? (

    user.learningSkills.map((skill, index) => (

        <span key={index} className="skill-badge">
            {skill}
        </span>

    ))

) : (

    <span className="skill-badge">
        No Learning Skills Added
    </span>

)}

                                        

                                    </div>

                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div className="profile-box">

                                    <h4>🎓 Teaching Skills</h4>

<div className="skill-list">

  {user.teachingSkills && user.teachingSkills.length > 0 ? (

    user.teachingSkills.map((skill, index) => (

      <span key={index} className="skill-badge">

        {skill}

      </span>

    ))
  ):
  (
    <span className="skill-badge">
      No Teaching Skills Added
    </span>
  )}
    </div> 

                                </div>

                            </div>

                        </div>

                        {/* Statistics */}

                        <div className="row mt-4">

                            <div className="col-lg-3 col-md-6">

                                <div className="stats-card">

                                    <h2>{user?.xp}</h2>
                                    <p>XP Points</p>

                                </div>

                            </div>

                            <div className="col-lg-3 col-md-6">

                                <div className="stats-card">

                                    <h2>180</h2>

                                    <p>Learners</p>

                                </div>

                            </div>

                            <div className="col-lg-3 col-md-6">

                                <div className="stats-card">

                                    <h2>12</h2>

                                    <p>Skills</p>

                                </div>

                            </div>

                            <div className="col-lg-3 col-md-6">

                                <div className="stats-card">

                                    <h2>4.9⭐</h2>

                                    <p>Rating</p>

                                </div>

                            </div>

                        </div>

                        {/* Achievements */}

                        <div className="profile-box mt-4">

                            <h4>🏆 Achievements</h4>

                            <ul className="achievement-list">

                                <li>🥇 Top Mentor of the Month</li>

                                <li>🎯 Completed 25 Teaching Sessions</li>

                                <li>📚 Learned 12 Skills Successfully</li>

                                <li>⭐ Maintained 4.9 Average Rating</li>

                            </ul>

                        </div>
                                                {/* Recent Activity */}

                        <div className="profile-box mt-4">

                            <h4>🕒 Recent Activity</h4>

                            <ul className="activity-list">

                                <li>✅ Completed Microsoft Excel mentoring session</li>

                                <li>📚 Started React.js Learning Roadmap</li>

                                <li>🤝 Accepted a new learner request</li>

                                <li>⭐ Received 5-star feedback from learner</li>

                            </ul>

                        </div>

                        {/* Certificates */}

                        <div className="profile-box mt-4">

                            <h4>📜 Certificates & Badges</h4>

                            <div className="certificate-list">

                                <span className="certificate-badge">
                                    🏅 Top Mentor
                                </span>

                                <span className="certificate-badge">
                                    📘 Excel Expert
                                </span>

                                <span className="certificate-badge">
                                    🚀 Skill Explorer
                                </span>

                                <span className="certificate-badge">
                                    ⭐ 100+ Learning Hours
                                </span>

                            </div>

                        </div>

                        {/* Bottom Buttons */}

                        <div className="profile-actions">

                            <button
                                className="settings-btn"
                                onClick={() => navigate("/settings")}
                            >
                                ⚙️ Settings
                            </button>

                            <button
                                className="logout-btn"
                                onClick={() => navigate("/login")}
                            >
                                🚪 Logout
                            </button>

                        </div>

                    </div>

                </div>

            </section>

        </>

    );

}

export default Profile;