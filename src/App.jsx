
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Statistics from "./pages/Statistics";
import "./App.css";
import TaskDetails from "./pages/TaskDetails";

// Componenta principala a aplicatiei
function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* Antetul aplicatiei */}
        <header>
          <h2>DailyBoost</h2>

          {/* Meniul de navigare */}
          <nav>
            <Link to="/">Home</Link>
            <Link to="/tasks">My Tasks</Link>
            <Link to="/stats">Statistics</Link>
          </nav>
        </header>

        {/* Configurarea rutelor */}
       
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/tasks" element={<Tasks />} />
  <Route path="/stats" element={<Statistics />} />

  {/* Ruta dinamica pentru detaliile activitatii */}
  <Route path="/tasks/:id" element={<TaskDetails />} />
</Routes>

      </div>
    </BrowserRouter>
  );
}

// Exportam componenta principala
export default App;
