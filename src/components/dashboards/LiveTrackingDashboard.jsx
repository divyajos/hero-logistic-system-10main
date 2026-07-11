import React, { useState } from 'react';
import { 
  MapPin, Navigation, Compass, Crosshair, Search, Filter, 
  Truck, User, Battery, Activity, Clock, AlertTriangle, Zap,
  TrendingUp, Map, ShieldAlert, ChevronRight, CheckCircle2
} from 'lucide-react';

export default function LiveTrackingDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedTruck, setSelectedTruck] = useState(null);
  const [isMapSettingsOpen, setIsMapSettingsOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const fleetData = [
    { id: 'TRK-001', driver: 'Mike Johnson', status: 'In Transit', location: 'Hume Hwy, NSW', speed: '85 km/h', fuel: '78%', eta: '2h 15m', lat: '30%', lng: '25%', alert: false, temp: '-18°C', load: 'Frozen Goods' },
    { id: 'TRK-002', driver: 'Sarah Connor', status: 'Idle', location: 'Sydney Depot', speed: '0 km/h', fuel: '45%', eta: '-', lat: '45%', lng: '60%', alert: false, temp: '22°C', load: 'Electronics' },
    { id: 'TRK-003', driver: 'David Smith', status: 'In Transit', location: 'Pacific Hwy, QLD', speed: '92 km/h', fuel: '92%', eta: '45m', lat: '65%', lng: '80%', alert: true, temp: '4°C', load: 'Fresh Produce' },
    { id: 'TRK-004', driver: 'James Logan', status: 'Maintenance', location: 'Melbourne Workshop', speed: '0 km/h', fuel: '10%', eta: '-', lat: '80%', lng: '35%', alert: false, temp: 'N/A', load: 'Empty' },
    { id: 'TRK-005', driver: 'Alex Mercer', status: 'In Transit', location: 'Sturt Hwy, SA', speed: '88 km/h', fuel: '55%', eta: '4h 30m', lat: '20%', lng: '75%', alert: false, temp: '20°C', load: 'Furniture' },
  ];

  const filteredFleet = fleetData.filter(truck => {
    const matchesSearch = truck.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          truck.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          truck.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || truck.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-2xl font-extrabold text-gray-900 tracking-tight">Live Tracking</h1>
          <p className="text-gray-500 mt-1">Real-time asset telemetry and advanced route monitoring</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsMapSettingsOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-bold text-gray-700 transition-all shadow-sm cursor-pointer">
            <Map className="h-4 w-4" /> Map Settings
          </button>
          <button 
            onClick={() => { setSelectedTruck(null); triggerToast('Map view reset to default'); }}
            className="flex items-center gap-2 px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 rounded-xl text-sm font-bold text-gray-900 transition-all shadow-sm cursor-pointer"
          >
            <Crosshair className="h-4 w-4" /> Reset View
          </button>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { title: 'Active Vehicles', value: '142', icon: Truck, color: 'text-blue-500', bg: 'bg-blue-50' },
          { title: 'On-Time Rate', value: '96.4%', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { title: 'Critical Alerts', value: '3', icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-50', pulse: true },
          { title: 'Avg Fleet Speed', value: '64 km/h', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-50' },
        ].map((metric, i) => {
          const Icon = metric.icon;
          return (
            <div key={i} className="bg-white rounded-3xl p-5 border border-gray-100 shadow-xs flex items-center justify-between group hover:shadow-md transition-shadow">
              <div>
                <p className="text-xs font-black text-gray-500 uppercase tracking-wider mb-1">{metric.title}</p>
                <h3 className="text-2xl font-black text-gray-900">{metric.value}</h3>
              </div>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${metric.bg} ${metric.color} ${metric.pulse ? 'animate-pulse' : ''}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">
        
        {/* Modern Map Interface */}
        <div className="lg:col-span-2 bg-gray-950 rounded-3xl border border-gray-800 flex flex-col relative overflow-hidden shadow-2xl">
          {/* Techy Map Background */}
          <div className="absolute inset-0 bg-gray-950 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] opacity-40"></div>
            
            {/* Fake route lines */}
            <svg className="absolute inset-0 w-full h-full opacity-40" pointerEvents="none">
              <path d="M 200 150 Q 400 300 600 200 T 900 450" fill="none" stroke="#FFD400" strokeWidth="2.5" strokeDasharray="5,5" className="animate-pulse" />
              <path d="M 100 500 Q 300 400 500 550 T 800 600" fill="none" stroke="#3b82f6" strokeWidth="2.5" opacity="0.5" />
            </svg>

            {/* Render Truck Markers */}
            {filteredFleet.map(truck => {
              const isSelected = selectedTruck?.id === truck.id;
              return (
                <div 
                  key={truck.id}
                  onClick={() => setSelectedTruck(truck)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${isSelected ? 'z-50 scale-125' : 'z-10 hover:scale-110 hover:z-40'}`}
                  style={{ top: truck.lat, left: truck.lng }}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Pulsing ring for In Transit or Alert */}
                    {truck.status === 'In Transit' && (
                      <div className={`absolute w-12 h-12 rounded-full animate-ping opacity-20 ${truck.alert ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                    )}
                    {/* Marker */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg border-2 ${
                      truck.alert ? 'bg-red-500 border-red-200 text-white shadow-red-500/50' : 
                      isSelected ? 'bg-yellow-400 border-yellow-200 text-gray-900 shadow-yellow-400/50' :
                      truck.status === 'Idle' ? 'bg-gray-700 border-gray-500 text-gray-300' :
                      truck.status === 'Maintenance' ? 'bg-orange-500 border-orange-200 text-white shadow-orange-500/50' :
                      'bg-gray-900 border-emerald-500 text-emerald-400 shadow-emerald-500/50'
                    }`}>
                      <Truck size={20} className={truck.status === 'In Transit' && !isSelected ? 'animate-pulse' : ''} />
                    </div>
                    {/* Label */}
                    <div className={`absolute top-full mt-2 px-2.5 py-1 rounded-md bg-gray-900 border border-gray-700 text-[10px] font-black uppercase tracking-wider whitespace-nowrap shadow-xl ${isSelected ? '!text-yellow-400 !border-yellow-500/50' : '!text-white'}`}>
                      {truck.id}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Map Overlay Controls */}
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start pointer-events-none">
            <div className="flex items-center gap-3 bg-gray-900/90 backdrop-blur-md px-5 py-3 rounded-2xl border border-gray-700 pointer-events-auto shadow-2xl">
              <div className="bg-yellow-400/10 p-2 rounded-xl border border-yellow-400/20">
                <Activity className="text-yellow-400 w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-black !text-white tracking-wider uppercase text-xs">HERO Telemetry</h3>
                <p className="text-[9px] !text-gray-300 font-bold tracking-widest uppercase mt-0.5">Live Connection</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 pointer-events-auto">
              <button className="w-10 h-10 bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-xl flex items-center justify-center !text-white hover:bg-gray-800 transition-all shadow-2xl cursor-pointer hover:border-gray-500">
                <span className="text-lg font-bold leading-none">+</span>
              </button>
              <button className="w-10 h-10 bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-xl flex items-center justify-center !text-white hover:bg-gray-800 transition-all shadow-2xl cursor-pointer hover:border-gray-500">
                <span className="text-lg font-bold leading-none">-</span>
              </button>
            </div>
          </div>

          {/* Selected Truck Floating Panel */}
          {selectedTruck && (
            <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:w-96 bg-gray-900/90 backdrop-blur-xl border border-gray-700 rounded-3xl p-5 shadow-2xl animate-fade-in pointer-events-auto">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-black !text-white">{selectedTruck.id}</h3>
                    {selectedTruck.alert && (
                      <span className="px-2 py-0.5 bg-red-500/20 border border-red-500/50 !text-red-400 text-[9px] font-black uppercase rounded animate-pulse shadow-lg shadow-red-500/20">Alert</span>
                    )}
                  </div>
                  <p className="text-xs font-semibold !text-gray-400 flex items-center gap-1.5"><User className="w-3 h-3" /> {selectedTruck.driver}</p>
                </div>
                <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border shadow-lg ${
                  selectedTruck.status === 'In Transit' ? 'bg-emerald-500/10 !text-emerald-400 border-emerald-500/20 shadow-emerald-500/10' :
                  selectedTruck.status === 'Idle' ? 'bg-gray-500/10 !text-gray-400 border-gray-500/20 shadow-gray-500/10' :
                  'bg-orange-500/10 !text-orange-400 border-orange-500/20 shadow-orange-500/10'
                }`}>
                  {selectedTruck.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-black/40 rounded-xl p-3 border border-gray-700 shadow-inner">
                  <p className="text-[10px] !text-gray-400 font-bold uppercase tracking-wider mb-1">Speed</p>
                  <p className="text-sm font-black !text-white flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-yellow-500" /> {selectedTruck.speed}</p>
                </div>
                <div className="bg-black/40 rounded-xl p-3 border border-gray-700 shadow-inner">
                  <p className="text-[10px] !text-gray-400 font-bold uppercase tracking-wider mb-1">Fuel Level</p>
                  <p className="text-sm font-black !text-white flex items-center gap-1.5"><Battery className="w-3.5 h-3.5 text-green-500" /> {selectedTruck.fuel}</p>
                </div>
                <div className="bg-black/40 rounded-xl p-3 border border-gray-700 shadow-inner">
                  <p className="text-[10px] !text-gray-400 font-bold uppercase tracking-wider mb-1">Temp</p>
                  <p className="text-sm font-black !text-white">{selectedTruck.temp}</p>
                </div>
                <div className="bg-black/40 rounded-xl p-3 border border-gray-700 shadow-inner">
                  <p className="text-[10px] !text-gray-400 font-bold uppercase tracking-wider mb-1">ETA</p>
                  <p className="text-sm font-black !text-white flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-blue-400" /> {selectedTruck.eta}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs !text-gray-400 bg-black/40 p-3 rounded-xl border border-gray-700 shadow-inner">
                <MapPin className="w-4 h-4 !text-gray-500 flex-shrink-0" />
                <span className="truncate">{selectedTruck.location}</span>
              </div>
              
              <button className="w-full mt-4 py-2.5 bg-yellow-400 hover:bg-yellow-500 !text-gray-900 rounded-xl text-xs font-bold transition-all shadow-lg cursor-pointer">
                View Full Telemetry
              </button>
            </div>
          )}
        </div>
        
        {/* Advanced Fleet Sidebar */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs flex flex-col h-full overflow-hidden">
          <div className="p-5 border-b border-gray-100 space-y-4 bg-gray-50/50">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">Fleet Management</h3>
            
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search truck, driver, location..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-sm"
              />
            </div>

            <div className="flex gap-2 p-1 bg-gray-100 rounded-xl overflow-x-auto">
              {['All', 'In Transit', 'Idle', 'Maintenance'].map(status => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`flex-1 min-w-[70px] px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                    statusFilter === status 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50/30">
            {filteredFleet.length > 0 ? filteredFleet.map((truck) => {
              const isSelected = selectedTruck?.id === truck.id;
              return (
                <div 
                  key={truck.id} 
                  onClick={() => setSelectedTruck(truck)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer group ${
                    isSelected 
                      ? 'bg-yellow-50/50 border-yellow-400 shadow-sm' 
                      : 'bg-white border-gray-100 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-inner ${
                        truck.alert ? 'bg-red-500' : 
                        truck.status === 'Idle' ? 'bg-gray-300' : 
                        truck.status === 'Maintenance' ? 'bg-orange-400' :
                        'bg-emerald-500'
                      }`}>
                        {truck.alert ? <ShieldAlert size={18} /> : <Truck size={18} className={truck.status === 'In Transit' ? 'animate-pulse' : ''} />}
                      </div>
                      <div>
                        <h4 className={`text-sm font-black ${isSelected ? 'text-gray-900' : 'text-gray-800'}`}>{truck.id}</h4>
                        <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mt-0.5 flex items-center gap-1">
                          {truck.driver}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-yellow-600' : 'text-gray-300 group-hover:text-gray-500'} transition-colors`} />
                  </div>
                  
                  <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-50">
                    <span className={`px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-md border ${
                      truck.status === 'In Transit' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      truck.status === 'Idle' ? 'bg-gray-50 text-gray-500 border-gray-200' :
                      'bg-orange-50 text-orange-600 border-orange-100'
                    }`}>
                      {truck.status}
                    </span>
                    <span className="text-[10px] font-bold text-gray-500 truncate">{truck.location}</span>
                  </div>
                </div>
              )
            }) : (
              <div className="text-center py-10 px-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm font-bold text-gray-900">No vehicles found</p>
                <p className="text-xs text-gray-500 mt-1">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Map Settings Modal */}
      {isMapSettingsOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 animate-fade-in" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600">
                  <Map className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-gray-900 tracking-tight">Map Settings</h2>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">Customize your map view</p>
                </div>
              </div>
              <button 
                onClick={() => setIsMapSettingsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 text-gray-500 transition-colors cursor-pointer"
              >
                <span className="font-bold">✕</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-bold text-gray-700">Show Traffic Overlay</span>
                <input type="checkbox" className="form-checkbox h-5 w-5 text-yellow-400 rounded focus:ring-yellow-400" />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-bold text-gray-700">Show Weather Data</span>
                <input type="checkbox" className="form-checkbox h-5 w-5 text-yellow-400 rounded focus:ring-yellow-400" />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-bold text-gray-700">Auto-Center on Active Fleet</span>
                <input type="checkbox" defaultChecked className="form-checkbox h-5 w-5 text-yellow-400 rounded focus:ring-yellow-400" />
              </label>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
              <button 
                onClick={() => setIsMapSettingsOpen(false)}
                className="px-6 py-2.5 bg-gray-900 hover:bg-black !text-white rounded-xl text-sm font-bold transition-all shadow-md cursor-pointer"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-[9999] bg-slate-900 px-5 py-3 rounded-xl text-sm font-bold shadow-2xl animate-fade-in" style={{ color: '#ffffff' }}>
          {toastMsg}
        </div>
      )}
    </div>
  );
}
