import { useEffect, useState } from "react";
import { FolderPlus, LogOut, Plus } from "lucide-react";
import api from "../api/axios";
import ConfirmModal from "./ConfirmModal";
import Logo from "./Logo";
import Logout from "./Logout";
import ProgressPill from "./ProgressPill";
import ProjectModal from "./ProjectModal";
import TaskList from "./TaskList";
import TaskModal from "./TaskModal";

const UserDashboard = ({ setAuthToken }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [projects, setProjects] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  // Tasks remember their project, so a slow reply never shows up under another one.
  const [loaded, setLoaded] = useState({ projectId: null, tasks: [] });
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null);
  const [showLogout, setShowLogout] = useState(false);

  const project = projects?.find((p) => p.id === selectedId);
  const tasks = loaded.projectId === selectedId ? loaded.tasks : null;
  const closeModal = () => setModal(null);

  useEffect(() => {
    api
      .get("/projects")
      .then(({ data }) => {
        setProjects(data);
        setSelectedId(data[0]?.id ?? null);
      })
      .catch(() => {
        setProjects([]);
        setError("Your projects could not be loaded. Refresh the page, or log out and back in.");
      });
    api
      .get("/auth/me")
      .then(({ data }) => setCurrentUser(data))
      .catch((err) => console.error("Error fetching user:", err));
  }, []);

  useEffect(() => {
    if (selectedId === null) return;
    let current = true;
    api
      .get(`/projects/${selectedId}/tasks`)
      .then(({ data }) => current && setLoaded({ projectId: selectedId, tasks: data }))
      .catch(() => current && setError("The tasks for this project could not be loaded."));
    return () => {
      current = false;
    };
  }, [selectedId]);

  const updateTasks = (projectId, change) =>
    setLoaded((prev) => (prev.projectId === projectId ? { ...prev, tasks: change(prev.tasks) } : prev));

  const selectProject = (id) => {
    setError("");
    setSelectedId(id);
  };

  const createProject = async (form) => {
    const { data } = await api.post("/projects", form);
    setProjects((prev) => [...prev, data]);
    selectProject(data.id);
    closeModal();
  };

  const createTask = async (form) => {
    const { data } = await api.post(`/projects/${selectedId}/tasks`, form);
    updateTasks(selectedId, (prev) => [...prev, data]);
    closeModal();
  };

  const completeTask = async (task) => {
    closeModal();
    setError("");
    try {
      await api.put(`/tasks/${task.id}/complete`);
      updateTasks(selectedId, (prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: true } : t)));
    } catch {
      setError(`“${task.title}” could not be marked as done. Please try again.`);
    }
  };

  const deleteTask = async (task) => {
    closeModal();
    setError("");
    try {
      await api.delete(`/tasks/${task.id}`);
      updateTasks(selectedId, (prev) => prev.filter((t) => t.id !== task.id));
    } catch {
      setError(`“${task.title}” could not be deleted. Please try again.`);
    }
  };

  return (
    <div className="dash">
      <aside className="dash-side">
        <Logo />
        <div className="dash-side-head">
          <h2>Projects</h2>
          <button type="button" className="icon-btn" onClick={() => setModal({ type: "project" })} aria-label="New project">
            <FolderPlus />
          </button>
        </div>
        <nav className="project-list" aria-label="Projects">
          {projects?.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-current={p.id === selectedId ? "true" : undefined}
              onClick={() => selectProject(p.id)}
            >
              <i />
              <span>{p.title}</span>
            </button>
          ))}
        </nav>
        <div className="dash-user">
          <span className="avatar" aria-hidden="true">{(currentUser?.name || "User").charAt(0).toUpperCase()}</span>
          <span className="dash-user-name">{currentUser?.name || "User"}</span>
          <button type="button" className="icon-btn" onClick={() => setShowLogout(true)} aria-label="Log out">
            <LogOut />
          </button>
        </div>
      </aside>

      <main className="dash-main">
        {error && <div className="alert dash-alert" role="alert">{error}</div>}

        {project && (
          <>
            <header className="project-head">
              <div className="project-head-row">
                <div>
                  <h1>{project.title}</h1>
                  <p>{project.description}</p>
                </div>
                <button type="button" className="btn btn-light" disabled={!tasks} onClick={() => setModal({ type: "task" })}>
                  <Plus />Add task
                </button>
              </div>
              <ProgressPill done={tasks?.filter((t) => t.completed).length ?? 0} total={tasks?.length ?? 0} />
            </header>
            <div className="dash-content">
              {tasks ? (
                <TaskList
                  key={selectedId}
                  tasks={tasks}
                  onAdd={() => setModal({ type: "task" })}
                  onComplete={(task) => setModal({ type: "complete", task })}
                  onDelete={(task) => setModal({ type: "delete", task })}
                />
              ) : (
                !error && <div className="skeleton" role="status" aria-label="Loading tasks"><i /><i /><i /></div>
              )}
            </div>
          </>
        )}

        {!projects && <div className="dash-content skeleton" role="status" aria-label="Loading projects"><i /><i /><i /></div>}

        {projects?.length === 0 && !error && (
          <div className="empty">
            <img src="/logo.svg" alt="" width="72" height="66" />
            <h1>Start your first project</h1>
            <p>A project holds the tasks for one goal. Give it a name and add tasks next.</p>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => setModal({ type: "project" })}>
              <Plus />New project
            </button>
          </div>
        )}
      </main>

      {modal?.type === "project" && <ProjectModal onCreate={createProject} onClose={closeModal} />}
      {modal?.type === "task" && <TaskModal onCreate={createTask} onClose={closeModal} />}
      {modal?.type === "complete" && (
        <ConfirmModal
          title="Mark as done?"
          text={`“${modal.task.title}” will move to Done. This can’t be reversed.`}
          action="Mark as done"
          onConfirm={() => completeTask(modal.task)}
          onClose={closeModal}
        />
      )}
      {modal?.type === "delete" && (
        <ConfirmModal
          title="Delete this task?"
          text={`“${modal.task.title}” will be removed for good.`}
          action="Delete task"
          danger
          onConfirm={() => deleteTask(modal.task)}
          onClose={closeModal}
        />
      )}
      {showLogout && <Logout setAuthToken={setAuthToken} setShowLogout={setShowLogout} />}
    </div>
  );
};

export default UserDashboard;
