import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        NEURAHEALTH
      </div>


      <div className="nav-menu">

        <Link to="/dashboard">
          Home
        </Link>

        <Link to="/contact">
          Contact Us
        </Link>

        <Link to="/profile">
          Profile
        </Link>


        <button>
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;