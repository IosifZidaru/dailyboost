
import { useState, useEffect } from "react";
import { Link } from "react-router";

// Componenta pentru gestionarea activitatilor
function Tasks() {

  // Incarcam activitatile salvate in browser
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("dailyboost-tasks");

  return savedTasks ? JSON.parse(savedTasks) : [];
});
 

  // Textul introdus de utilizator
  const [taskName, setTaskName] = useState("");

// Salvam activitatile la fiecare modificare
useEffect(() => {
  localStorage.setItem(
    "dailyboost-tasks",
    JSON.stringify(tasks)
  );
}, [tasks]);

  // Functia pentru adaugarea unei activitati
  function addTask() {
    if (taskName.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: taskName,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTaskName("");
  }

  // Marcheaza sau demarcheaza o activitate
  function toggleTask(id) {
    setTasks(tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  }

  // Sterge activitatea selectata
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <main>
      <h1>My Tasks</h1>
      <p>Manage your daily tasks here.</p>

      {/* Formularul pentru activitati */}
      <div className="task-form">
        <input
          type="text"
          placeholder="Enter a new task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      {/* Afisarea activitatilor */}
      <div className="task-list">
        {tasks.length === 0 ? (
          <p>No tasks added yet.</p>
        ) : (
          tasks.map((task) => (
  <div className="task-item" key={task.id}>
    <span
      style={{
        textDecoration: task.completed
          ? "line-through"
          : "none"
      }}
    >
      {task.title}
    </span>

    <button onClick={() => toggleTask(task.id)}>
      {task.completed ? "Undo" : "Complete"}
    </button>

   <button
  className="delete-btn"
  onClick={() => deleteTask(task.id)}
>
  Delete
</button>

{/* Deschidem detaliile activitatii */}
<Link
  to={`/tasks/${task.id}`}
  className="details-btn"
>
  Details
</Link>

</div>
))
)}
</div>
</main>
  );
}

// Exportam componenta
export default Tasks;


