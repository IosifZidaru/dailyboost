
import { Link, useParams } from "react-router";

// Componenta pentru detaliile unei activitati
function TaskDetails() {
  // Preluam ID-ul activitatii din adresa URL
  const { id } = useParams();

  // Citim activitatile salvate
  const savedTasks = localStorage.getItem("dailyboost-tasks");
  const tasks = savedTasks ? JSON.parse(savedTasks) : [];

  // Cautam activitatea cu ID-ul selectat
  const task = tasks.find(
    (item) => String(item.id) === id
  );

  // Afisam un mesaj daca activitatea nu exista
  if (!task) {
    return (
      <main>
        <h1>Task Not Found</h1>
        <p>This task does not exist.</p>
        <Link to="/tasks">Back to Tasks</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Task Details</h1>

      {/* Afisam informatiile activitatii */}
      <div className="task-details">
        <h2>{task.title}</h2>

        <p>
          Status: {task.completed ? "Completed" : "Pending"}
        </p>

        <p>Task ID: {task.id}</p>
      </div>

      {/* Revenim la lista activitatilor */}
      <Link to="/tasks">Back to Tasks</Link>
    </main>
  );
}

export default TaskDetails;
