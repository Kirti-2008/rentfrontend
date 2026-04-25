import React, { useMemo, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import FlatCard from '../components/FlatCard'

const SORT_OPTIONS = [
  { value: 'rent_asc', label: 'Rent: Low → High' },
  { value: 'rent_desc', label: 'Rent: High → Low' },
  { value: 'area_desc', label: 'Area: Largest first' },
  { value: 'rate_asc', label: 'Price/sqft: Cheapest' },
]

export default function ResultsPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [sort, setSort] = useState('rent_asc')
  const [filterFurnish, setFilterFurnish] = useState('All')

  // Guard: if arrived directly without data
  if (!state?.flats) {
    return (
      <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center gap-4">
        <p className="text-white/40 font-body text-base">No results to display.</p>
        <Link to="/" className="btn-primary">← Go back to search</Link>
      </div>
    )
  }

  const { flats, searchParams } = state

  // Unique furnishing values in this result set
  const furnishOptions = ['All', ...new Set(flats.map(f => f.furnishing).filter(Boolean))]

  const processed = useMemo(() => {
    let list = [...flats]

    // ✅ STRICT RENT FILTER (MAIN FIX)
    if (searchParams?.max_rent) {
      list = list.filter(f => f.rent <= Number(searchParams.max_rent))
    }

    // Existing furnishing filter
    if (filterFurnish !== 'All') {
      list = list.filter(f => f.furnishing === filterFurnish)
    }

    // Sorting
    switch (sort) {
      case 'rent_asc': list.sort((a, b) => a.rent - b.rent); break
      case 'rent_desc': list.sort((a, b) => b.rent - a.rent); break
      case 'area_desc': list.sort((a, b) => b.area - a.area); break
      case 'rate_asc': list.sort((a, b) => (a.area_rate ?? 999) - (b.area_rate ?? 999)); break
    }

    return list
  }, [flats, sort, filterFurnish, searchParams])

  const avgRent = Math.round(processed.reduce((s, f) => s + f.rent, 0) / (processed.length || 1))
  const minRent = Math.min(...processed.map(f => f.rent))
  const maxRent = Math.max(...processed.map(f => f.rent))

  return (
    <div className="min-h-screen bg-dark-900 relative">
      <Navbar />

      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-b from-brand-900/15 to-transparent pointer-events-none" />

      <main className="relative pt-24 pb-20 px-4 md:px-8 max-w-6xl mx-auto">

        {/* Back + header */}
        <div className="flex items-start justify-between gap-4 mb-8 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <div>
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-white/40 hover:text-white text-sm font-body transition-colors mb-3"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Back to search
            </button>
            <h1 className="font-display text-2xl md:text-3xl font-700 text-white">
              {processed.length} flats found
            </h1>
            <p className="text-white/40 text-sm font-body mt-1">
              {searchParams?.city} · {searchParams?.locality} · {searchParams?.beds} BHK · up to ₹{Number(searchParams?.max_rent).toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="grid grid-cols-3 gap-3 mb-6 animate-fade-up opacity-0"
          style={{ animationDelay: '80ms', animationFillMode: 'forwards' }}
        >
          <StatPill label="Min Rent" value={`₹${minRent.toLocaleString('en-IN')}`} color="text-emerald-400" />
          <StatPill label="Avg Rent" value={`₹${avgRent.toLocaleString('en-IN')}`} color="text-brand-400" />
          <StatPill label="Max Rent" value={`₹${maxRent.toLocaleString('en-IN')}`} color="text-rose-400" />
        </div>

        {/* Controls row */}
        <div
          className="flex flex-wrap items-center gap-3 mb-6 animate-fade-up opacity-0"
          style={{ animationDelay: '140ms', animationFillMode: 'forwards' }}
        >
          {/* Furnishing filter chips */}
          <div className="flex items-center gap-2 flex-wrap">
            {furnishOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setFilterFurnish(opt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-body border transition-all ${filterFurnish === opt
                  ? 'bg-brand-500 border-brand-500 text-white'
                  : 'bg-dark-700 border-white/10 text-white/50 hover:border-brand-500/40 hover:text-white'
                  }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Sort dropdown */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="bg-dark-700 border border-white/10 rounded-lg px-3 py-2 text-white/70 text-xs font-body focus:outline-none focus:border-brand-500"
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Results grid */}
        {processed.length === 0 ? (
          <div className="text-center py-20 text-white/30 font-body">
            No flats match the current filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {processed.map((flat, i) => (
              <FlatCard key={i} flat={flat} index={i} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

function StatPill({ label, value, color }) {
  return (
    <div className="bg-dark-800 border border-white/8 rounded-xl px-4 py-3 text-center">
      <p className={`font-display font-700 text-lg ${color}`}>{value}</p>
      <p className="text-white/30 text-xs font-body mt-0.5">{label}</p>
    </div>
  )
}
