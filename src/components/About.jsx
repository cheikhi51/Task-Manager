const POINTS = [
  {
    title: "Our mission",
    text: "TaskManager is designed to simplify how work is planned and executed. We focus on clarity and productivity so you can concentrate on what truly matters.",
  },
  {
    title: "What we offer",
    text: "Create projects, break them into actionable tasks, assign priorities, and track progress in real time using a clean and intuitive interface.",
  },
  {
    title: "Who it’s for",
    text: "Whether you’re a freelancer, a startup team, or a growing organization, TaskManager adapts to your workflow and scales with your needs.",
  },
];

function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-row">
        <img
          src="/task-management-illustration.webp"
          alt="A man ticking off tasks on a large planning board"
          width="1184"
          height="864"
          loading="lazy"
        />
        <div>
          <h2>About TaskManager</h2>
          <p className="lead">
            A modern task management platform built to help individuals and
            teams work smarter, stay organized, and achieve more.
          </p>
          <dl className="points">
            {POINTS.map((point) => (
              <div key={point.title}>
                <dt>{point.title}</dt>
                <dd>{point.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;
