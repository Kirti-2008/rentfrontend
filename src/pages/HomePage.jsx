import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { fetchRecommendations } from '../services/api'

const CITIES = ['Pune', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Delhi', 'Kolkata', 'Ahmedabad', 'Noida', 'Gurgaon']
const FURNISHING_OPTIONS = ['Furnished', 'Semi-Furnished', 'Unfurnished']

const initialForm = {
  city: 'Pune',
  beds: 2,
  max_rent: 22000,
  locality: 'Hinjewadi',
  furnishing: 'Semi-Furnished',
  bathrooms: 2,
  balconies: 1,
  area: 1000,
  top_n: 20,
}

export default function HomePage() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const flats = await fetchRecommendations(form)
      if (!flats || flats.length === 0) {
        setError('No flats found matching your criteria. Try adjusting filters.')
        setLoading(false)
        return
      }
      // Pass results + search params via router state
      navigate('/results', { state: { flats, searchParams: form } })
    } catch (err) {
      console.error(err)
      if (err.code === 'ECONNABORTED') {
        setError('Request timed out. The server may be waking up (free tier). Please try again in 30 seconds.')
      } else {
        setError(err?.response?.data?.detail || err.message || 'Something went wrong. Please try again.')
      }
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-900 relative overflow-hidden">
      <Navbar />

      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-[10%] w-[600px] h-[600px] rounded-full bg-brand-600/8 blur-[120px]" />
        <div className="absolute bottom-[-100px] right-[5%] w-[400px] h-[400px] rounded-full bg-brand-800/10 blur-[100px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <main className="relative pt-32 pb-20 px-4 md:px-8 max-w-2xl mx-auto">
        {/* Hero text */}
        <div className="text-center mb-12 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-body mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse-slow" />
            AI-Powered Rent Prediction
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-800 text-white leading-[1.1] mb-4">
            Find your perfect
            <span className="block text-brand-400">flat in India</span>
          </h1>
          <p className="text-white/40 font-body text-base leading-relaxed max-w-md mx-auto">
            Tell us your requirements and our ML model will recommend the best matching flats across top Indian cities.
          </p>
        </div>

        {/* Form card */}
        <div
          className="bg-dark-800 border border-white/8 rounded-3xl p-6 md:p-8 shadow-2xl animate-fade-up opacity-0"
          style={{ animationDelay: '120ms', animationFillMode: 'forwards' }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Row 1: City + Locality */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">City</label>
                <select name="city" value={form.city} onChange={handleChange} className="input-field">
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Locality</label>
                <input
                  type="text"
                  name="locality"
                  value={form.locality}
                  onChange={handleChange}
                  placeholder="e.g. Hinjewadi"
                  className="input-field"
                  required
                />
              </div>
            </div>

            {/* Row 2: Max Rent + Furnishing */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Max Rent (₹/mo)</label>
                <input
                  type="number"
                  name="max_rent"
                  value={form.max_rent}
                  onChange={handleChange}
                  placeholder="22000"
                  min={1000}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="label">Furnishing</label>
                <select name="furnishing" value={form.furnishing} onChange={handleChange} className="input-field">
                  {FURNISHING_OPTIONS.map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
            </div>

            {/* Row 3: BHK counters */}
            <div className="grid grid-cols-3 gap-4">
              <CounterField label="Bedrooms" name="beds" value={form.beds} onChange={handleChange} min={1} max={6} />
              <CounterField label="Bathrooms" name="bathrooms" value={form.bathrooms} onChange={handleChange} min={1} max={6} />
              <CounterField label="Balconies" name="balconies" value={form.balconies} onChange={handleChange} min={0} max={4} />
            </div>

            {/* Row 4: Area + Top N */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Area (sq ft)</label>
                <input
                  type="number"
                  name="area"
                  value={form.area}
                  onChange={handleChange}
                  placeholder="1000"
                  min={100}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="label">Results to show</label>
                <select name="top_n" value={form.top_n} onChange={handleChange} className="input-field">
                  {[5, 10, 15, 20, 30].map(n => (
                    <option key={n} value={n}>{n} flats</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-400 text-sm font-body animate-fade-in">
                ⚠️ {error}
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-3">
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                    <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Predicting flats…
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                  </svg>
                  Predict Flats
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer note */}
        <p className="text-center text-white/20 text-xs font-body mt-8">
          Powered by a Machine Learning recommendation engine · Data from Indian real estate listings
        </p>
      </main>
    </div>
  )
}

/* ── Inline counter field component ── */
function CounterField({ label, name, value, onChange, min = 0, max = 10 }) {
  const set = (val) => {
    const clamped = Math.max(min, Math.min(max, val))
    onChange({ target: { name, value: clamped } })
  }

  return (
    <div>
      <label className="label">{label}</label>
      <div className="flex items-center gap-2 bg-dark-700 border border-white/10 rounded-xl px-3 py-2.5 focus-within:border-brand-500 transition-colors">
        <button
          type="button"
          onClick={() => set(Number(value) - 1)}
          className="w-6 h-6 rounded-md bg-white/8 hover:bg-brand-500/20 text-white/60 hover:text-brand-400 transition-colors flex items-center justify-center text-sm font-bold leading-none"
        >−</button>
        <span className="flex-1 text-center text-white font-display font-600 text-sm">{value}</span>
        <button
          type="button"
          onClick={() => set(Number(value) + 1)}
          className="w-6 h-6 rounded-md bg-white/8 hover:bg-brand-500/20 text-white/60 hover:text-brand-400 transition-colors flex items-center justify-center text-sm font-bold leading-none"
        >+</button>
      </div>
    </div>
  )
}
