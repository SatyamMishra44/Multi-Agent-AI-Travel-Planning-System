import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, CircleDashed, Loader2, Compass } from 'lucide-react'
import { agentList } from '../../data/mockAgents'
import './PlanProgress.css'

export default function PlanProgress() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)
  const [activeAgent, setActiveAgent] = useState(0)

  useEffect(() => {
    // Simulate orchestration progress
    const totalTime = 6000 // 6 seconds for demo
    const intervalTime = totalTime / 100
    
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => navigate('/trip/trip-1'), 500)
          return 100
        }
        return prev + 1
      })
    }, intervalTime)

    // Simulate agent activation sequence
    const agentInterval = setInterval(() => {
      setActiveAgent(prev => Math.min(prev + 1, agentList.length - 1))
    }, totalTime / agentList.length)

    return () => {
      clearInterval(timer)
      clearInterval(agentInterval)
    }
  }, [navigate])

  return (
    <div className="page progress-page">
      <div className="container">
        <div className="progress-header animate-fade-in-down">
          <div className="progress-logo">
            <Compass size={48} className={progress < 100 ? 'animate-spin-slow' : ''} />
          </div>
          <h1 className="section-title">
            {progress < 100 ? 'Agents are planning your trip...' : 'Itinerary Ready!'}
          </h1>
          <div className="main-progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="progress-text">{progress}% Complete</p>
        </div>

        <div className="orchestration-grid">
          {agentList.map((agent, i) => {
            let status = 'pending' // pending, running, completed
            if (i < activeAgent) status = 'completed'
            else if (i === activeAgent) status = 'running'

            return (
              <div 
                key={agent.id} 
                className={`agent-status-card glass-card ${status} animate-fade-in-up delay-${i + 1}`}
                style={{ '--agent-color': agent.color }}
              >
                <div className="status-icon">
                  {status === 'completed' && <CheckCircle2 size={24} color={agent.color} />}
                  {status === 'running' && <Loader2 size={24} className="animate-spin" color={agent.color} />}
                  {status === 'pending' && <CircleDashed size={24} color="var(--text-tertiary)" />}
                </div>
                <div className="status-info">
                  <h3>{agent.name}</h3>
                  <p>
                    {status === 'completed' && 'Data processed successfully'}
                    {status === 'running' && 'Analyzing data...'}
                    {status === 'pending' && 'Waiting in queue...'}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
