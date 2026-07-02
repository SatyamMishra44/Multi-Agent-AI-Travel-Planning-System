import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MapPin, Calendar, Users, Wallet, Plane, Building2, UtensilsCrossed, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react'
import { destinations, interestOptions } from '../../data/mockTrips'
import './PlanWizard.css'

export default function PlanWizard() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const totalSteps = 4

  const [formData, setFormData] = useState({
    destination: '',
    dates: { start: '', end: '' },
    travelers: 2,
    budget: 50000,
    interests: []
  })

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps))
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

  const handleGenerate = () => {
    // Navigate to progress screen to simulate agent orchestration
    navigate('/plan/progress')
  }

  const toggleInterest = (id) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(id) 
        ? prev.interests.filter(i => i !== id)
        : [...prev.interests, id]
    }))
  }

  return (
    <div className="page">
      <div className="container wizard-container">
        <div className="wizard-card glass-card animate-scale-in">
          
          {/* Stepper */}
          <div className="wizard-stepper">
            {[1, 2, 3, 4].map(num => (
              <div key={num} className={`step-indicator ${step >= num ? 'active' : ''} ${step === num ? 'current' : ''}`}>
                <div className="step-dot">{num}</div>
                {num < 4 && <div className="step-line" />}
              </div>
            ))}
          </div>

          <div className="wizard-content">
            {/* Step 1: Basics */}
            {step === 1 && (
              <div className="wizard-step animate-fade-in-right">
                <h2 className="step-title">Where do you want to go?</h2>
                <p className="step-subtitle">Select a destination and when you want to travel.</p>
                
                <div className="form-group mb-lg">
                  <label>Destination</label>
                  <div className="destinations-grid">
                    {destinations.map(dest => (
                      <div 
                        key={dest.name}
                        className={`destination-card ${formData.destination === dest.name ? 'selected' : ''}`}
                        onClick={() => setFormData({...formData, destination: dest.name})}
                      >
                        <span className="dest-emoji">{dest.emoji}</span>
                        <span className="dest-name">{dest.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="dates-row">
                  <div className="form-group">
                    <label>Start Date</label>
                    <div className="input-icon">
                      <Calendar size={18} />
                      <input 
                        type="date" 
                        value={formData.dates.start}
                        onChange={e => setFormData({...formData, dates: {...formData.dates, start: e.target.value}})}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>End Date</label>
                    <div className="input-icon">
                      <Calendar size={18} />
                      <input 
                        type="date" 
                        value={formData.dates.end}
                        onChange={e => setFormData({...formData, dates: {...formData.dates, end: e.target.value}})}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Travelers & Budget */}
            {step === 2 && (
              <div className="wizard-step animate-fade-in-right">
                <h2 className="step-title">Who's traveling and what's the budget?</h2>
                
                <div className="form-group mb-xl">
                  <label>Number of Travelers: {formData.travelers}</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    value={formData.travelers}
                    onChange={e => setFormData({...formData, travelers: parseInt(e.target.value)})}
                    className="slider"
                  />
                  <div className="slider-labels">
                    <span>Solo</span>
                    <span>Group (10)</span>
                  </div>
                </div>

                <div className="form-group mb-lg">
                  <label>Estimated Budget: ₹{formData.budget.toLocaleString()}</label>
                  <input 
                    type="range" 
                    min="10000" 
                    max="500000" 
                    step="5000"
                    value={formData.budget}
                    onChange={e => setFormData({...formData, budget: parseInt(e.target.value)})}
                    className="slider"
                  />
                  <div className="slider-labels">
                    <span>Budget</span>
                    <span>Luxury</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Interests */}
            {step === 3 && (
              <div className="wizard-step animate-fade-in-right">
                <h2 className="step-title">What are your interests?</h2>
                <p className="step-subtitle">Select all that apply. Our Tour Guide Agent will customize your itinerary.</p>
                
                <div className="interests-grid">
                  {interestOptions.map(interest => (
                    <div 
                      key={interest.id}
                      className={`interest-card ${formData.interests.includes(interest.id) ? 'selected' : ''}`}
                      onClick={() => toggleInterest(interest.id)}
                    >
                      <span className="interest-emoji">{interest.emoji}</span>
                      <span className="interest-label">{interest.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="wizard-step animate-fade-in-right">
                <h2 className="step-title">Review & Generate</h2>
                <p className="step-subtitle">Our 6 AI agents will now collaborate to build your perfect trip.</p>
                
                <div className="review-box">
                  <div className="review-item">
                    <MapPin size={18} className="text-teal" />
                    <div>
                      <div className="review-label">Destination</div>
                      <div className="review-value">{formData.destination || 'Goa, India'}</div>
                    </div>
                  </div>
                  <div className="review-item">
                    <Calendar size={18} className="text-purple" />
                    <div>
                      <div className="review-label">Dates</div>
                      <div className="review-value">July 15 - July 20, 2026</div>
                    </div>
                  </div>
                  <div className="review-item">
                    <Users size={18} className="text-blue" />
                    <div>
                      <div className="review-label">Travelers</div>
                      <div className="review-value">{formData.travelers} People</div>
                    </div>
                  </div>
                  <div className="review-item">
                    <Wallet size={18} className="text-amber" />
                    <div>
                      <div className="review-label">Budget</div>
                      <div className="review-value">₹{formData.budget.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="wizard-actions">
            <button 
              className={`btn btn-ghost ${step === 1 ? 'invisible' : ''}`}
              onClick={prevStep}
              disabled={step === 1}
            >
              <ArrowLeft size={18} />
              Back
            </button>
            
            {step < totalSteps ? (
              <button className="btn btn-primary" onClick={nextStep}>
                Next Step
                <ArrowRight size={18} />
              </button>
            ) : (
              <button className="btn btn-primary btn-generate" onClick={handleGenerate}>
                <Sparkles size={18} />
                Generate Itinerary
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
