import { Link } from 'react-router-dom'
import { PlusCircle, MapPin, Calendar, Users, Wallet, Search, Filter, Plane, CheckCircle2, Clock, FileEdit } from 'lucide-react'
import { mockTrips } from '../../data/mockTrips'
import './Dashboard.css'

const statusConfig = {
  completed: { label: 'Completed', color: '#22c55e', icon: <CheckCircle2 size={14} /> },
  planning: { label: 'Planning', color: '#f59e0b', icon: <Clock size={14} /> },
  draft: { label: 'Draft', color: '#8b5cf6', icon: <FileEdit size={14} /> },
}

export default function Dashboard() {
  const totalBudget = mockTrips.reduce((a, t) => a + t.budget.total, 0)
  const upcoming = mockTrips.filter(t => t.status === 'planning').length

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div className="dash-header animate-fade-in-up">
          <div>
            <h1 className="section-title">Welcome back, Satyam 👋</h1>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>Here's an overview of your travel plans.</p>
          </div>
          <Link to="/plan/new" className="btn btn-primary">
            <PlusCircle size={18} />
            Plan New Trip
          </Link>
        </div>

        {/* Stats */}
        <div className="stats-row animate-fade-in-up delay-1">
          <div className="stat-card glass-card">
            <div className="stat-icon" style={{ background: 'rgba(0,212,170,0.1)', color: '#00d4aa' }}>
              <Plane size={22} />
            </div>
            <div>
              <div className="stat-value">{mockTrips.length}</div>
              <div className="stat-label">Total Trips</div>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
              <Clock size={22} />
            </div>
            <div>
              <div className="stat-value">{upcoming}</div>
              <div className="stat-label">Upcoming</div>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon" style={{ background: 'rgba(139,92,246,0.1)', color: '#8b5cf6' }}>
              <Wallet size={22} />
            </div>
            <div>
              <div className="stat-value">₹{(totalBudget / 1000).toFixed(0)}K</div>
              <div className="stat-label">Total Budget</div>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
              <CheckCircle2 size={22} />
            </div>
            <div>
              <div className="stat-value">{mockTrips.filter(t => t.status === 'completed').length}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="dash-toolbar animate-fade-in-up delay-2">
          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search trips..." />
          </div>
          <button className="btn btn-secondary">
            <Filter size={16} />
            Filter
          </button>
        </div>

        {/* Trip Cards */}
        <div className="trips-grid">
          {mockTrips.map((trip, i) => {
            const status = statusConfig[trip.status]
            return (
              <Link
                key={trip.id}
                to={trip.status === 'completed' ? `/trip/${trip.id}` : '/plan/new'}
                className={`trip-card glass-card animate-fade-in-up delay-${i + 3}`}
              >
                <div className="trip-image">
                  <img src={trip.image} alt={trip.destination} />
                  <div className="trip-badge" style={{ background: `${status.color}20`, color: status.color }}>
                    {status.icon}
                    {status.label}
                  </div>
                </div>
                <div className="trip-info">
                  <h3 className="trip-name">{trip.name}</h3>
                  <div className="trip-meta">
                    <span><MapPin size={14} /> {trip.destination}</span>
                    <span><Calendar size={14} /> {trip.days} days</span>
                    <span><Users size={14} /> {trip.travelers} travelers</span>
                  </div>
                  <div className="trip-interests">
                    {trip.interests.slice(0, 3).map(tag => (
                      <span key={tag} className="interest-tag">{tag}</span>
                    ))}
                    {trip.interests.length > 3 && (
                      <span className="interest-tag">+{trip.interests.length - 3}</span>
                    )}
                  </div>
                  <div className="trip-budget-bar">
                    <div className="budget-info">
                      <span>{trip.budget.currency}{trip.budget.spent.toLocaleString()} / {trip.budget.currency}{trip.budget.total.toLocaleString()}</span>
                      <span>{trip.budget.total > 0 ? Math.round((trip.budget.spent / trip.budget.total) * 100) : 0}%</span>
                    </div>
                    <div className="budget-track">
                      <div
                        className="budget-fill"
                        style={{ width: `${trip.budget.total > 0 ? (trip.budget.spent / trip.budget.total) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}

          {/* New Trip Card */}
          <Link to="/plan/new" className="trip-card trip-card-new glass-card animate-fade-in-up delay-6">
            <div className="new-trip-content">
              <div className="new-trip-icon">
                <PlusCircle size={40} />
              </div>
              <h3>Plan a New Trip</h3>
              <p>Let AI agents create your perfect itinerary</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
