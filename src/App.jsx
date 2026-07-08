import { Routes, Route } from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Borrowers from "./pages/Borrowers";
import Lenders from "./pages/Lenders";
import Applications from "./pages/Applications";
import AIMatches from "./pages/AIMatches";
import Reports from "./pages/Reports";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="borrowers" element={<Borrowers />} />
        <Route path="lenders" element={<Lenders />} />
        <Route path="applications" element={<Applications />} />
        <Route path="aimatches" element={<AIMatches />} />
        <Route path="reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}

export default App;