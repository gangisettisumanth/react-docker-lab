
function TaskList({ tasks, onComplete, onDelete }) {
  return (
    <div>
      <h3>My Tasks</h3>

      {tasks.map((task) => (
        <div className="task" key={task.id}>
          <span>{task.title}</span>

          <button
            onClick={() => onComplete(task.id)}
            disabled={task.completed}
          >
            {task.completed ? "Completed" : "Complete"}
          </button>

          <button onClick={() => onDelete(task.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
