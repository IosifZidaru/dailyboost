import { useState, useEffect } from "react";

// Componenta pentru pagina de statistici
function Statistics() {

  // Citim activitatile salvate
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem("dailyboost-tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Calculam statisticile
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  // Calculam procentul activitatilor finalizate
const progress = totalTasks === 0
  ? 0
  : Math.round((completedTasks / totalTasks) * 100);

  return (
    <main>
      {/* Titlul paginii */}
      <h1>My Statistics</h1>

      {/* Descrierea paginii */}
      <p>Track your daily progress.</p>

      {/* Sectiunea pentru statistici */}
      <div className="statistics">
        <div className="stat-card">
          <h2>Total Tasks</h2>
          <p>{totalTasks}</p>
        </div>

        <div className="stat-card">
          <h2>Completed Tasks</h2>
         <p>{completedTasks}</p>
        </div>

        <div className="stat-card">
          <h2>Pending Tasks</h2>
          <p>{pendingTasks}</p>
        </div>
      </div>


  {/* Afisam progresul activitatilor */}
<div className="progress-section">
  <h2>Daily Progress</h2>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${progress}%` }}
    ></div>
  </div>

  <p>{progress}% completed</p>
</div>

  
    </main>
  );
}

// Exportam componenta Statistics
export default Statistics;
