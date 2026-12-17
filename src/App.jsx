import { TaskProvider } from "./context/TaskContext";
import { createBrowserRouter, RouterProvider, Link } from "react-router";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Statistics from "./pages/Statistics";
import "./App.css";
import TaskDetails from "./pages/TaskDetails";
import Favorites from "./pages/Favorites";


function AppLayout({ children }) {
  return (
    <div className="app">
      <header>
        <h2>DailyBoost</h2>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/tasks">My Tasks</Link>
          <Link to="/stats">Statistics</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>
      </header>

      {children}
    </div>
  );
}


const router = createBrowserRouter([
 {
  path: "/",
  element: (
    <AppLayout>
      <Home />
    </AppLayout>
  ),
},
 {
  path: "/tasks",
  element: (
    <AppLayout>
      <Tasks />
    </AppLayout>
  ),
},
 {
  path: "/stats",
  element: (
    <AppLayout>
      <Statistics />
    </AppLayout>
  ),
},
  {
  path: "/favorites",
  element: (
    <AppLayout>
      <Favorites />
    </AppLayout>
  ),
},
  {
  path: "/tasks/:id",
  element: (
    <AppLayout>
      <TaskDetails />
    </AppLayout>
  ),
},
]);

// Componenta principala a aplicatiei
function App() {
  return (
    <TaskProvider>
      <RouterProvider router={router} />
    </TaskProvider>
  );
}

// Exportam componenta principala
export default App;
