import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg my-navbar">
      <div className="container">

        {/* Website Logo / Name */}
        <Link className="navbar-brand my-brand" to="/home">
          My Website
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Navigation Links */}
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link my-link" to="/home">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link my-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link my-link" to="/contact">
                Contact
              </Link>
            </li>

          </ul>

          {/* Search */}
          <form className="d-flex search-form" role="search">
            <input
              className="form-control search-input"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />

            <button
              className="btn search-btn"
              type="submit"
            >
              Search
            </button>
          </form>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;