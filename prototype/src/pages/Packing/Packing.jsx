import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Check, CloudSun, MapPin } from 'lucide-react'
import Sidebar from '../../components/Layout/Sidebar'
import { agentData } from '../../data/mockAgents'
import './Packing.css'

const categories = [
  {
    id: 'weather',
    label: 'Weather Specific',
    icon: <CloudSun size={18} />,
    color: '#06b6d4',
  },
  {
    id: 'activity',
    label: 'Activity Specific',
    icon: <MapPin size={18} />,
    color: '#f59e0b',
  },
  {
    id: 'essentials',
    label: 'Essentials',
    icon: <Check size={18} />,
    color: '#8b5cf6',
  }
]

export default function Packing() {
  const { id } = useParams()
  const [checkedItems, setCheckedItems] = useState({})
  
  // Combine weather suggestions with standard ones
  const weatherSuggestions = agentData[id]?.weather?.packingSuggestions || []
  
  const packingList = {
    weather: weatherSuggestions,
    activity: [
      'Comfortable walking shoes',
      'Daypack for sightseeing',
      'Action camera / GoPro',
      'Power bank'
    ],
    essentials: [
      'ID / Passport',
      'Travel insurance documents',
      'Medications & First Aid',
      'Phone chargers & adapters',
      'Toiletries kit',
      'Cash & Credit Cards'
    ]
  }

  const toggleItem = (category, item) => {
    const key = `${category}-${item}`
    setCheckedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const getTotalItems = () => Object.values(packingList).flat().length
  const getCheckedCount = () => Object.values(checkedItems).filter(Boolean).length
  const progress = getTotalItems() > 0 ? (getCheckedCount() / getTotalItems()) * 100 : 0

  return (
    <div className="trip-layout">
      <Sidebar />
      <div className="page packing-page">
        <div className="container">
          
          <div className="page-header">
            <div className="header-content">
              <h1 className="section-title">Packing Checklist</h1>
              <p className="section-subtitle">Dynamically generated based on your destination's weather and planned activities.</p>
            </div>
          </div>

          <div className="packing-progress glass-card animate-fade-in-up">
            <div className="progress-info">
              <h3>Packing Progress</h3>
              <span>{getCheckedCount()} of {getTotalItems()} packed</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="packing-grid animate-fade-in-up delay-1">
            {categories.map(cat => (
              <div key={cat.id} className="packing-category glass-card">
                <div className="cat-header" style={{ color: cat.color }}>
                  <div className="cat-icon" style={{ background: `${cat.color}20` }}>
                    {cat.icon}
                  </div>
                  <h3>{cat.label}</h3>
                </div>
                <div className="cat-items">
                  {packingList[cat.id].map(item => {
                    const key = `${cat.id}-${item}`
                    const isChecked = checkedItems[key]
                    return (
                      <label key={item} className={`pack-item ${isChecked ? 'checked' : ''}`}>
                        <div className="checkbox">
                          {isChecked && <Check size={14} />}
                        </div>
                        <input 
                          type="checkbox" 
                          hidden 
                          checked={isChecked || false} 
                          onChange={() => toggleItem(cat.id, item)} 
                        />
                        <span>{item}</span>
                      </label>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
