import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import HomePage from "./pages/HomePage";
import ResultsPage from "./pages/ResultsPage";
import EquipmentDetailPage from "./pages/EquipmentDetailPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="equipment/:id" element={<EquipmentDetailPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
