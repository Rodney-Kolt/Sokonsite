// Hero phone mockup — chat interface
export function HeroPhone() {
  return (
    <div className="animate-float relative mx-auto" style={{ width: 260 }}>
      {/* Glow */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-orange-500/20 to-red-500/20 blur-2xl scale-110" />

      {/* Phone shell */}
      <div className="relative rounded-[2.5rem] bg-[#141920] border-2 border-slate-700/60 shadow-2xl shadow-black/60 overflow-hidden"
           style={{ width: 260, height: 520 }}>
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#0A0E14] rounded-b-2xl z-10" />

        {/* Screen */}
        <div className="absolute inset-0 bg-[#0A0E14] flex flex-col pt-8">
          {/* Status bar */}
          <div className="flex justify-between items-center px-5 py-2 text-[10px] text-slate-500">
            <span>9:41</span>
            <span>●●●</span>
          </div>

          {/* App header */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-800">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-xs">🛍️</div>
            <div>
              <p className="text-xs font-semibold text-slate-100 font-heading">Sokoni Smart</p>
              <p className="text-[9px] text-green-400">● Online</p>
            </div>
          </div>

          {/* Chat messages */}
          <div className="flex-1 px-3 py-3 space-y-3 overflow-hidden">
            {/* User message */}
            <div className="flex justify-end">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-[11px] rounded-2xl rounded-tr-sm px-3 py-2 max-w-[75%] shadow-lg">
                Nzuza plumber mu Nakawa 🔧
              </div>
            </div>

            {/* AI response */}
            <div className="flex justify-start">
              <div className="bg-[#1E2530] text-slate-200 text-[11px] rounded-2xl rounded-tl-sm px-3 py-2 max-w-[85%] shadow">
                <p className="font-semibold text-orange-400 mb-1">Sokoni AI 🤖</p>
                <p>Nzuze plumbers 3 abeggerewo Nakawa:</p>
              </div>
            </div>

            {/* Vendor card */}
            <div className="bg-[#1E2530] rounded-xl p-2.5 border border-slate-700/50 mx-1">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">JK</div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-100">John Kato Plumbing</p>
                  <p className="text-[9px] text-slate-400">0.8 km away · ⭐ 4.9</p>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[9px] font-semibold py-1 rounded-lg">
                  Chat Now
                </button>
                <button className="flex-1 bg-slate-700 text-slate-300 text-[9px] font-semibold py-1 rounded-lg">
                  View Profile
                </button>
              </div>
            </div>

            {/* Second vendor */}
            <div className="bg-[#1E2530] rounded-xl p-2.5 border border-slate-700/50 mx-1">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-xs font-bold text-white">AM</div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-100">Aisha Mukasa</p>
                  <p className="text-[9px] text-slate-400">1.2 km away · ⭐ 4.7</p>
                </div>
              </div>
            </div>
          </div>

          {/* Input bar */}
          <div className="px-3 pb-4 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-2 bg-[#1E2530] rounded-2xl px-3 py-2">
              <span className="text-slate-500 text-xs">🎤</span>
              <span className="flex-1 text-[11px] text-slate-500">Ask Sokoni anything...</span>
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                <span className="text-white text-[10px]">↑</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Vendor dashboard phone mockup
export function VendorPhone() {
  return (
    <div className="animate-float relative mx-auto" style={{ width: 240 }}>
      {/* Glow */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-orange-500/15 to-red-500/15 blur-2xl scale-110" />

      {/* Phone shell */}
      <div className="relative rounded-[2.5rem] bg-[#141920] border-2 border-slate-700/60 shadow-2xl shadow-black/60 overflow-hidden"
           style={{ width: 240, height: 480 }}>
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#0A0E14] rounded-b-2xl z-10" />

        {/* Screen */}
        <div className="absolute inset-0 bg-[#0A0E14] flex flex-col pt-7">
          {/* Header */}
          <div className="px-4 py-2 border-b border-slate-800">
            <p className="text-[11px] font-bold text-slate-100 font-heading">Vendor Dashboard</p>
            <p className="text-[9px] text-slate-400">Welcome back, Sarah 👋</p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-1.5 px-3 py-2">
            {[
              { label: 'Orders', value: '24', color: 'from-orange-500 to-red-500' },
              { label: 'Messages', value: '8', color: 'from-blue-500 to-purple-500' },
              { label: 'Rating', value: '4.9', color: 'from-green-500 to-teal-500' },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#1E2530] rounded-xl p-2 text-center border border-slate-700/30">
                <p className={`text-sm font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>{stat.value}</p>
                <p className="text-[8px] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Recent orders */}
          <div className="px-3 py-1">
            <p className="text-[10px] font-semibold text-slate-300 mb-1.5">Recent Orders</p>
            <div className="space-y-1.5">
              {[
                { name: 'David M.', service: 'Plumbing repair', status: 'New', color: 'text-orange-400' },
                { name: 'Grace K.', service: 'Pipe installation', status: 'Active', color: 'text-green-400' },
                { name: 'Peter O.', service: 'Leak fix', status: 'Done', color: 'text-slate-400' },
              ].map((order) => (
                <div key={order.name} className="flex items-center justify-between bg-[#1E2530] rounded-lg px-2.5 py-1.5 border border-slate-700/30">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-200">{order.name}</p>
                    <p className="text-[8px] text-slate-500">{order.service}</p>
                  </div>
                  <span className={`text-[8px] font-bold ${order.color}`}>{order.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Analytics mini chart */}
          <div className="px-3 py-2 mt-1">
            <p className="text-[10px] font-semibold text-slate-300 mb-1.5">This Week</p>
            <div className="bg-[#1E2530] rounded-xl p-2 border border-slate-700/30">
              <div className="flex items-end gap-1 h-10">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-gradient-to-t from-orange-500 to-red-400 opacity-80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-1">
                {['M','T','W','T','F','S','S'].map((d, i) => (
                  <span key={i} className="flex-1 text-center text-[7px] text-slate-500">{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
