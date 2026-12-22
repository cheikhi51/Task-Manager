import { useState } from "react";
import Modal from "./Modal";

const PRIORITIES = [["HIGH", "High"], ["MEDIUM", "Medium"], ["LOW", "Low"]];

function TaskModal({ onCreate, onClose }) {
  const [form, setForm] = useState({ title: "", description: "", priority: "MEDIUM", dueDate: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onCreate(form);
    } catch {
      setError("The task could not be created. Please try again.");
      setSaving(false);
    }
  };

  return (
    <Modal title="New task" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        {error && <div className="alert" role="alert">{error}</div>}
        <label>Task title<input name="title" value={form.title} onChange={handleChange} required autoFocus /></label>
        <label>
          Description
          <textarea name="description" rows="3" value={form.description} onChange={handleChange} required />
        </label>
        <fieldset className="priority-picker">
          <legend>Priority</legend>
          {PRIORITIES.map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="priority"
                value={value}
                checked={form.priority === value}
                onChange={handleChange}
              />
              <span className={`priority ${value.toLowerCase()}`}>{label}</span>
            </label>
          ))}
        </fieldset>
        <label>Due date (optional)<input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} /></label>
        <div className="modal-foot">
          <button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Creating…" : "Create task"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default TaskModal;
