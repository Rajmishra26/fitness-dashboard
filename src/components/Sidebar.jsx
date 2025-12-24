import React from 'react'
import logoImg from '../assets/Screenshot 2025-12-21 154908.png'

const items = [
  { label: 'Overview', active: true },
  { label: 'Workout' },
  { label: 'Diet Plan' },
  { label: 'Goals' },
  { label: 'My Schedule' },
  { label: 'Progress' }
]

export default function Sidebar(){
  return (
    <aside className="w-20 lg:w-64 bg-white h-screen card-shadow p-4 flex flex-col justify-between sticky top-0">
      <div>
        <div className="flex items-center gap-3 px-2 mb-6">
          <img src={logoImg} alt="logo" className="w-10 h-10 rounded-lg object-cover"/>
          <div className="hidden lg:block">
            <div className="text-lg font-semibold">Fitness</div>
            <div className="text-xs text-slate-400">Dashboard</div>
          </div>
        </div>

        <nav className="space-y-2">
          {items.map(i => (
            <div key={i.label} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${i.active ? 'bg-orange-50 text-brandOrange' : 'text-slate-600 hover:bg-slate-50'}`}>
              <div className="w-9 h-9 flex items-center justify-center rounded-md bg-slate-100">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-500">
                  <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="hidden lg:inline">{i.label}</span>
            </div>
          ))}
        </nav>
      </div>

      <div className="hidden lg:block">
        <button className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded">Help</button>
        <button className="w-full text-left px-3 py-2 mt-2 text-sm text-slate-600 hover:bg-slate-50 rounded">Logout</button>
      </div>
    </aside>
  )
}
