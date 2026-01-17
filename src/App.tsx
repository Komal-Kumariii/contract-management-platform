import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import BlueprintPage from "./pages/BlueprintPage";
import CreateContractPage from "./pages/CreateContractPage";
import ContractDetailPage from "./pages/ContractDetailPage";
import "./styles/app.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Dashboard</Link>
        <Link to="/blueprints">Blueprints</Link>
        <Link to="/create">Create Contract</Link>
      </nav>

    <div className="container"> 
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/blueprints" element={<BlueprintPage />} />
        <Route path="/create" element={<CreateContractPage />} />
        <Route path="/contract/:id" element={<ContractDetailPage />} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;



