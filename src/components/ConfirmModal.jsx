import Modal from "./Modal";

function ConfirmModal({ title, text, action, danger = false, onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <p className="modal-text">{text}</p>
      <div className="modal-foot">
        <button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button>
        <button type="button" className={`btn ${danger ? "btn-danger" : "btn-primary"}`} onClick={onConfirm}>
          {action}
        </button>
      </div>
    </Modal>
  );
}

export default ConfirmModal;
