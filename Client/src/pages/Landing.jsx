import Navbar from "../components/Navbar";
import WhyChoose from "../components/WhyChoose";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";
import "../styles/Landing.css";

function Landing() {
  return (
    <>
      <Navbar />

      <section className="hero-section">

        <div className="container">

          <div className="row align-items-center">

            {/* ================= LEFT ================= */}

            <div className="col-lg-6 hero-left">

              <span className="hero-tag">
                🚀 AI Powered Skill Exchange Platform
              </span>

              <h1>
                Learn.
                <br />
                Teach.
                <br />
                Grow with
                <span> SkillSwap AI</span>
              </h1>

              <p>
                Connect with learners and mentors through AI.
                Exchange real-world skills, receive personalized
                learning roadmaps, practice interviews and build
                your career on one smart platform.
              </p>

              
              <div className="hero-stats">

                <div className="stat-box">
                  <h3>1000+</h3>
                  <span>Students</span>
                </div>

                <div className="stat-box">
                  <h3>250+</h3>
                  <span>Skills</span>
                </div>

                <div className="stat-box">
                  <h3>95%</h3>
                  <span>AI Match</span>
                </div>

              </div>

            </div>

            {/* ================= RIGHT ================= */}

            <div className="col-lg-6 hero-right">

              <div className="hero-box">

                <div className="glow-circle"></div>

                {/* Center Card */}

                <div className="center-box">

                  <div className="ai-logo">
                    AI
                  </div>

                  <h2>SkillSwap AI</h2>

                  <p>
                    Smart Learning Engine
                  </p>

                  <button className="center-btn">
                    Start Learning →
                  </button>

                </div>

                {/* TOP */}

                <div className="floating-card card-top">

                  <div className="status green"></div>

                  <h5>AI Match</h5>

                  <small>96% Compatibility</small>

                </div>

                {/* LEFT */}

                <div className="floating-card card-left">

                  <div className="status blue"></div>

                  <h5>AI Chat</h5>

                  <small>24×7 Assistant</small>

                </div>

                {/* RIGHT */}

                <div className="floating-card card-right">

                  <div className="status orange"></div>

                  <h5>Skill Badge</h5>

                  <small>Level 08</small>

                </div>

                {/* BOTTOM */}

                <div className="floating-card card-bottom">

                  <div className="status purple"></div>

                  <h5>Roadmap</h5>

                  <small>Personalized Plan</small>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
      <WhyChoose />
      <HowItWorks />
      <Footer />

    </>
  );
}

export default Landing;