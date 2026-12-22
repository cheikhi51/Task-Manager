import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const LINKS = ["Home", "About", "Services", "Contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const authToken = localStorage.getItem("jwtToken");
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="wrap navbar-row">
        <Link to="/" onClick={close}><Logo /></Link>

        <button
          type="button"
          className="icon-btn navbar-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav id="site-menu" className={`navbar-menu ${open ? "open" : ""}`}>
          {LINKS.map((name) => (
            <a key={name} href={`#${name.toLowerCase()}`} className="navbar-link" onClick={close}>{name}</a>
          ))}
          <div className="navbar-actions">
            {authToken ? (
              <Link to="/UserDashboard" className="btn btn-light">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">Log in</Link>
                <Link to="/signup" className="btn btn-light">Sign up</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
