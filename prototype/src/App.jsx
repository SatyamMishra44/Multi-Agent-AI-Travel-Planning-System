import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Layout/Navbar'
import Landing from './pages/Landing/Landing'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Dashboard from './pages/Dashboard/Dashboard'
import PlanWizard from './pages/PlanWizard/PlanWizard'
import PlanProgress from './pages/PlanProgress/PlanProgress'
import Itinerary from './pages/Itinerary/Itinerary'
import AgentPanels from './pages/AgentPanels/AgentPanels'
import Budget from './pages/Budget/Budget'
import Packing from './pages/Packing/Packing'
import Compare from './pages/Compare/Compare'

function App() {
  return (
    <>
      <div className="gradient-mesh" />
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/plan/new" element={<PlanWizard />} />
        <Route path="/plan/progress" element={<PlanProgress />} />
        <Route path="/trip/:id" element={<Itinerary />} />
        <Route path="/trip/:id/agents" element={<AgentPanels />} />
        <Route path="/trip/:id/budget" element={<Budget />} />
        <Route path="/trip/:id/packing" element={<Packing />} />
        <Route path="/compare" element={<Compare />} />
      </Routes>
    </>
  )
}

export default App
