import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import ProgressPill from "./ProgressPill";

const DEMO_TASKS = [
  { title: "Write the product page copy", priority: "high", due: "Today" },
  { title: "Test checkout on a phone", priority: "high", due: "Tomorrow" },
  { title: "Set up order emails", priority: "medium", due: "Friday" },
  { title: "Choose photos for the home page", priority: "low", due: "Next week" },
];

function Home() {
  const [done, setDone] = useState([0]);
  const toggle = (index) =>
    setDone(done.includes(index) ? done.filter((i) => i !== index) : [...done, index]);

  return (
    <section className="hero" id="home">
      <div className="hero-bars" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap hero-row">
        <div className="hero-text">
          <h1>Organize your work efficiently and simply</h1>
          <p>
            TaskManager helps you create projects, manage tasks, and stay
            productive, all in one clean and intuitive workspace.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-light btn-lg">Get started</Link>
            <a href="#contact" className="btn btn-ghost btn-lg">Contact us</a>
          </div>
        </div>

        <div className="demo">
          <h2>Website relaunch</h2>
          <ProgressPill done={done.length} total={DEMO_TASKS.length} />
          <ul>
            {DEMO_TASKS.map((task, index) => {
              const checked = done.includes(index);
              return (
                <li key={task.title}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    className={`demo-task ${checked ? "done" : ""}`}
                    onClick={() => toggle(index)}
                  >
                    <span className={`check ${task.priority}`}>{checked && <Check />}</span>
                    <span className="demo-title">{task.title}</span>
                    <span className="demo-due">{task.due}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="demo-note">Example project. Tick a task to try it.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
