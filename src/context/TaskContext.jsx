
import { createContext, useContext, useReducer, useEffect } from "react";
import { taskReducer } from "./taskReducer";

// Cream contextul global
const TaskContext = createContext(null);

// Componenta care distribuie activitatile in aplicatie
export function TaskProvider({ children }) {
 const [tasks, dispatch] = useReducer(
  taskReducer,
  [],
  () => {
    const savedTasks = localStorage.getItem("dailyboost-tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  }
);

  // Salvam activitatile in browser
  useEffect(() => {
    localStorage.setItem(
      "dailyboost-tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // Adaugam o activitate
  function addTask(title) {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      favorite: false,
    };

    dispatch({
  type: "ADD_TASK",
  payload: newTask,
});
  }

  // Marcam activitatea ca finalizata sau nefinalizata
  function toggleTask(id) {
  dispatch({
    type: "TOGGLE_TASK",
    payload: id,
  });
}

  // Stergem o activitate
  function deleteTask(id) {
  dispatch({
    type: "DELETE_TASK",
    payload: id,
  });
}

  // Adaugam sau eliminam o activitate din favorite
  function toggleFavorite(id) {
  dispatch({
    type: "TOGGLE_FAVORITE",
    payload: id,
  });
}

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        toggleFavorite,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

// Folosim contextul in orice pagina
export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used inside TaskProvider");
  }

  return context;
}
