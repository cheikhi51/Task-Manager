import { useState } from "react";
import Modal from "./Modal";

function ProjectModal({ onCreate, onClose }) {
  const [form, setForm] = useState({ title: "", description: "" });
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
      setError("The project could not be created. Please try again.");
      setSaving(false);
    }
  };

  return (
    <Modal title="New project" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        {error && <div className="alert" role="alert">{error}</div>}
        <label>Project name<input name="title" value={form.title} onChange={handleChange} required autoFocus /></label>
        <label>
          Description
          <textarea name="description" rows="3" value={form.description} onChange={handleChange} required />
        </label>
        <div className="modal-foot">
          <button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Creating…" : "Create project"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ProjectModal;
