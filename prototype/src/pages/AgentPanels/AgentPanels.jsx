import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { CloudSun, ShieldCheck, Plane, MapPin, UtensilsCrossed, Building2, AlertTriangle, Info, Lightbulb, Star } from 'lucide-react'
import Sidebar from '../../components/Layout/Sidebar'
import { agentData } from '../../data/mockAgents'
import './AgentPanels.css'

const agentTabs = [
  { id: 'weather', icon: <CloudSun size={18} />, label: 'Weather' },
  { id: 'safety', icon: <ShieldCheck size={18} />, label: 'Safety' },
  { id: 'transport', icon: <Plane size={18} />, label: 'Transport' },
  { id: 'tour', icon: <MapPin size={18} />, label: 'Tour Guide' },
  { id: 'food', icon: <UtensilsCrossed size={18} />, label: 'Food & Dining' },
  { id: 'accommodation', icon: <Building2 size={18} />, label: 'Stay' },
]

export default function AgentPanels() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('weather')
  const data = agentData[id]?.[activeTab]

  if (!data) return <div className="trip-layout"><Sidebar /><div className="page"><div className="container">Data not found</div></div></div>

  const renderWeatherContent = () => (
    <div className="agent-content animate-fade-in">
      <div className="weather-grid">
        {data.forecast.map((day, i) => (
          <div key={i} className="forecast-card glass-card">
            <div className="forecast-day">{day.day}</div>
            <div className="forecast-date">{new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
            <div className="forecast-icon">
              {day.icon === 'sun' ? <CloudSun size={32} className="text-amber" /> : <CloudRain size={32} className="text-blue" />}
            </div>
            <div className="forecast-temp">
              <span className="high">{day.high}°</span>
              <span className="low">{day.low}°</span>
            </div>
            <div className="forecast-cond">{day.condition}</div>
          </div>
        ))}
      </div>
      
      <div className="agent-insights glass-card mt-xl">
        <h3>Agent Recommendations</h3>
        <ul className="insight-list">
          {data.recommendations.map((rec, i) => (
            <li key={i}><Lightbulb size={16} className="text-teal" /> {rec}</li>
          ))}
        </ul>
      </div>
    </div>
  )

  const renderSafetyContent = () => (
    <div className="agent-content animate-fade-in">
      <div className={`advisory-banner ${data.advisoryLevel === 'Low Risk' ? 'safe' : 'warning'}`}>
        <ShieldCheck size={24} />
        <div>
          <h4>Current Advisory Level: {data.advisoryLevel}</h4>
          <p>{data.summary}</p>
        </div>
      </div>

      <div className="advisories-grid mt-xl">
        {data.advisories.map((adv, i) => (
          <div key={i} className={`advisory-card glass-card type-${adv.type}`}>
            <div className="adv-header">
              {adv.type === 'warning' ? <AlertTriangle size={18} /> : adv.type === 'tip' ? <Lightbulb size={18} /> : <Info size={18} />}
              <h4>{adv.title}</h4>
            </div>
            <p>{adv.description}</p>
          </div>
        ))}
      </div>
    </div>
  )

  const renderFoodContent = () => (
    <div className="agent-content animate-fade-in">
      <div className="restaurants-grid">
        {data.restaurants.map((rest, i) => (
          <div key={i} className="restaurant-card glass-card">
            <div className="rest-header">
              <h4>{rest.name}</h4>
              <div className="rest-rating">
                <Star size={14} className="text-amber" fill="currentColor" />
                {rest.rating}
              </div>
            </div>
            <div className="rest-meta">
              <span className="badge badge-teal">{rest.cuisine}</span>
              <span className="badge badge-blue">{rest.priceRange}</span>
            </div>
            <div className="rest-details">
              <p><MapPin size={14} /> {rest.location}</p>
              <p><UtensilsCrossed size={14} /> Specialty: {rest.specialty}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // Fallback for others just shows the summary
  const renderGenericContent = () => (
    <div className="agent-content animate-fade-in">
      <div className="glass-card" style={{ padding: 'var(--space-2xl)', textAlign: 'center' }}>
        <div style={{ color: data.color, marginBottom: 'var(--space-md)' }}>
          {agentTabs.find(t => t.id === activeTab)?.icon}
        </div>
        <h3 style={{ fontSize: 'var(--font-xl)', marginBottom: 'var(--space-sm)' }}>{data.agent} Recommendations</h3>
        <p style={{ color: 'var(--text-secondary)' }}>{data.summary}</p>
        <div className="mt-xl text-tertiary">
          (Detailed views for Transport, Accommodation, and Tour Guide follow similar patterns to Food and Safety.)
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch(activeTab) {
      case 'weather': return renderWeatherContent();
      case 'safety': return renderSafetyContent();
      case 'food': return renderFoodContent();
      default: return renderGenericContent();
    }
  }

  return (
    <div className="trip-layout">
      <Sidebar />
      <div className="page agent-panels-page">
        <div className="container">
          
          <div className="page-header">
            <div className="header-content">
              <h1 className="section-title">AI Agent Insights</h1>
              <p className="section-subtitle">Dive deep into the specific recommendations from each specialized agent.</p>
            </div>
          </div>

          <div className="agent-tabs">
            {agentTabs.map(tab => (
              <button
                key={tab.id}
                className={`agent-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="agent-panel-container glass-card">
            <div className="panel-header" style={{ borderBottomColor: `${data.color}30` }}>
              <div className="panel-title">
                <div className="panel-icon" style={{ backgroundColor: `${data.color}20`, color: data.color }}>
                  {agentTabs.find(t => t.id === activeTab)?.icon}
                </div>
                <div>
                  <h2>{data.agent}</h2>
                  <p>{data.summary}</p>
                </div>
              </div>
            </div>
            <div className="panel-body">
              {renderContent()}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
