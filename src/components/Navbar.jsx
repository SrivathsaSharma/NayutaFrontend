import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      
      {/* FULL WIDTH BACKGROUND */}
      <div className="nav-full">

        {/* CENTERED INNER NAV */}
        <div className="nav-container">

          {/* Logo */}
          <Link to="/" className="brand">
            <img src="/Nayuta_Logo.png" alt="" className="brand-logo" />
            <span className="brand-text">Nayuta Tech</span>
          </Link>

          {/* Toggle button */}
          <button className="nav-toggle" onClick={() => setOpen(!open)}>
            <span className="hamburger"></span>
          </button>

          {/* Links */}
          <nav className={`nav-links ${open ? "open" : ""}`}>
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
            <Link to="/portfolio" onClick={() => setOpen(false)}>Portfolio</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About</Link>
            <Link to="/careers" onClick={() => setOpen(false)}>Careers</Link>
            <Link to="/contact" className="cta" onClick={() => setOpen(false)}>Contact</Link>
          </nav>

        </div>
      </div>
    </header>
  );
}
