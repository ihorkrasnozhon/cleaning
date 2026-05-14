import './App.css';
import TaskInProgress from "./pages/Task In Progress/TaskInProgress";
import TaskInProgress2 from "./pages/Task In Progress 2/TaskInProgress2";

import { Route, BrowserRouter, Routes} from "react-router-dom";
import {ThemeProvider} from "@mui/material/styles";
import theme from './theme';
import CustomTabsPage from "./pages/CustomTabs/CustomTabsPage";

function App() {
  return (
      <ThemeProvider theme={theme}>
      <BrowserRouter>
    <div className="App">
        <Routes>
            <Route path="/" element={<TaskInProgress/>} />
            <Route path="/progress2" element={<TaskInProgress2/>} />
            <Route path="/custom" element={<CustomTabsPage/>} />

        </Routes>
    </div>
      </BrowserRouter>
      </ThemeProvider>
  );
}

export default App;
