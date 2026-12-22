import { Link } from "react-router-dom";
import Logo from "./Logo";

function AuthLayout({ title, subtitle, error, children }) {
  return (
    <div className="auth">
      <aside className="auth-side">
        <div className="hero-bars" aria-hidden="true"><i /><i /><i /></div>
        <Link to="/"><Logo /></Link>
        <p>Projects, tasks and deadlines in one clean workspace.</p>
      </aside>
      <main className="auth-main">
        <div className="auth-box">
          <h1>{title}</h1>
          <p className="lead">{subtitle}</p>
          {error && <div className="alert" role="alert">{error}</div>}
          {children}
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
