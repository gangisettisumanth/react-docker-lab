
import { useState } from "react";
import Navbar from "./components/Navbar";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React", completed: true },
    { id: 2, title: "Learn Docker", completed: false },
    { id: 3, title: "Deploy React App", completed: false }
  ]);

  const [taskName, setTaskName] = useState("");

  const addTask = () => {
    if (!taskName.trim()) return;

    setTasks((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: taskName,
        completed: false
      }
    ]);

    setTaskName("");
  };

  const completeTask = (id) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: true }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  };

  return (
    <>
      <Navbar />

      <main className="container">
        <h1>Task Management</h1>

        <h3>Total Tasks: {tasks.length}</h3>

        <h3>
          Completed: {tasks.filter(t => t.completed).length}
        </h3>

        <div>
          <input
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="Enter task name"
          />

          <button onClick={addTask}>Add Task</button>
        </div>

        <TaskList
          tasks={tasks}
          onComplete={completeTask}
          onDelete={deleteTask}
        />
      </main>
    </>
  );
}

export default App;
