import React from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import StatCard from './components/StatCard'
import ProgressChart from './components/ProgressChart'
import RightColumn from './components/RightColumn'

import heroImg from './assets/Screenshot 2025-12-21 150314.png'
import heroOverlay from './assets/hero-overlay.svg'
import burrito from './assets/burrito.svg'
import burger from './assets/burger.svg'

export default function App(){
  const chartData = [
    { name: 'Mon', workout: 30, calories: 60, steps: 70 },
    { name: 'Tue', workout: 20, calories: 30, steps: 40 },
    { name: 'Wed', workout: 60, calories: 80, steps: 50 },
    { name: 'Thu', workout: 70, calories: 65, steps: 75 },
    { name: 'Fri', workout: 50, calories: 45, steps: 60 },
    { name: 'Sat', workout: 40, calories: 35, steps: 85 },
    { name: 'Sun', workout: 65, calories: 55, steps: 70 }
  ]

  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <div className="flex-1 p-6 lg:p-8">
        <Topbar />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 card-shadow flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-semibold">Track Your Daily Activities</h2>
                <p className="text-sm text-slate-500 mt-2">Track workouts, calories and steps to stay on top of your fitness goals.</p>
              </div>
              <div className="hidden md:block w-64 h-28 hero-img" style={{backgroundImage:`url(${heroImg})`}}>
                <img src={heroOverlay} alt="overlay" className="hero-overlay" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard title="Workout" value="4 hrs" variant="cyan" />
              <StatCard title="Calories" value="1800 kcal" variant="orange" />
              <StatCard title="Steps" value="2200 steps" variant="purple" />
            </div>

            <ProgressChart data={chartData} />

            <div className="bg-white rounded-2xl p-5 card-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">Food</h3>
                <div className="text-sm text-slate-400">Showing latest</div>
              </div>

              <div className="overflow-hidden rounded-lg border border-slate-100">
                <table className="min-w-full">
                  <thead className="bg-white">
                    <tr>
                      <th className="text-left px-6 py-3 text-sm text-slate-400">Food</th>
                      <th className="text-left px-6 py-3 text-sm text-slate-400">Meal</th>
                      <th className="text-left px-6 py-3 text-sm text-slate-400">Calories</th>
                      <th className="text-left px-6 py-3 text-sm text-slate-400">Priorities</th>
                      <th className="text-left px-6 py-3 text-sm text-slate-400">Carbs</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr className="border-t">
                      <td className="px-6 py-4 flex items-center gap-3"><img src={burrito} className="w-8 h-8" alt="burrito" />Burrito</td>
                      <td className="px-6 py-4">Pizza Burger</td>
                      <td className="px-6 py-4">Receiving</td>
                      <td className="px-6 py-4">01:00 AM</td>
                      <td className="px-6 py-4">20 gm</td>
                    </tr>
                    <tr className="border-t bg-slate-50">
                      <td className="px-6 py-4 flex items-center gap-3"><img src={burger} className="w-8 h-8" alt="burger" />Burger</td>
                      <td className="px-6 py-4">Pizza Burger</td>
                      <td className="px-6 py-4">Receiving</td>
                      <td className="px-6 py-4">01:00 AM</td>
                      <td className="px-6 py-4">20 gm</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          <aside className="space-y-4">
            <RightColumn />
          </aside>
        </div>
      </div>
    </div>
  )
}
