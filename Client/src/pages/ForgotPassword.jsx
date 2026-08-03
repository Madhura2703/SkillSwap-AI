import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/ForgotPassword.css";

function ForgotPassword() {

  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="forgot-section">

        <div className="container">

          <div className="forgot-card">

            <div className="forgot-icon">
              🔑
            </div>

            <h2>Forgot Password?</h2>

            <p>
              Enter your registered email address and we'll send you a password reset link.
            </p>

            <form>

              <div className="input-box">

                <input
                  type="email"
                  placeholder="Enter your email"
                />

              </div>

              <button
                type="button"
                className="reset-btn"
              >
                Send Reset Link
              </button>

            </form>

            <div className="forgot-footer">

              <button
                className="back-login-btn"
                onClick={() => navigate("/login")}
              >
                ← Back to Login
              </button>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default ForgotPassword;