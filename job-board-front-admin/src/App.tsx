import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Index from "scenes/Dashboard/Index/Index";
import Dashboard from "./scenes/Dashboard/Dashboard";

function App() {

  return (
      <Router>
        <Routes>
            <Route path="/" element={<Dashboard />}>
                <Route index element={<Index />} />
            </Route>
        </Routes>
      </Router>
  )
}

export default App
