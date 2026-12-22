import { Mail, MapPin, Phone } from "lucide-react";

const EMAIL = "support@taskmanager.com";

function Contact() {
  // There is no contact endpoint, so hand the message to the visitor's mail app.
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const subject = encodeURIComponent(`Message from ${form.get("name")}`);
    const body = encodeURIComponent(`${form.get("message")}\n\n${form.get("name")}\n${form.get("email")}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section" id="contact">
      <div className="wrap contact-row">
        <div>
          <h2>Contact us</h2>
          <p className="lead">
            Have a question or suggestion? Don’t hesitate to contact us, our
            team will respond quickly.
          </p>
          <ul className="contact-list">
            <li><Mail /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><Phone /><a href="tel:+212522504323">+212 5 22 50 43 23</a></li>
            <li><MapPin />Rabat, Morocco</li>
          </ul>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label>Your name<input type="text" name="name" autoComplete="name" required /></label>
          <label>Your email<input type="email" name="email" autoComplete="email" required /></label>
          <label>Your message<textarea name="message" rows="5" required /></label>
          <button type="submit" className="btn btn-primary btn-lg">Send the message</button>
          <p className="form-hint">This opens the message in your email app.</p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
