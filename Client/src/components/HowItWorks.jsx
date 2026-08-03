import "../styles/HowItWorks.css";

function HowItWorks() {
  return (
    <section className="work-section">

      <div className="container">

        <div className="work-heading">

          <span>HOW IT WORKS</span>

          <h2>How SkillSwap AI Works</h2>

          <p>
            Follow a simple AI-powered learning journey from creating your
            account to mastering new skills with personalized guidance.
          </p>

        </div>

        <div className="row g-4">

          <div className="col-lg-3 col-md-6">

            <div className="work-card">

              <div className="work-icon">👤</div>

              <h4>Create Account</h4>

              <p>
                Sign up and complete your profile with your skills and learning interests.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="work-card">

              <div className="work-icon">🤖</div>

              <h4>AI Match</h4>

              <p>
                Find the most suitable mentor or learner using intelligent AI matching.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="work-card">

              <div className="work-icon">🗺️</div>

              <h4>AI Roadmap</h4>

              <p>
                Generate a personalized learning roadmap and start learning with AI.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="work-card">

              <div className="work-icon">🎤</div>

              <h4>AI Interview</h4>

              <p>
                Practice mock interviews and improve with instant AI feedback.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}


export default HowItWorks;