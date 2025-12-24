import React from 'react'
import avatar from '../assets/Screenshot 2025-12-21 154916.png'

export default function Topbar(){
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <div className="text-sm text-slate-400">Good Morning</div>
        <h1 className="text-2xl font-semibold">Welcome Back!</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <input className="w-48 md:w-80 pl-4 pr-3 py-2 rounded-full bg-white border border-slate-100 focus:ring-1 focus:ring-brandOrange" placeholder="Search" />
        </div>
        <img src={avatar} alt="A" className="w-10 h-10 rounded-full object-cover" />
      </div>
    </div>
  )
}
