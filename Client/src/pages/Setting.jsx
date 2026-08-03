import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Setting.css";

function Settings() {

    const navigate = useNavigate();

const [user, setUser] = useState(null);

useEffect(() => {

  const loggedUser = JSON.parse(localStorage.getItem("user"));

axios.get(`http://localhost:5000/api/settings/${loggedUser._id}`)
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
                Loading Settings...
            </div>
        </>
    );
}

    return (

        <>
            <Navbar />

            <section className="settings-section">

                <div className="container">

                    <div className="settings-header">

                        <h2>⚙️ Settings</h2>

                        <p>
                            Manage your account, security and preferences.
                        </p>

                    </div>

                    <div className="settings-card">

                        {/* Account */}

                        <div className="setting-box">

                            <h3>👤 Account</h3>

                            <div className="setting-item">

    <div>
        <strong>Name</strong>
        <p style={{ color: "#CBD5E1", margin: "5px 0 0" }}>
            {user.name}
        </p>
    </div>

    <button>Edit</button>

</div>

                            
                            <div className="setting-item">

    <div>
        <strong>Email</strong>
        <p style={{ color: "#CBD5E1", margin: "5px 0 0" }}>
            {user.email}
        </p>
    </div>

    <button>Edit</button>

</div>
                        </div>

                        {/* Security */}

                        <div className="setting-box mt-4">

                            <h3>🔒 Security</h3>

                            <div className="setting-item">

                                <span>Change Password</span>

                                <button>Update</button>

                            </div>

                            <div className="setting-item">

                                <span>Two-Factor Authentication</span>

                                <button>Enable</button>

                            </div>

                        </div>
                                                {/* Appearance */}

                        <div className="setting-box mt-4">

                            <h3>🌙 Appearance</h3>

                            <div className="setting-item">

                                <span>Dark Theme</span>

                                <button>Enabled</button>

                            </div>

                            <div className="setting-item">

                                <span>Language</span>

                                <button>English</button>

                            </div>

                        </div>

                        {/* Notifications */}

                        <div className="setting-box mt-4">

                            <h3>🔔 Notifications</h3>

                            <div className="setting-item">

                                <span>Email Notifications</span>

                                <button>ON</button>

                            </div>

                            <div className="setting-item">

                                <span>Session Reminders</span>

                                <button>ON</button>

                            </div>

                            <div className="setting-item">

                                <span>AI Suggestions</span>

                                <button>ON</button>

                            </div>

                        </div>

                        {/* Action Buttons */}

                        <div className="settings-actions">

                            <button className="save-btn">
                                💾 Save Changes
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

export default Settings;