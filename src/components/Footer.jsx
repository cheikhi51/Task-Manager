import Logo from "./Logo";

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <Logo />
          <p>
            TaskManager helps you organize your projects and tasks in a simple,
            efficient and modern way.
          </p>
        </div>
        <nav aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <p className="wrap footer-bottom">
        © {new Date().getFullYear()} TaskManager. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
