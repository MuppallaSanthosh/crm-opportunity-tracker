import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AddOpportunity from "./pages/AddOpportunity";
import EditOpportunity from "./pages/EditOpportunity";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add" element={<AddOpportunity />} />
        <Route path="/edit/:id" element={<EditOpportunity />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;