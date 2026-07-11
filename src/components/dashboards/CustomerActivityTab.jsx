import React, { useState } from 'react';
import { 
  Calendar, ChevronDown, Filter, Download, FileText, DollarSign, MessageSquare, 
  Settings, Zap, CheckCircle, AlertTriangle, Truck, Upload, ArrowUpRight, 
  Activity, Users, Copy, Eye, MoreHorizontal, HelpCircle, FileCheck, 
  AlertCircle, ShieldAlert, FileMinus, FilePlus, PlayCircle, PauseCircle, Phone,
  Search, ChevronLeft, ChevronRight
} from 'lucide-react';
import { createPortal } from 'react-dom';

const SimpleModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col scale-100 animate-slide-up">
        <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-[15px] font-bold text-slate-900">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-md hover:bg-slate-100">
            <span className="text-lg leading-none">&times;</span>
          </button>
        </div>
        <div className="p-5 overflow-y-auto max-h-[70vh]">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};

const CustomerActivityTab = () => {
  const [activeSubTab, setActiveSubTab] = useState('All Activity');
  const [filterModalOpen, setFilterModalOpen] = useState(false);

  const subTabs = [
    { name: 'All Activity', count: 234 },
    { name: 'Loads', count: 18 },
    { name: 'Invoices & Payments', count: 26 },
    { name: 'Messages', count: 12 },
    { name: 'Documents', count: 38 },
    { name: 'Pricing', count: 8 },
    { name: 'Billing Rules', count: 6 },
    { name: 'AI Reminders', count: 14 },
    { name: 'Audit Log', count: 107 },
  ];

  const timelineEvents = [
    {
      id: 1,
      date: '08 Jul 2025',
      time: '10:24 AM',
      icon: FileMinus,
      iconColor: 'text-rose-500',
      iconBg: 'bg-rose-50 border border-rose-100',
      title: 'Document Expired',
      badge: { text: 'AI Alert', color: 'bg-rose-100 text-rose-700' },
      description: 'Insurance Certificate 2025.pdf has expired.',
      user: 'System (AI)',
      userRole: 'AI Reminders',
      amount: null,
      actionText: 'View Alert'
    },
    {
      id: 2,
      date: '08 Jul 2025',
      time: '08:15 AM',
      icon: CheckCircle,
      iconColor: 'text-emerald-500',
      iconBg: 'bg-emerald-50 border border-emerald-100',
      title: 'Payment Received',
      description: 'Payment of $15,750.00 received for INV-12456 via Direct Transfer.',
      user: 'John Davis',
      userRole: 'Accounts',
      amount: '$15,750.00',
      actionText: 'View Payment'
    },
    {
      id: 3,
      date: '07 Jul 2025',
      time: '04:32 PM',
      icon: Truck,
      iconColor: 'text-indigo-500',
      iconBg: 'bg-indigo-50 border border-indigo-100',
      title: 'Load Completed',
      description: 'Load LD-1087 completed by Driver #D-021 (Michael King).',
      user: 'Michael King',
      userRole: 'Driver',
      amount: null,
      actionText: 'View Load'
    },
    {
      id: 4,
      date: '07 Jul 2025',
      time: '02:10 PM',
      icon: MessageSquare,
      iconColor: 'text-amber-500',
      iconBg: 'bg-amber-50 border border-amber-100',
      title: 'Message Sent',
      description: 'Re: Delivery delay for LD-1086 - Updated ETA shared.',
      user: 'Sarah Mitchell',
      userRole: 'Dispatch',
      amount: null,
      actionText: 'View Message'
    },
    {
      id: 5,
      date: '07 Jul 2025',
      time: '11:05 AM',
      icon: DollarSign,
      iconColor: 'text-amber-500',
      iconBg: 'bg-amber-50 border border-amber-100',
      title: 'Pricing Rule Updated',
      description: 'Lane Price: Sydney (NSW) -> Melbourne (VIC) updated.',
      user: 'Sarah Mitchell',
      userRole: 'Admin',
      amount: null,
      actionText: 'View Change'
    },
    {
      id: 6,
      date: '06 Jul 2025',
      time: '03:45 PM',
      icon: FileText,
      iconColor: 'text-rose-500',
      iconBg: 'bg-rose-50 border border-rose-100',
      title: 'Invoice Created',
      description: 'Invoice INV-12456 created for Load LD-1085.',
      user: 'John Davis',
      userRole: 'Accounts',
      amount: '$32,450.00',
      actionText: 'View Invoice'
    },
    {
      id: 7,
      date: '05 Jul 2025',
      time: '01:22 PM',
      icon: Upload,
      iconColor: 'text-indigo-500',
      iconBg: 'bg-indigo-50 border border-indigo-100',
      title: 'Document Uploaded',
      description: 'Public Liability Insurance.pdf uploaded.',
      user: 'Sarah Mitchell',
      userRole: 'Admin',
      amount: null,
      actionText: 'View Document'
    },
    {
      id: 8,
      date: '03 Jul 2025',
      time: '09:50 AM',
      icon: HelpCircle,
      iconColor: 'text-slate-500',
      iconBg: 'bg-slate-50 border border-slate-200',
      title: 'Support Ticket Updated',
      description: 'Ticket #TKT-152 updated: Proof of Delivery not attached.',
      user: 'Priya Sharma',
      userRole: 'Support',
      amount: null,
      actionText: 'View Ticket'
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white hover:bg-slate-50 transition-colors">
              <span className="font-medium text-slate-800">01/06/2025</span>
              <span className="text-slate-400">&rarr;</span>
              <span className="font-medium text-slate-800">08/07/2025</span>
              <Calendar size={14} className="text-slate-400 ml-2" />
            </button>
            <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>All Activity Types</option>
            </select>
            <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>All Users</option>
            </select>
            <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>All Modules</option>
            </select>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input type="text" placeholder="Search activity..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-48 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setFilterModalOpen(true)} className="flex items-center gap-2 px-3 py-2 border border-slate-200 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors cursor-pointer">
              <Filter size={14} className="text-indigo-600" /> Filters
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors cursor-pointer">
              <Download size={14} className="text-slate-500" /> Export <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center gap-4 mt-6 overflow-x-auto pb-1 border-b border-slate-200">
          {subTabs.map((tab, idx) => {
            const isActive = activeSubTab === tab.name;
            return (
              <button
                key={idx}
                onClick={() => setActiveSubTab(tab.name)}
                className={`flex items-center gap-2 pb-2 text-xs font-bold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${isActive ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                {tab.name}
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${isActive ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>{tab.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Timeline */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800 text-sm">Activity Timeline</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center text-xs text-slate-500 gap-2">
                  <span>Show:</span>
                  <select className="border-none bg-transparent font-bold text-slate-700 focus:outline-none cursor-pointer">
                    <option>25 per page</option>
                  </select>
                </div>
                <div className="flex bg-slate-100 rounded-lg p-1">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white shadow-sm rounded text-xs font-bold text-indigo-600 border border-slate-200"><Activity size={12}/> Timeline View</button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold text-slate-500 hover:text-slate-700"><Copy size={12}/> Table View</button>
                </div>
              </div>
            </div>

            {/* Timeline Events */}
            <div className="relative pl-3 border-l-2 border-slate-100 space-y-6">
              {timelineEvents.map((event, idx) => {
                const Icon = event.icon;
                return (
                  <div key={idx} className="relative flex flex-col sm:flex-row gap-4 sm:gap-6 group">
                    {/* Timestamp */}
                    <div className="sm:w-24 shrink-0 text-left pt-1">
                      <div className="text-xs font-bold text-slate-800">{event.date}</div>
                      <div className="text-[10px] text-slate-500">{event.time}</div>
                    </div>
                    
                    {/* Icon Node */}
                    <div className={`absolute left-[-26px] top-1.5 w-6 h-6 rounded-full ${event.iconBg} flex items-center justify-center shadow-sm shrink-0 z-10`}>
                      <Icon size={12} className={event.iconColor} />
                    </div>

                    {/* Content Box */}
                    <div className="flex-1 bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <h4 className="text-[13px] font-bold text-slate-900 truncate">{event.title}</h4>
                          {event.badge && (
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${event.badge.color}`}>{event.badge.text}</span>
                          )}
                        </div>
                        {event.amount && (
                          <div className={`text-sm font-bold ${event.title === 'Payment Received' ? 'text-emerald-600' : 'text-slate-900'}`}>
                            {event.amount}
                          </div>
                        )}
                      </div>
                      
                      <p className="text-xs text-slate-600 mb-4">{event.description}</p>
                      
                      <div className="flex items-center justify-between border-t border-slate-50 pt-3 mt-1">
                        <div className="flex items-center gap-2">
                          {event.title === 'Document Expired' ? (
                            <div className="text-xs text-slate-500">System (AI)</div>
                          ) : (
                            <>
                              <div className="w-5 h-5 rounded-full bg-slate-200 overflow-hidden shrink-0">
                                <img src={`https://ui-avatars.com/api/?name=${event.user.replace(' ', '+')}&background=random&color=fff`} alt="User" />
                              </div>
                              <div className="text-[11px]">
                                <span className="font-bold text-slate-800 block leading-tight">{event.user}</span>
                                <span className="text-indigo-600 font-medium block leading-tight">{event.userRole}</span>
                              </div>
                            </>
                          )}
                        </div>
                        
                        <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer">
                          {event.actionText}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Pagination Bottom */}
            <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100">
              <span className="text-xs font-medium text-slate-500">Showing 1 to 8 of 234 activities</span>
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-400 hover:bg-slate-50"><ChevronLeft size={14}/></button>
                <button className="w-7 h-7 flex items-center justify-center rounded border border-indigo-600 bg-indigo-600 text-white font-bold text-xs">1</button>
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 text-xs">2</button>
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 text-xs">3</button>
                <span className="px-1 text-slate-400">...</span>
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 text-xs">10</button>
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-400 hover:bg-slate-50"><ChevronRight size={14}/></button>
              </div>
            </div>

          </div>
        </div>

        {/* Right Sidebar - Summary & Insights */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="font-bold text-slate-800 text-sm mb-4">Activity Summary (This Period)</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                <Truck size={18} className="text-indigo-500 mb-1" />
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Loads</div>
                <div className="text-lg font-black text-slate-800 leading-none">18</div>
                <button className="text-[10px] font-bold text-indigo-600 mt-2 hover:underline">View all</button>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                <FileText size={18} className="text-indigo-500 mb-1" />
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Invoices</div>
                <div className="text-lg font-black text-slate-800 leading-none">26</div>
                <button className="text-[10px] font-bold text-indigo-600 mt-2 hover:underline">View all</button>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                <CheckCircle size={18} className="text-emerald-500 mb-1" />
                <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-0.5">Payments</div>
                <div className="text-lg font-black text-emerald-900 leading-none">12</div>
                <button className="text-[10px] font-bold text-emerald-700 mt-2 hover:underline">View all</button>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                <FileMinus size={18} className="text-indigo-500 mb-1" />
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Documents</div>
                <div className="text-lg font-black text-slate-800 leading-none">38</div>
                <button className="text-[10px] font-bold text-indigo-600 mt-2 hover:underline">View all</button>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                <MessageSquare size={18} className="text-indigo-500 mb-1" />
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Messages</div>
                <div className="text-lg font-black text-slate-800 leading-none">12</div>
                <button className="text-[10px] font-bold text-indigo-600 mt-2 hover:underline">View all</button>
              </div>
              <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                <AlertTriangle size={18} className="text-rose-500 mb-1" />
                <div className="text-[10px] font-bold text-rose-800 uppercase tracking-wider mb-0.5">AI Alerts</div>
                <div className="text-lg font-black text-rose-900 leading-none">14</div>
                <button className="text-[10px] font-bold text-rose-700 mt-2 hover:underline">View all</button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="font-bold text-slate-800 text-sm mb-4">Top Active Users</h3>
            <div className="space-y-4">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px] font-bold shrink-0">SM</div>
                  <div>
                    <div className="text-[13px] font-bold text-slate-900 leading-tight">Sarah Mitchell</div>
                    <div className="text-[10px] text-slate-500 font-medium">Admin / Dispatch</div>
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-700">86 <span className="text-[10px] font-medium text-slate-400">actions</span></div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-[10px] font-bold shrink-0">JD</div>
                  <div>
                    <div className="text-[13px] font-bold text-slate-900 leading-tight">John Davis</div>
                    <div className="text-[10px] text-slate-500 font-medium">Accounts</div>
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-700">54 <span className="text-[10px] font-medium text-slate-400">actions</span></div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-bold shrink-0">MK</div>
                  <div>
                    <div className="text-[13px] font-bold text-slate-900 leading-tight">Michael King</div>
                    <div className="text-[10px] text-slate-500 font-medium">Driver</div>
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-700">32 <span className="text-[10px] font-medium text-slate-400">actions</span></div>
              </div>

            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 text-center">
              <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800">View All Users</button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
             <h3 className="font-bold text-slate-800 text-sm mb-4">Quick Actions</h3>
             <div className="space-y-2">
                <button className="w-full flex items-center justify-between p-2.5 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left group cursor-pointer">
                  <div className="flex items-center gap-2 text-indigo-500">
                    <FileMinus size={14} />
                    <span className="text-xs font-bold text-slate-700">Request Document from Customer</span>
                  </div>
                  <ChevronRight size={12} className="text-slate-400 group-hover:text-indigo-600" />
                </button>
                <button className="w-full flex items-center justify-between p-2.5 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left group cursor-pointer">
                  <div className="flex items-center gap-2 text-indigo-500">
                    <Calendar size={14} />
                    <span className="text-xs font-bold text-slate-700">Set Expiry Reminder</span>
                  </div>
                  <ChevronRight size={12} className="text-slate-400 group-hover:text-indigo-600" />
                </button>
                <button className="w-full flex items-center justify-between p-2.5 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left group cursor-pointer">
                  <div className="flex items-center gap-2 text-indigo-500">
                    <FilePlus size={14} />
                    <span className="text-xs font-bold text-slate-700">Create Document Template</span>
                  </div>
                  <ChevronRight size={12} className="text-slate-400 group-hover:text-indigo-600" />
                </button>
             </div>
           </div>

        </div>
      </div>

      {/* AI AR & Payments Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-slate-900 text-sm">AI Accounts Receivable & Payment Reminders</h3>
            <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-indigo-100 text-indigo-700 uppercase tracking-wider">Beta</span>
          </div>
        </div>

        {/* Top Metric Strip */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="border border-slate-100 rounded-lg p-3 bg-slate-50">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Overdue Invoices</div>
            <div className="text-lg font-black text-rose-600 flex items-center gap-2">
              <AlertTriangle size={16} /> $32,450.00
            </div>
            <div className="text-[10px] font-medium text-slate-500 mt-1">5 Invoices</div>
          </div>
          <div className="border border-slate-100 rounded-lg p-3 bg-slate-50">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Due This Week</div>
            <div className="text-lg font-black text-amber-600 flex items-center gap-2">
               <Calendar size={16} /> $7,850.00
            </div>
            <div className="text-[10px] font-medium text-slate-500 mt-1">2 Invoices</div>
          </div>
          <div className="border border-slate-100 rounded-lg p-3 bg-slate-50">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Due Next 7 Days</div>
            <div className="text-lg font-black text-indigo-600 flex items-center gap-2">
               <DollarSign size={16} /> $14,600.00
            </div>
            <div className="text-[10px] font-medium text-slate-500 mt-1">3 Invoices</div>
          </div>
          <div className="border border-slate-100 rounded-lg p-3 bg-slate-50 flex flex-col justify-center">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Average Days to Pay</div>
            <div className="text-lg font-black text-slate-800 flex items-center gap-2">
               <Activity size={16} className="text-indigo-500" /> 28 <span className="text-[10px] font-medium text-slate-500">Days</span>
            </div>
          </div>
          <div className="border border-slate-100 rounded-lg p-3 bg-slate-50 flex flex-col justify-center relative group overflow-hidden">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Predicted Late Payers</div>
            <div className="text-lg font-black text-emerald-600 flex items-center gap-2">
               <Users size={16} /> 3 <span className="text-[10px] font-medium text-slate-500">Customers</span>
            </div>
            <button className="absolute inset-y-0 right-0 px-3 bg-indigo-50 text-xs font-bold text-indigo-700 border-l border-indigo-100 hover:bg-indigo-100 transition-colors opacity-0 group-hover:opacity-100">
              View Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Next Reminder Schedule */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-slate-800 mb-3 border-b border-slate-100 pb-2">Next Reminder Schedule</h4>
            <div className="space-y-3 relative">
              <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-slate-100 -z-10"></div>
              
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 mt-1 shrink-0 z-10 border-[3px] border-white shadow-sm"></div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800">3 Days Before Due</span>
                    <span className="text-[9px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">3</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Email reminder will be sent</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-amber-500 mt-1 shrink-0 z-10 border-[3px] border-white shadow-sm"></div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800">Due Date</span>
                    <span className="text-[9px] font-bold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded">2</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Email + SMS reminder</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-rose-500 mt-1 shrink-0 z-10 border-[3px] border-white shadow-sm"></div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-rose-600">7 Days Overdue</span>
                    <span className="text-[9px] font-bold bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">1</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Follow up email + dashboard alert</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-rose-700 mt-1 shrink-0 z-10 border-[3px] border-white shadow-sm"></div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-rose-700">14 Days Overdue</span>
                    <span className="text-[9px] font-bold bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">1</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Escalate + create follow-up task</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 opacity-50">
                <div className="w-3 h-3 rounded-full bg-slate-400 mt-1 shrink-0 z-10 border-[3px] border-white shadow-sm"></div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-600">30 Days Overdue</span>
                    <span className="text-[9px] font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">0</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Escalate to management</div>
                </div>
              </div>

            </div>
          </div>

          {/* AI Draft Reminder Preview */}
          <div className="md:col-span-4 bg-slate-50 rounded-lg border border-slate-200 p-4 flex flex-col">
            <h4 className="text-xs font-bold text-slate-800 mb-3 border-b border-slate-200 pb-2 flex items-center gap-2">
              <Zap size={14} className="text-indigo-500" /> AI Draft Reminder Preview
            </h4>
            <div className="text-[10px] space-y-1 mb-3 text-slate-600 font-medium bg-white p-2 rounded border border-slate-100">
              <div className="flex"><span className="w-8 text-slate-400">To:</span> <span className="text-slate-800">accounts@abcmotors.com.au</span></div>
              <div className="flex"><span className="w-8 text-slate-400">Cc:</span> <span className="text-slate-800">sarah.m@herologistics.com</span></div>
              <div className="flex mt-1 pt-1 border-t border-slate-50"><span className="w-8 text-slate-400">Subject:</span> <span className="text-indigo-700 font-bold">Payment Reminder - Invoice INV-12456</span></div>
            </div>
            <div className="text-[10px] text-slate-700 leading-relaxed flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <p className="mb-2">Hi ABC Motors Pty Ltd,</p>
              <p className="mb-2">This is a friendly reminder that invoice INV-12456 for <strong>$32,450.00</strong> is now due. Please find the invoice attached for your reference.</p>
              <p className="mb-2">Payment due date: <span className="text-rose-600 font-bold">05 Jul 2025</span></p>
              <p className="mb-4">Thank you for your continued business.</p>
              <p>Kind regards,<br/><strong>Hero Logistics Accounts Team</strong></p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-200 flex justify-center">
              <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800">Preview All Reminders</button>
            </div>
          </div>

          {/* Debtor Ageing & AI Insights */}
          <div className="md:col-span-5 flex flex-col sm:flex-row gap-6">
            
            <div className="flex-1 flex flex-col items-center">
              <h4 className="text-xs font-bold text-slate-800 mb-4 w-full border-b border-slate-100 pb-2">Debtor Ageing</h4>
              
              {/* CSS Donut Chart */}
              <div className="relative w-32 h-32 mb-4 shrink-0">
                <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                  {/* Current (56.8%) */}
                  <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#10b981" strokeWidth="6" strokeDasharray="56.8 43.2" strokeDashoffset="0"></circle>
                  {/* 31-60 days (25.2%) */}
                  <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#f59e0b" strokeWidth="6" strokeDasharray="25.2 74.8" strokeDashoffset="-56.8"></circle>
                  {/* 61-90 days (10.9%) */}
                  <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#ef4444" strokeWidth="6" strokeDasharray="10.9 89.1" strokeDashoffset="-82"></circle>
                  {/* 90+ days (6.9%) */}
                  <circle cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#7f1d1d" strokeWidth="6" strokeDasharray="6.9 93.1" strokeDashoffset="-92.9"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[9px] font-bold text-slate-500 uppercase">Total</span>
                  <span className="text-[11px] font-black text-slate-900">$32,450.00</span>
                </div>
              </div>
              
              <div className="w-full space-y-1.5 text-[10px]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div><span className="text-slate-600 font-medium">Current (0-30 days)</span></div>
                  <div className="flex items-center gap-3"><span className="font-bold text-slate-800">$18,450.00</span><span className="text-slate-400 w-8 text-right">(56.8%)</span></div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div><span className="text-slate-600 font-medium">31 - 60 days</span></div>
                  <div className="flex items-center gap-3"><span className="font-bold text-slate-800">$8,200.00</span><span className="text-slate-400 w-8 text-right">(25.2%)</span></div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div><span className="text-slate-600 font-medium">61 - 90 days</span></div>
                  <div className="flex items-center gap-3"><span className="font-bold text-slate-800">$3,550.00</span><span className="text-slate-400 w-8 text-right">(10.9%)</span></div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-rose-900"></div><span className="text-slate-600 font-medium">90+ days</span></div>
                  <div className="flex items-center gap-3"><span className="font-bold text-slate-800">$2,250.00</span><span className="text-slate-400 w-8 text-right">(6.9%)</span></div>
                </div>
              </div>
              <div className="mt-3 pt-2 w-full text-center border-t border-slate-100">
                <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800">View Full Ageing Report</button>
              </div>
            </div>

            <div className="flex-1 flex flex-col bg-slate-50 border border-slate-200 rounded-lg p-3">
              <h4 className="text-[11px] font-bold text-indigo-900 mb-3 flex items-center gap-1.5"><Zap size={12} className="text-indigo-600"/> AI Insights</h4>
              <ul className="space-y-3 text-[10px] text-slate-700 font-medium flex-1">
                <li className="flex items-start gap-2">
                  <CheckCircle size={12} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>ABC Motors usually pays 7 days after due date.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle size={12} className="text-amber-500 shrink-0 mt-0.5" />
                  <span>2 invoices are at risk of going 30+ days overdue.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone size={12} className="text-indigo-500 shrink-0 mt-0.5" />
                  <span>Best time to call is between 9-11 AM (based on history).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={12} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Customer responded to email 85% of the time.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle size={12} className="text-rose-500 shrink-0 mt-0.5" />
                  <span>Consider a phone call for overdue invoices over 14 days.</span>
                </li>
              </ul>
              <div className="mt-2 pt-2 border-t border-slate-200 text-center">
                <button className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800">View All AI Insights</button>
              </div>
            </div>
            
          </div>
        </div>

      </div>

      {/* Filter Modal */}
      <SimpleModal isOpen={filterModalOpen} onClose={() => setFilterModalOpen(false)} title="Advanced Filters">
         <div className="space-y-4">
           <div className="bg-indigo-50 text-indigo-800 p-3 rounded-lg text-xs font-medium">Use advanced filters to narrow down the activity timeline.</div>
           <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-xs font-bold text-slate-700 mb-1">Date Range Start</label>
               <input type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
             </div>
             <div>
               <label className="block text-xs font-bold text-slate-700 mb-1">Date Range End</label>
               <input type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
             </div>
           </div>
           <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Specific User</label>
              <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500">
                <option>All Users</option>
                <option>Sarah Mitchell</option>
                <option>John Davis</option>
                <option>Michael King</option>
              </select>
           </div>
           <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 mt-4">
             <button onClick={() => setFilterModalOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer">Clear Filters</button>
             <button onClick={() => { alert('Filters applied'); setFilterModalOpen(false); }} className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm cursor-pointer">Apply Filters</button>
           </div>
         </div>
      </SimpleModal>

    </div>
  );
};

export default CustomerActivityTab;
