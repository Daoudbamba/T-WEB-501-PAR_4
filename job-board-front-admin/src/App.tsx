import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import { PrivateRoute } from "./components/PrivateRoute/PrivateRoute";
import Dashboard from "./scenes/Dashboard/Dashboard";
import Index from "scenes/Dashboard/Index/Index";
import Users from "scenes/Dashboard/Users/Users";
import Applications from "scenes/Dashboard/Applications/Applications";
import Categories from "scenes/Dashboard/Categories/Categories";
import Companies from "scenes/Dashboard/Companies/Companies";
import JobOffers from "scenes/Dashboard/JobOffers/JobOffers";
import Login from "./scenes/Login/Login";
import NotFound from "./scenes/NotFound/NotFound";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public route */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes */}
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
            <Route path="categories" element={<Categories />} />
            <Route path="companies" element={<Companies />} />
            <Route path="job-offers" element={<JobOffers />} />
          </Route>

          {/* Catch all unknown routes */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
