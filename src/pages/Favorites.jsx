
import { Link } from "react-router";
import { useTasks } from "../context/TaskContext";

function Favorites() {
  const { tasks, toggleFavorite } = useTasks();

  const favoriteTasks = tasks.filter((task) => task.favorite);

  return (
    <main>
      <h1>My Favorites</h1>
      <p>Your favorite tasks in one place.</p>

      {favoriteTasks.length === 0 ? (
        <p>No favorite tasks yet.</p>
      ) : (
        <div className="task-list">
          {favoriteTasks.map((task) => (
            <div className="task-item" key={task.id}>
              <span>{task.title}</span>

              <button
                className="favorite-btn"
                onClick={() => toggleFavorite(task.id)}
              >
                ❤️ Remove
              </button>

              <Link to={`/tasks/${task.id}`}>
                Details
              </Link>
            </div>
          ))}
        </div>
      )}

      <Link to="/tasks">Back to Tasks</Link>
    </main>
  );
}

export default Favorites;
