import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const handleLogin = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {

  localStorage.setItem("user", JSON.stringify(data.user));

  alert("✅ Login Successful");

  navigate("/dashboard");

}
 else {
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

      <section className="login-section">

        <div className="container">

          <div className="row login-wrapper">

            {/* LEFT SIDE */}

            <div className="col-lg-5 login-left">

              <span className="login-tag">
                🔐 Secure AI Learning Platform
              </span>

              <h1>
                Welcome Back to
                <br />
                <span>SkillSwap AI</span>
              </h1>

              <p>
                Continue your personalized learning journey with AI-powered
                skill matching, learning roadmaps, AI chat assistance and
                interview preparation.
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
                  🎯 AI Interview Practice
                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="col-lg-7 login-right">

              <div className="login-card">

                <h2>Login</h2>

                <p>Sign in to continue your learning journey.</p>

                {/* Google Button */}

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

                  <button
  type="button"
  className="login-btn"
  onClick={handleLogin}
>
  Login
</button>

                </form>

                <div className="login-bottom">

                  <button
  type="button"
  className="forgot-btn"
  onClick={() => navigate("/forgot-password")}
>
  Forgot Password?
</button>

                  <p>
  Don't have an account?

  <Link to="/signup" className="signup-link">
    Sign Up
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

export default Login;