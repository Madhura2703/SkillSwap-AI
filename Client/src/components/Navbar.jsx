import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand logo" to="/">
          SkillSwap <span>AI</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

       
            

          <div className="d-flex">

            <Link to="/login" className="btn btn-outline-primary me-2">
              Login
            </Link>

            <Link to="/signup" className="btn btn-primary">
              Get Started
            </Link>

          </div>

        </div>
         
    </nav>
  );
}

export default Navbar;