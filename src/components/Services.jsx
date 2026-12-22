import { CalendarClock, ChartNoAxesColumn, Flag, FolderKanban } from "lucide-react";

const SERVICES = [
  {
    icon: FolderKanban,
    title: "Project management",
    text: "Create and organize projects with a clear structure to keep your work on track from start to finish.",
  },
  {
    icon: CalendarClock,
    title: "Task tracking",
    text: "Break projects into tasks, set deadlines, and see what is overdue, due today or coming up.",
  },
  {
    icon: Flag,
    title: "Priorities",
    text: "Mark each task high, medium or low, so the important work stands out in the list.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Productivity insights",
    text: "Stay focused with clear visibility into completed and pending tasks.",
  },
];

function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <h2>Our services</h2>
        <p className="lead">
          Everything you need to manage projects and tasks efficiently in one
          powerful platform.
        </p>
        <ul className="service-list">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <span className="service-dot"><service.icon /></span>
              <div className="service-bar">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
