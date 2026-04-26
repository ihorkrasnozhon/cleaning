import './App.css';
import TaskInProgress from "./pages/Task In Progress/TaskInProgress";
import TaskInProgress2 from "./pages/Task In Progress 2/TaskInProgress2";

import { Route, BrowserRouter, Routes} from "react-router-dom";

function App() {
  return (
      <BrowserRouter>
    <div className="App">
        <Routes>
            <Route path="/" element={<TaskInProgress/>} />
            <Route path="/progress2" element={<TaskInProgress2/>} />

        </Routes>
    </div>
      </BrowserRouter>
  );
}

export default App;
