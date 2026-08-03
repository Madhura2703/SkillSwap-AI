import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Signup.css";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const handleSignup = async () => {

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {

    const response = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("✅ Account Created Successfully");
      navigate("/login");
    } else {
      alert(data.message);
    }

  } catch (error) {
    alert("Server Error");
    console.log(error);
  }

};

  return (
    <>
      <Navbar />

      <section className="signup-section">

        <div className="container">

          <div className="row signup-wrapper">

            {/* LEFT SIDE */}

            <div className="col-lg-5 signup-left">

              <span className="signup-tag">
                🚀 Join India's AI Skill Exchange Platform
              </span>

              <h1>
                Create Your
                <br />
                <span>SkillSwap AI</span>
                <br />
                Account
              </h1>

              <p>
                Join thousands of learners and mentors. Learn new skills,
                teach what you know, and grow with AI-powered guidance.
              </p>

              <div className="feature-list">

                <div className="feature-item">
                  🤖 AI Mentor Matching
                </div>

                <div className="feature-item">
                  📚 Personalized Learning Roadmap
                </div>

                <div className="feature-item">
                  💬 AI Learning Chat
                </div>

                <div className="feature-item">
                  🎤 AI Interview Practice
                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="col-lg-7 signup-right">

              <div className="signup-card">

                <h2>Create Account</h2>

                <p>Start your AI learning journey today.</p>

                {/* Google */}

                <button className="google-btn">

                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google"
                  />

                  Continue with Google

                </button>

                <div className="divider">

                  <span>OR</span>

                </div>

                <form>

                  <div className="input-box">

                    <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

                  </div>

                  <div className="input-box">

                    <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

                  </div>

                  <div className="input-box">

                    <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

                  </div>

                  <div className="input-box">

                   <input
  type="password"
  placeholder="Confirm Password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
/>

                  </div>
<button
  type="button"
  className="signup-btn"
  onClick={handleSignup}
>
  Create Account
</button>
                </form>

                <div className="signup-bottom">

                  <p>
  Already have an account?

  <Link to="/login" className="login-link">
    Login
  </Link>
</p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Signup;