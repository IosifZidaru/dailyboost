
import { useState } from "react";
import { Link } from "react-router";
import { useTasks } from "../context/TaskContext";

// Componenta pentru gestionarea activitatilor
function Tasks() {

  // Preluam activitatile si functiile din Context API
const {
  tasks,
  addTask: addTaskToContext,
  toggleTask,
  deleteTask,
  toggleFavorite,
} = useTasks();
 
  // Textul introdus de utilizator
  const [taskName, setTaskName] = useState("");

 // Adaugam activitatea prin Context API
function handleAddTask() {
  if (!taskName.trim()) return;

  addTaskToContext(taskName);
  setTaskName("");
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

       <button onClick={handleAddTask}>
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
    </button><button
  className="favorite-btn"
  onClick={() => toggleFavorite(task.id)}
>
  {task.favorite ? "❤️ Unfavorite" : "🤍 Favorite"}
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


