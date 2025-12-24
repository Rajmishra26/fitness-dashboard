import React from 'react'
import pose1 from '../assets/pose1.svg'
import pose2 from '../assets/pose2.svg'
import pose3 from '../assets/pose3.svg'

export default function RightColumn(){
  return (
    <div className="w-full lg:w-80 right-column">
      <div className="bg-white rounded-2xl p-4 card-shadow mb-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium">My Schedule</h4>
          <a className="text-sm text-brandOrange">View All</a>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center shadow-sm">
                <img src={pose1} alt="pose" className="w-8 h-8 object-contain"/>
              </div>
              <div>
                <div className="text-sm font-medium">Stretch</div>
                <div className="text-xs text-slate-400">At 08:00</div>
              </div>
            </div>
            <div className="text-xs text-brandOrange">20 Sets</div>
          </div>

          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center shadow-sm">
                <img src={pose2} alt="pose" className="w-8 h-8 object-contain"/>
              </div>
              <div>
                <div className="text-sm font-medium">Back Stretch</div>
                <div className="text-xs text-slate-400">At 08:00</div>
              </div>
            </div>
            <div className="text-xs text-brandOrange">10 Round</div>
          </div>

          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center shadow-sm">
                <img src={pose3} alt="pose" className="w-8 h-8 object-contain"/>
              </div>
              <div>
                <div className="text-sm font-medium">Yoga</div>
                <div className="text-xs text-slate-400">At 08:00</div>
              </div>
            </div>
            <div className="text-xs text-brandOrange">20 min</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 card-shadow mb-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium">Goals</h4>
          <a className="text-sm text-brandOrange">View All</a>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
            <div>
              <div className="text-sm font-medium">ABS & Stretch</div>
              <div className="text-xs text-slate-400">Saturday, April 14 | 08:00 AM</div>
            </div>
            <div className="text-xs text-brandOrange">30 Min/day</div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
            <div>
              <div className="text-sm font-medium">Push Up</div>
              <div className="text-xs text-slate-400">Sunday, April 15 | 08:00 AM</div>
            </div>
            <div className="text-xs text-brandOrange">50 Sets/day</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl p-4 bg-gradient-to-br from-purpleStart to-purpleEnd text-white">
        <h4 className="font-medium">50% off on Premium Membership</h4>
        <p className="text-sm opacity-90 mt-2">Upgrade to unlock more workouts, personalized diet and reminders.</p>
        <button className="mt-4 px-4 py-2 bg-white text-purple-700 rounded">Upgrade</button>
      </div>
    </div>
  )
}
