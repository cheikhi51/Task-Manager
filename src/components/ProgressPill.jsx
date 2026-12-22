function ProgressPill({ done, total }) {
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="progress">
      <span className="progress-dot">{percent}%</span>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Tasks completed"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
        <span className="progress-text">{done} of {total} done</span>
      </div>
    </div>
  );
}

export default ProgressPill;
