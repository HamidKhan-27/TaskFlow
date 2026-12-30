// App.jsx
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Calender from "./pages/Calender";
import Settings from "./pages/Settings";
import { Route, Routes } from "react-router-dom";
function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/calendar" element={<Calender />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
export default App;
