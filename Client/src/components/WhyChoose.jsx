import "../styles/WhyChoose.css";

function WhyChoose() {
  return (
    <section className="why-section">

      <div className="container">

        <div className="why-heading">

          <span>WHY CHOOSE US</span>

          <h2>Why Choose SkillSwap AI?</h2>

          <p>
            Experience a smarter way to learn, teach, and grow with
            AI-powered features designed to make skill exchange simple,
            personalized, and effective.
          </p>

        </div>

        <div className="row g-4">

          {/* Card 1 */}

          <div className="col-lg-3 col-md-6">

            <div className="why-card">

              <div className="why-icon">🤖</div>

              <h4>AI Match</h4>

              <p>
                Get matched with the most suitable mentor or learner
                based on your skills and learning goals.
              </p>

            </div>

          </div>

          {/* Card 2 */}

          <div className="col-lg-3 col-md-6">

            <div className="why-card">

              <div className="why-icon">🗺️</div>

              <h4>Learning Roadmap</h4>

              <p>
                Receive a personalized roadmap that guides you step-by-step
                to master your chosen skill.
              </p>

            </div>

          </div>

          {/* Card 3 */}

          <div className="col-lg-3 col-md-6">

            <div className="why-card">

              <div className="why-icon">💬</div>

              <h4>AI Learning Chat</h4>

              <p>
                Ask questions anytime and receive instant AI guidance
                while learning new concepts.
              </p>

            </div>

          </div>

          {/* Card 4 */}

          <div className="col-lg-3 col-md-6">

            <div className="why-card">

              <div className="why-icon">🤝</div>

              <h4>Skill Exchange</h4>

              <p>
                Teach the skills you know and learn new skills from
                other users in one platform.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChoose;