import { useState } from "react";
import { CalendarDays, Check, Plus, Search, Trash2 } from "lucide-react";
import { dueLabel, groupTasks } from "../taskGroups";

const FILTERS = {
  All: () => true,
  "To do": (task) => !task.completed,
  Done: (task) => task.completed,
};
const PRIORITY_LABELS = { HIGH: "High", MEDIUM: "Medium", LOW: "Low" };

function TaskRow({ task, overdue, onComplete, onDelete }) {
  const priority = task.priority?.toLowerCase() ?? "";

  return (
    <li className={`task ${task.completed ? "done" : ""}`}>
      <button
        type="button"
        className="check-btn"
        disabled={task.completed}
        onClick={() => onComplete(task)}
        aria-label={task.completed ? `${task.title} is done` : `Mark ${task.title} as done`}
      >
        <span className={`check ${priority}`}><Check /></span>
      </button>
      <div className="task-body">
        <h4>{task.title}</h4>
        <p>{task.description}</p>
      </div>
      <div className="task-meta">
        {PRIORITY_LABELS[task.priority] && (
          <span className={`priority ${priority}`}>{PRIORITY_LABELS[task.priority]}</span>
        )}
        {task.dueDate && (
          <span className={`due ${overdue ? "overdue" : ""}`}><CalendarDays />{dueLabel(task.dueDate)}</span>
        )}
      </div>
      <button type="button" className="icon-btn task-delete" onClick={() => onDelete(task)} aria-label={`Delete ${task.title}`}>
        <Trash2 />
      </button>
    </li>
  );
}

function TaskList({ tasks, onAdd, onComplete, onDelete }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const text = query.trim().toLowerCase();
  const visible = tasks.filter(
    (task) =>
      FILTERS[filter](task) &&
      `${task.title} ${task.description ?? ""}`.toLowerCase().includes(text)
  );

  if (tasks.length === 0) {
    return (
      <div className="empty">
        <img src="/logo.svg" alt="" width="72" height="66" />
        <h3>No tasks yet</h3>
        <p>Break this project into small steps and tick them off as you go.</p>
        <button type="button" className="btn btn-primary" onClick={onAdd}><Plus />Add the first task</button>
      </div>
    );
  }

  return (
    <>
      <div className="toolbar">
        <div className="tabs" role="group" aria-label="Show tasks">
          {Object.entries(FILTERS).map(([name, matches]) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name} <span>{tasks.filter(matches).length}</span>
            </button>
          ))}
        </div>
        <div className="search">
          <Search />
          <input
            type="search"
            placeholder="Search tasks"
            aria-label="Search tasks"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {groupTasks(visible).map((group) => (
        <section key={group.name} className="task-group">
          <h3 className={group.name === "Overdue" ? "overdue" : ""}>{group.name}</h3>
          <ul>
            {group.tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                overdue={group.name === "Overdue"}
                onComplete={onComplete}
                onDelete={onDelete}
              />
            ))}
          </ul>
        </section>
      ))}
      {visible.length === 0 && (
        <p className="no-match">{text ? "No tasks match your search." : "Nothing here yet."}</p>
      )}
    </>
  );
}

export default TaskList;
