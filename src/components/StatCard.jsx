import React from 'react'

export default function StatCard({ title, value, variant='cyan' }){
  const map = {
    cyan: 'from-cyan-500 to-teal-500',
    orange: 'from-orange-400 to-orange-500',
    purple: 'from-purple-500 to-violet-500'
  }
  return (
    <div className={`rounded-2xl p-4 text-white shadow-sm min-h-[96px] bg-gradient-to-br ${map[variant]}`}>
      <div className="text-sm opacity-90">{title}</div>
      <div className="mt-3 font-bold text-2xl">{value}</div>
      <div className="mt-2 text-xs opacity-90">Track your progress and stay consistent</div>
    </div>
  )
}
