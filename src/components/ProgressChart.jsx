import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'

export default function ProgressChart({ data }){
  const colors = { workout: '#06b6d4', calories: '#fb923c', steps: '#7c3aed' }
  return (
    <div className="bg-white rounded-2xl p-6 card-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-medium">Goal Progress</h3>
          <p className="text-sm text-slate-400">Weekly overview</p>
        </div>
        <div>
          <select className="border rounded px-3 py-1 text-sm">
            <option>Weekly</option>
            <option>Monthly</option>
          </select>
        </div>
      </div>

      <div className="border border-slate-50 rounded-lg p-4">
        <div style={{ width: '100%', height: 320 }} className="chart-wrapper">
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e6eef6" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
              <Bar dataKey="workout" fill={colors.workout} radius={[6,6,0,0]} barSize={16} />
              <Bar dataKey="calories" fill={colors.calories} radius={[6,6,0,0]} barSize={16} />
              <Bar dataKey="steps" fill={colors.steps} radius={[6,6,0,0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
