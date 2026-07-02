import { Link, useLocation } from 'react-router-dom'
import { Compass, LayoutDashboard, PlusCircle, GitCompare, User, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const isLanding = location.pathname === '/'
  const isAuth = location.pathname === '/login' || location.pathname === '/register'

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { to: '/plan/new', label: 'New Trip', icon: <PlusCircle size={18} /> },
    { to: '/compare', label: 'Compare', icon: <GitCompare size={18} /> },
  ]

  return (
    <nav className={`navbar ${isLanding ? 'navbar-transparent' : ''}`}>
      <div className="navbar-inner container">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <Compass size={24} />
          </div>
          <span className="logo-text">TravelMind<span className="logo-ai">AI</span></span>
        </Link>

        {!isAuth && (
          <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </div>
        )}

        <div className="navbar-actions">
          {isLanding ? (
            <>
              <Link to="/login" className="btn btn-ghost">Sign In</Link>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </>
          ) : !isAuth ? (
            <div className="user-menu">
              <div className="user-avatar">
                <User size={18} />
              </div>
              <span className="user-name">Satyam</span>
            </div>
          ) : null}
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  )
}
