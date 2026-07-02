import { Link } from 'react-router-dom'
import { CloudSun, ShieldCheck, Plane, MapPin, UtensilsCrossed, Building2, Sparkles, ArrowRight, Zap, Globe, Clock, Users } from 'lucide-react'
import './Landing.css'

const agents = [
  { icon: <CloudSun size={28} />, name: 'Weather Agent', desc: 'Real-time weather analysis with packing recommendations', color: '#06b6d4' },
  { icon: <ShieldCheck size={28} />, name: 'Safety Agent', desc: 'Travel advisories, permits, and safety alerts', color: '#f43f5e' },
  { icon: <Plane size={28} />, name: 'Transport Agent', desc: 'Optimal routes, flights, trains & local transit', color: '#8b5cf6' },
  { icon: <MapPin size={28} />, name: 'Tour Guide Agent', desc: 'Curated attractions ranked by your interests', color: '#f59e0b' },
  { icon: <UtensilsCrossed size={28} />, name: 'Food Agent', desc: 'Local cuisine, restaurants & meal planning', color: '#22c55e' },
  { icon: <Building2 size={28} />, name: 'Accommodation Agent', desc: 'Hotels, hostels & stays within your budget', color: '#3b82f6' },
]

const stats = [
  { icon: <Users size={24} />, value: '50K+', label: 'Trips Planned' },
  { icon: <Globe size={24} />, value: '200+', label: 'Destinations' },
  { icon: <Zap size={24} />, value: '<30s', label: 'Generation Time' },
  { icon: <Clock size={24} />, value: '99%', label: 'Uptime' },
]

export default function Landing() {
  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
        </div>
        <div className="container hero-content">
          <div className="hero-badge animate-fade-in-down">
            <Sparkles size={14} />
            Powered by Multi-Agent AI
          </div>
          <h1 className="hero-title animate-fade-in-up delay-1">
            Your Journey, <br />
            <span className="gradient-text">Intelligently Planned</span>
          </h1>
          <p className="hero-subtitle animate-fade-in-up delay-2">
            6 specialized AI agents collaborate to create your perfect travel itinerary.
            Weather-aware, budget-optimized, and safety-checked — in under 30 seconds.
          </p>
          <div className="hero-actions animate-fade-in-up delay-3">
            <Link to="/plan/new" className="btn btn-primary btn-lg">
              Plan Your Trip
              <ArrowRight size={18} />
            </Link>
            <Link to="/dashboard" className="btn btn-secondary btn-lg">
              View Demo
            </Link>
          </div>
          <div className="hero-stats animate-fade-in-up delay-4">
            {stats.map((stat, i) => (
              <div key={i} className="hero-stat">
                <div className="hero-stat-icon">{stat.icon}</div>
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <section className="agents-section">
        <div className="container">
          <h2 className="section-title animate-fade-in-up">Meet Your AI Agents</h2>
          <p className="section-subtitle animate-fade-in-up delay-1">
            Each agent specializes in a critical aspect of travel planning, working together seamlessly.
          </p>
          <div className="agents-grid">
            {agents.map((agent, i) => (
              <div
                key={i}
                className={`agent-card glass-card animate-fade-in-up delay-${i + 1}`}
                style={{ '--agent-color': agent.color }}
              >
                <div className="agent-icon" style={{ background: `${agent.color}15`, color: agent.color }}>
                  {agent.icon}
                </div>
                <h3 className="agent-name">{agent.name}</h3>
                <p className="agent-desc">{agent.desc}</p>
                <div className="agent-glow" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-section">
        <div className="container">
          <h2 className="section-title animate-fade-in-up">How It Works</h2>
          <p className="section-subtitle animate-fade-in-up delay-1">
            From preferences to perfect itinerary in 3 simple steps.
          </p>
          <div className="steps-grid">
            <div className="step-card glass-card animate-fade-in-up delay-2">
              <div className="step-number">01</div>
              <h3>Share Your Preferences</h3>
              <p>Tell us your destination, dates, budget, interests, and travel style.</p>
            </div>
            <div className="step-connector animate-fade-in delay-3">
              <ArrowRight size={24} />
            </div>
            <div className="step-card glass-card animate-fade-in-up delay-3">
              <div className="step-number">02</div>
              <h3>Agents Collaborate</h3>
              <p>6 AI agents work in parallel — analyzing weather, safety, transport, and more.</p>
            </div>
            <div className="step-connector animate-fade-in delay-4">
              <ArrowRight size={24} />
            </div>
            <div className="step-card glass-card animate-fade-in-up delay-4">
              <div className="step-number">03</div>
              <h3>Get Your Itinerary</h3>
              <p>Receive a day-wise plan with budget tracking, packing list, and agent insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card glass-card animate-fade-in-up">
            <h2>Ready to Plan Your Next Adventure?</h2>
            <p>Join thousands of travelers who plan smarter with AI.</p>
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started Free
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <p>© 2026 TravelMind AI — Multi-Agent Travel Planning System</p>
        </div>
      </footer>
    </div>
  )
}
