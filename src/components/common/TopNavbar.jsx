import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Bell, Search, HelpCircle, ChevronDown, User, LogOut, Shield, Loader, FileText, Truck, ArrowRight, Menu, MessageSquare } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLogistics } from '../../context/LogisticsContext';

export default function TopNavbar({ onNotificationClick, notificationCount = 3, onMenuClick, activeTab, setActiveTab }) {
  const { user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [localNotifications, setLocalNotifications] = useState([
    {
      id: 1,
      title: 'System Alert',
      message: 'A new event requires your attention.',
      time: '5m ago'
    },
    {
      id: 2,
      title: 'Update',
      message: 'Platform updated successfully.',
      time: '1h ago'
    }
  ]);
  const {
    selectedNiche,
    setSelectedNiche,
    shiftState,
    startWork,
    finishWork
  } = useLogistics();

  // Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  // Client-side search data covering all requirements.txt specs
  const mockSearchData = [
    { type: 'Load', title: 'LD-9411', desc: 'Chicago ➔ Dallas (Scheduled)', keys: ['ld-9411', 'dallas', 'chicago', 'john d.'] },
    { type: 'Load', title: 'LD-4022', desc: 'Los Angeles ➔ Seattle (Transit)', keys: ['ld-4022', 'seattle', 'la', 'sarah r.'] },
    { type: 'Vehicle', title: 'Truck TX-ROAD88', desc: 'Rego: 88A-92B • VIN: 1YV1HP82A81920', keys: ['rego: 88a-92b', 'vin: 1yv1hp82a81920', 'tx-road88', '1yv1hp82a81920', '88a-92b'] },
    { type: 'Vehicle', title: 'Trailer TR-4022', desc: 'Rego: 22X-91Y • Stock: STK-8820', keys: ['rego: 22x-91y', 'stk-8820', 'tr-4022', '22x-91y', 'stk-8820'] },
    { type: 'Customer', title: 'Global Retail Corp', desc: 'Ref: PO-10294 • Suburb: 60601', keys: ['global retail', 'po-10294', '60601', 'chicago'] },
    { type: 'Driver', title: 'John D.', desc: 'Active • Location: Memphis TN', keys: ['john d.', 'memphis', 'active'] },
    { type: 'Driver', title: 'Sarah R.', desc: 'Off-Duty • Location: Los Angeles CA', keys: ['sarah r.', 'la', 'off-duty'] }
  ];

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    const delayDebounceFn = setTimeout(() => {
      const q = searchQuery.toLowerCase().trim();
      const matches = mockSearchData.filter(item =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.keys.some(k => k.toLowerCase().includes(q))
      );
      setSearchResults(matches);
      setSearchLoading(false);
    }, 200);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleSearchSubmit = () => {
    if (setActiveTab) {
      localStorage.setItem('hero_global_search_query', searchQuery);
      setActiveTab('search-results');
      setSearchFocused(false);
    }
  };

  const handleSelectResult = (title) => {
    if (setActiveTab) {
      localStorage.setItem('hero_global_search_query', title);

      try {
        const saved = localStorage.getItem('hero_recent_searches');
        const recent = saved ? JSON.parse(saved) : [];
        const updated = [title, ...recent.filter(t => t !== title)].slice(0, 5);
        localStorage.setItem('hero_recent_searches', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }

      setActiveTab('search-results');
      setSearchFocused(false);
    }
  };

  if (!user) return null;

  const isDispatcher = user.role === 'Dispatcher';
  const displayInitials = isDispatcher ? 'SM' : (user.name.split(' ').map(n => n[0]).join('').toUpperCase() || 'U');

  return (
    <header className="bg-white border-b border-slate-200/80 h-16 sm:h-20 flex items-center justify-between px-3 sm:px-6 sticky top-0 z-40 flex-nowrap">

      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all cursor-pointer flex items-center justify-center"
          title="Toggle Menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        
        {activeTab === 'customers' ? (
          <div className="hidden sm:block">
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-none mb-1">Customers</h1>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-none">Manage your customers, contacts, billing rules and history.</p>
          </div>
        ) : user.role === 'Dispatcher' ? (
          <div className="text-left select-none animate-fade-in hidden md:block">
            <span className="text-[9px] text-slate-400 font-bold tracking-widest uppercase block leading-none">
              Dispatcher
            </span>
            <span className="text-xs text-slate-950 font-black tracking-widest uppercase block mt-1">
              Live Dispatch Operations
            </span>
          </div>
        ) : null}
      </div>

      {/* Middle: Centered Search Input */}
      <div className="flex-grow max-w-xl mx-4 sm:mx-8 relative hidden sm:block">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
            {searchLoading ? (
              <Loader className="h-4 w-4 animate-spin text-[#FFD400]" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 250)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSearchSubmit(); }}
            placeholder={activeTab === 'customers' ? "Search customers, contacts, ABN, email, phone..." : "Quick Search..."}
            className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-200 hover:border-slate-300 focus:border-indigo-500 text-slate-800 text-xs rounded-xl focus:outline-none transition-all placeholder:text-slate-400 placeholder:font-medium font-sans shadow-sm"
          />
          <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-indigo-500 cursor-pointer">
            <Search className="h-4 w-4" />
          </span>
        </div>

        {/* Global Search Results Dropdown */}
        {searchFocused && searchQuery.trim() && (
          <div className="absolute left-0 right-0 mt-2 bg-[#1F1F1F] border border-[#2E2E2E] rounded-2xl shadow-2xl py-3 z-50 animate-fade-in text-xs space-y-1 max-h-80 overflow-y-auto">
            <div className="px-4 pb-2 border-b border-[#2E2E2E]/60 flex justify-between items-center">
              <span className="text-[10px] text-slate-550 uppercase font-black tracking-wider">Search Results</span>
              <span className="text-[9px] text-slate-400 font-mono">{searchResults.length} matches</span>
            </div>

            {searchResults.length === 0 ? (
              <div className="px-4 py-6 text-center text-slate-400 text-[11px]">
                No matching logistics files resolved.
              </div>
            ) : (
              <div className="divide-y divide-[#2E2E2E]/30">
                {searchResults.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleSelectResult(item.title)}
                    className="flex items-center justify-between px-4 py-3 hover:bg-[#0B0B0B]/40 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${item.type === 'Vehicle'
                        ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                        : 'bg-[#FFD400]/10 text-[#FFD400] border border-[#FFD400]/20'
                        }`}>
                        {item.type === 'Vehicle' ? <Truck className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                      </div>
                      <div className="text-left">
                        <span className="font-bold text-white block">{item.title}</span>
                        <span className="text-[10px] text-slate-400">{item.desc}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center space-x-4 sm:space-x-5 flex-nowrap shrink-0">
        
        {/* Notifications Trigger */}
        <div className="relative cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors" onClick={() => setNotificationsOpen(!notificationsOpen)}>
          <Bell className="h-5 w-5 text-slate-600" />
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">
            12
          </span>
        </div>

        {/* Message Trigger */}
        <div className="relative cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors">
          <MessageSquare className="h-5 w-5 text-slate-600" />
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">
            0
          </span>
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <div
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 cursor-pointer pl-2"
          >
            <div className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xs shrink-0 ring-2 ring-slate-100">
              SM
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-500 hidden sm:block" />
          </div>

          {profileOpen && (
            <>
              {/* Backdrop */}
              <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)}></div>
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200/80 rounded-2xl shadow-xl py-2 z-50 animate-fade-in text-left">
                <div className="px-4 py-3 border-b border-slate-100 mb-1">
                  <span className="block text-sm font-bold text-slate-900">{user.name}</span>
                  <span className="block text-[11px] text-slate-500 font-medium mt-0.5">{user.role} • {user.email || 'user@herologistics.com'}</span>
                </div>
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    if (setActiveTab) setActiveTab('settings');
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 flex items-center gap-2.5 transition-colors"
                >
                  <User className="h-4 w-4" /> Profile Settings
                </button>
                <div className="border-t border-slate-100 my-1"></div>
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    logout();
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors"
                >
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
