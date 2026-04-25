import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
      <Link to="/" className="flex items-center gap-2.5 group">
        {/* Logo icon */}
        <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </div>
        <span className="font-display font-700 text-lg tracking-tight text-white group-hover:text-brand-400 transition-colors">
          RentFinder
        </span>
      </Link>

      <div className="flex items-center gap-6">
        <Link
          to="/"
          className={`text-sm font-body transition-colors ${
            location.pathname === '/' ? 'text-brand-400' : 'text-white/50 hover:text-white'
          }`}
        >
          Search
        </Link>
        {location.pathname === '/results' && (
          <Link
            to="/results"
            className="text-sm font-body text-brand-400"
          >
            Results
          </Link>
        )}
      </div>
    </nav>
  )
}
