import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import HR from "./pages/HR";
import Finance from "./pages/Finance";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  const isLoggedIn = true;
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/departments" element={<Departments />}>
          <Route path="hr" element={<HR />} />
          <Route path="finance" element={<Finance />} />
        </Route>
        <Route
          path="/profile/:id"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;