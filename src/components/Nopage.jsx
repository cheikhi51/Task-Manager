import { Link } from "react-router-dom";

function Nopage() {
  return (
    <main className="no-page">
      <div className="hero-bars" aria-hidden="true"><i /><i /><i /></div>
      <h1>Page not found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-light btn-lg">Go back to home</Link>
    </main>
  );
}

export default Nopage;
