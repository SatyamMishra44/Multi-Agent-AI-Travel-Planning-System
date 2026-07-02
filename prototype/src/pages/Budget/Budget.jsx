import { useParams } from 'react-router-dom'
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { Wallet, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react'
import Sidebar from '../../components/Layout/Sidebar'
import { mockTrips } from '../../data/mockTrips'
import './Budget.css'

export default function Budget() {
  const { id } = useParams()
  const trip = mockTrips.find(t => t.id === id) || mockTrips[0]
  const breakdown = trip.budgetBreakdown

  const pieData = [
    { name: 'Transport', value: breakdown.transportation, color: '#8b5cf6' },
    { name: 'Stay', value: breakdown.accommodation, color: '#3b82f6' },
    { name: 'Food', value: breakdown.food, color: '#22c55e' },
    { name: 'Activities', value: breakdown.activities, color: '#f59e0b' },
    { name: 'Shopping', value: breakdown.shopping, color: '#ec4899' },
  ]

  const barData = trip.itinerary.map(day => ({
    name: `Day ${day.day}`,
    cost: day.activities.reduce((sum, act) => sum + act.cost, 0),
    food: day.activities.filter(a => a.type === 'food').reduce((sum, act) => sum + act.cost, 0),
    activities: day.activities.filter(a => a.type !== 'food' && a.type !== 'accommodation' && a.type !== 'transport').reduce((sum, act) => sum + act.cost, 0),
  }))

  const isOverBudget = trip.budget.spent > trip.budget.total
  const remaining = trip.budget.total - trip.budget.spent

  const formatCurrency = (value) => `${trip.budget.currency}${value.toLocaleString()}`

  return (
    <div className="trip-layout">
      <Sidebar />
      <div className="page budget-page">
        <div className="container">
          
          <div className="page-header">
            <div className="header-content">
              <h1 className="section-title">Budget Breakdown</h1>
              <p className="section-subtitle">Detailed view of your estimated expenses across categories.</p>
            </div>
          </div>

          <div className={`budget-alert ${isOverBudget ? 'alert-danger' : 'alert-success'} animate-fade-in-up`}>
            {isOverBudget ? <AlertCircle size={24} /> : <CheckCircle2 size={24} />}
            <div className="alert-content">
              <h3>{isOverBudget ? 'Over Budget Warning' : 'Within Budget Limits'}</h3>
              <p>
                {isOverBudget 
                  ? `Your estimated expenses exceed your budget by ${formatCurrency(Math.abs(remaining))}. Consider reviewing accommodation or activities.`
                  : `Great! Your planned itinerary is currently ${formatCurrency(remaining)} under your total budget.`}
              </p>
            </div>
          </div>

          <div className="budget-overview-cards animate-fade-in-up delay-1">
            <div className="glass-card b-card">
              <div className="b-icon" style={{color: '#8b5cf6', background: 'rgba(139,92,246,0.1)'}}><Wallet size={24} /></div>
              <div>
                <div className="b-label">Total Budget</div>
                <div className="b-value">{formatCurrency(trip.budget.total)}</div>
              </div>
            </div>
            <div className="glass-card b-card">
              <div className="b-icon" style={{color: '#f59e0b', background: 'rgba(245,158,11,0.1)'}}><TrendingUp size={24} /></div>
              <div>
                <div className="b-label">Estimated Spend</div>
                <div className="b-value">{formatCurrency(trip.budget.spent)}</div>
              </div>
            </div>
          </div>

          <div className="charts-grid animate-fade-in-up delay-2">
            <div className="glass-card chart-container">
              <h3>Expense by Category</h3>
              <div className="pie-wrapper">
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => formatCurrency(value)}
                      contentStyle={{ background: '#0d1129', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="pie-legend">
                  {pieData.map(item => (
                    <div key={item.name} className="legend-item">
                      <div className="legend-color" style={{ background: item.color }} />
                      <div className="legend-text">
                        <span className="legend-name">{item.name}</span>
                        <span className="legend-val">{formatCurrency(item.value)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card chart-container">
              <h3>Daily Spend Estimate</h3>
              <div className="bar-wrapper" style={{ height: 300, marginTop: '20px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" axisLine={false} tickLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.5)" axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                    <Tooltip 
                      formatter={(value) => formatCurrency(value)}
                      contentStyle={{ background: '#0d1129', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    />
                    <Bar dataKey="food" name="Food" stackId="a" fill="#22c55e" radius={[0, 0, 4, 4]} />
                    <Bar dataKey="activities" name="Activities" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
