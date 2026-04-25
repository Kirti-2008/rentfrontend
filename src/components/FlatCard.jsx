import React from 'react'

const furnishingColor = {
  'Furnished':       'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  'Semi-Furnished':  'bg-brand-500/15 text-brand-400 border-brand-500/20',
  'Unfurnished':     'bg-white/10 text-white/50 border-white/10',
}

export default function FlatCard({ flat, index }) {
  const delay = `${index * 60}ms`

  return (
    <div
      className="card group animate-fade-up opacity-0"
      style={{ animationDelay: delay, animationFillMode: 'forwards' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <p className="text-white font-body font-medium text-sm leading-snug line-clamp-2 group-hover:text-brand-300 transition-colors">
            {flat.house_type}
          </p>
          <p className="text-white/40 text-xs mt-1 font-body">
            📍 {flat.locality}, {flat.city}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-brand-400 font-display font-700 text-xl">
            ₹{flat.rent?.toLocaleString('en-IN')}
          </p>
          <p className="text-white/30 text-xs font-body">/month</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/6 mb-4" />

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <Stat icon="🛏" label="Beds" value={flat.beds} />
        <Stat icon="🚿" label="Baths" value={flat.bathrooms} />
        <Stat icon="🌿" label="Balc." value={flat.balconies} />
        <Stat icon="📐" label="sqft" value={flat.area} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className={`badge border ${furnishingColor[flat.furnishing] || 'bg-white/10 text-white/50 border-white/10'}`}>
          {flat.furnishing}
        </span>
        {flat.area_rate && (
          <span className="text-white/30 text-xs font-body">
            ₹{flat.area_rate}/sqft
          </span>
        )}
      </div>
    </div>
  )
}

function Stat({ icon, label, value }) {
  return (
    <div className="bg-dark-700 rounded-lg px-2 py-2 text-center">
      <div className="text-base leading-none mb-1">{icon}</div>
      <div className="text-white font-display font-600 text-sm leading-none">{value ?? '—'}</div>
      <div className="text-white/30 text-[10px] mt-0.5 font-body">{label}</div>
    </div>
  )
}
