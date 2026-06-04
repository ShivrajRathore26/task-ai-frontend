function TaskCard({ task }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        marginBottom: "10px",
      }}
    >
      <h3>{task.title}</h3>

      <p>{task.description}</p>
    </div>
  );
}

export default TaskCard;