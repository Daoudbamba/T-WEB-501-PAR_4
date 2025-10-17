import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import { PrivateRoute } from "./components/PrivateRoute/PrivateRoute";
import Dashboard from "./scenes/Dashboard/Dashboard";
import Index from "scenes/Dashboard/Index/Index";
import Users from "scenes/Dashboard/Users/Users";
import Applications from "scenes/Dashboard/Applications/Applications";
import Login from "./scenes/Login/Login";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public route - Login */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes - Dashboard */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          >
            <Route index element={<Index />} />
            <Route path="users" element={<Users />} />
            <Route path="applications" element={<Applications />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
