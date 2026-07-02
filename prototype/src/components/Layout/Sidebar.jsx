import { NavLink, useParams } from 'react-router-dom'
import { CalendarDays, Cpu, PieChart, Briefcase, ChevronLeft } from 'lucide-react'
import { mockTrips } from '../../data/mockTrips'
import './Sidebar.css'

export default function Sidebar() {
  const { id } = useParams()
  const trip = mockTrips.find(t => t.id === id) || mockTrips[0]

  const links = [
    { to: `/trip/${id}`, label: 'Itinerary', icon: <CalendarDays size={18} />, end: true },
    { to: `/trip/${id}/agents`, label: 'Agent Panels', icon: <Cpu size={18} /> },
    { to: `/trip/${id}/budget`, label: 'Budget Breakdown', icon: <PieChart size={18} /> },
    { to: `/trip/${id}/packing`, label: 'Packing Checklist', icon: <Briefcase size={18} /> },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <NavLink to="/dashboard" className="back-link">
          <ChevronLeft size={16} />
          Back to Dashboard
        </NavLink>
        <div className="sidebar-trip-info">
          <h3>{trip.name}</h3>
          <p>{trip.dates.start} — {trip.dates.end}</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
