import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="row">

          {/* Column 1 */}

          <div className="col-lg-4 col-md-6">

            <div className="footer-logo">

              <h2>SkillSwap AI</h2>

              <p>
                AI-powered skill exchange platform that helps learners
                and mentors connect, learn, teach and grow together.
              </p>

            </div>

          </div>

          {/* Column 2 */}

          <div className="col-lg-2 col-md-6">

            <div className="footer-links">

              <h4>Quick Links</h4>

              <ul>

                <li>Home</li>

                <li>Login</li>

                <li>Signup</li>

                <li>About</li>

              </ul>

            </div>

          </div>

          {/* Column 3 */}

          <div className="col-lg-3 col-md-6">

            <div className="footer-links">

              <h4>Features</h4>

              <ul>

                <li>AI Match</li>

                <li>Roadmap</li>

                <li>AI Chat</li>

                <li>AI Interview</li>

              </ul>

            </div>

          </div>

          {/* Column 4 */}

          <div className="col-lg-3 col-md-6">

            <div className="footer-links">

              <h4>Contact</h4>

              <ul>

                <li>📧 skillswapai@gmail.com</li>

                <li>📱 +91 98765 43210</li>

                <li>📍 Pune, India</li>

              </ul>

            </div>

          </div>

        </div>

        <hr />

        <div className="footer-bottom">

          <p>
            © 2026 SkillSwap AI | All Rights Reserved
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;