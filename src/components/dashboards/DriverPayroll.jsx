import React, { useState } from 'react';
import {
  ChevronLeft, ChevronRight, ChevronDown, CheckCircle2, AlertTriangle, Clock, Calendar,
  HelpCircle, Bell, MessageSquare, MoreHorizontal, Mail, Phone, MapPin, Sparkles, Plus, PlusCircle,
  Trash2, Edit, Check, X, Shield, Truck, Eye, RefreshCw, Send, ShieldCheck, Printer, Download, Share2
} from 'lucide-react';

const DriverPayroll = ({ onBack, onBackToOverview, onViewAssignments, isTabMode, driver }) => {
  // Tabs State
  const [activeTab, setActiveTab] = useState('Pay Overview');

  // Dropdown States
  const [showActionsDropdown, setShowActionsDropdown] = useState(false);

  // Modals State
  const [showPayslipModal, setShowPayslipModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Chat State
  const [messages, setMessages] = useState([
    { sender: 'Sarah Mitchell', text: 'Hi Mike, I have processed your payroll adjustments for the week.', time: 'Today, 11:30 AM' },
    { sender: 'Mike Thompson', text: 'Thank you Sarah, looks good to me.', time: 'Today, 11:40 AM' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  // Default driver values fallback
  const defaultDriver = {
    name: 'Mike Thompson',
    id: 'DRV001',
    status: 'On Duty',
    licenceType: 'HR (Heavy Rigid)',
    licenceNo: 'LP11234567',
    licenceState: 'NSW',
    phone: '345 678',
    email: 'mike.thompson@herologistics.com.au',
    dob: '15/06/1990',
    age: 34,
    baseLocation: 'Sydney NSW',
    compliance: '100% Compliant',
    lastUpdated: 'Today, 8:30 AM'
  };

  // Driver Profile Information State
  const [driverInfo, setDriverInfo] = useState(() => {
    if (driver) {
      return {
        name: driver.name || `${driver.firstName} ${driver.lastName}`,
        id: driver.id || driver.employeeId,
        status: driver.status || 'Available',
        licenceType: driver.licenceType ? driver.licenceType.split('\n')[0] : 'HR (Heavy Rigid)',
        licenceNo: driver.licenceNo || 'LP11234567',
        licenceState: driver.licenceState || 'NSW',
        phone: driver.phone || '345 678',
        email: driver.email || 'mike.thompson@herologistics.com.au',
        dob: driver.dob || '15/06/1990',
        age: driver.age || 34,
        baseLocation: driver.address || 'Sydney NSW',
        compliance: driver.compliance ? driver.compliance.split('\n')[0] + ' Compliant' : '100% Compliant',
        lastUpdated: 'Just Now'
      };
    }
    return defaultDriver;
  });

  // Payroll Overview Stats State
  const [stats, setStats] = useState({
    totalEarnings: '$3,265.00',
    netPay: '$2,940.50',
    loadsCompleted: '18',
    totalKm: '7,842 km',
    avgDailyEarnings: '$163.25',
    payRate: '$550.00 / day',
    payRateType: 'Daily Rate'
  });

  // Earnings Table Data State
  const [earningsData, setEarningsData] = useState([
    { date: '19/07/2025', loadId: 'LD-12557', desc: 'Melbourne VIC ➔ Sydney NSW', type: 'Daily Rate', qty: '1 day', rate: '$550.00 / day', amount: 550.00, status: 'Approved' },
    { date: '18/07/2025', loadId: 'LD-12546', desc: 'Sydney NSW ➔ Brisbane QLD', type: 'Daily Rate', qty: '1 day', rate: '$550.00 / day', amount: 550.00, status: 'Approved' },
    { date: '17/07/2025', loadId: 'LD-12532', desc: 'Brisbane QLD ➔ Adelaide SA', type: 'Daily Rate', qty: '1 day', rate: '$550.00 / day', amount: 550.00, status: 'Approved' },
    { date: '16/07/2025', loadId: 'EXP-2045', desc: 'Fuel Reimbursement', type: 'Allowance', qty: '—', rate: '$120.00', amount: 120.00, status: 'Approved' },
    { date: '15/07/2025', loadId: 'TA-1123', desc: 'Truck Wash', type: 'Allowance', qty: '—', rate: '$50.00', amount: 50.00, status: 'Approved' },
    { date: '14/07/2025', loadId: 'ADV-3342', desc: 'Advance Deduction', type: 'Deduction', qty: '—', rate: '-$300.00', amount: -300.00, status: 'Approved' },
    { date: '11/07/2025', loadId: 'LD-12488', desc: 'Newcastle NSW ➔ Sydney NSW', type: 'Daily Rate', qty: '1 day', rate: '$550.00 / day', amount: 550.00, status: 'Approved' },
    { date: '10/07/2025', loadId: 'EXP-1999', desc: 'Tolls Reimbursement', type: 'Allowance', qty: '—', rate: '$45.00', amount: 45.00, status: 'Approved' },
    { date: '09/07/2025', loadId: 'LD-12460', desc: 'Sydney NSW ➔ Canberra ACT', type: 'Daily Rate', qty: '1 day', rate: '$550.00 / day', amount: 550.00, status: 'Approved' },
    { date: '08/07/2025', loadId: 'EXP-1801', desc: 'Overnight Parking Allowance', type: 'Allowance', qty: '—', rate: '$60.00', amount: 60.00, status: 'Approved' }
  ]);

  // Sidebar Payments State
  const sidebarSummary = {
    totalEarnings: '$3,265.00',
    totalAllowances: '$215.00',
    totalDeductions: '-$324.50',
    netPay: '$2,940.50',
    payPeriod: '01/07/2025 - 31/07/2025',
    paymentDate: '01/08/2025',
    paymentMethod: 'Bank Transfer'
  };

  // Status Handlers
  const handleStatusChange = (newStatus) => {
    setDriverInfo(prev => ({
      ...prev,
      status: newStatus,
      lastUpdated: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    }));
  };

  // Chat message send handler
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setMessages(prev => [...prev, {
      sender: 'Sarah Mitchell',
      text: newMessage,
      time: 'Just Now'
    }]);
    setNewMessage('');

    setTimeout(() => {
      setMessages(prev => [...prev, {
        sender: 'Mike Thompson',
        text: 'Noted, thank you for confirming.',
        time: 'Just Now'
      }]);
    }, 1500);
  };

  // Approve action handler
  const handleApproveEntry = (loadId) => {
    setEarningsData(prev => prev.map(item => item.loadId === loadId ? { ...item, status: 'Approved' } : item));
    alert(`Earning entry ${loadId} approved.`);
  };

  // Delete action handler
  const handleDeleteEntry = (loadId) => {
    setEarningsData(prev => prev.filter(item => item.loadId !== loadId));
    alert(`Earning entry ${loadId} deleted.`);
  };

  // Table computations
  const filteredData = earningsData.filter(item => 
    item.loadId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const entriesPerPage = 8;
  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const displayedData = filteredData.slice((currentPage - 1) * entriesPerPage, currentPage * entriesPerPage);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'On Duty': return 'bg-green-50 text-green-700 border-green-200';
      case 'Off Duty': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Available': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Busy': return 'bg-red-50 text-red-700 border-red-200';
      case 'On Leave': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className={isTabMode ? "" : "p-4 sm:p-6 min-h-screen bg-[#F8FAFC]"}>
      {!isTabMode && (
        <>
      {/* Top Header / Breadcrumbs Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 text-[11px] font-medium border-b border-gray-200 pb-4">
        <div className="flex items-center text-gray-500 mb-4 sm:mb-0">
          <span className="hover:text-gray-900 cursor-pointer" onClick={onBack}>Home</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="hover:text-gray-900 cursor-pointer" onClick={onBack}>Drivers</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="hover:text-gray-900 cursor-pointer" onClick={onBack}>Drivers List</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="hover:text-gray-900 cursor-pointer" onClick={onBackToOverview}>Driver Details</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="text-gray-900 font-bold">Payroll</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-semibold cursor-pointer">
            <HelpCircle size={14} /> Need help?
          </button>
          <div className="relative cursor-pointer">
            <MessageSquare size={16} className="text-gray-600" />
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] font-bold px-1 py-0.5 rounded-full">3</span>
          </div>
          <div className="relative cursor-pointer mr-2">
            <Bell size={16} className="text-gray-600" />
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] font-bold px-1 py-0.5 rounded-full">12</span>
          </div>
          <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px] font-bold cursor-pointer">
            SM
          </div>
        </div>
      </div>

      {/* Page Title & Core Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-[22px] font-bold text-gray-900">4.5 Driver Payroll</h1>
            <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
              <ShieldCheck size={14} className="text-blue-600 fill-blue-50" />
            </div>
          </div>
          <p className="text-gray-500 text-[10px] mt-0.5">Manage driver pay rates, earnings, deductions and payments.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <button 
            onClick={() => setShowMessageModal(true)}
            className="px-3 py-1.5 bg-white border border-indigo-200 rounded-lg text-[10px] font-bold text-[#4F46E5] hover:bg-purple-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <MessageSquare size={12} /> Message Driver
          </button>
          
          <button 
            onClick={() => setShowPayslipModal(true)}
            className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-bold text-gray-800 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Download size={12} /> Generate Payslip
          </button>

          <div className="relative">
            <button 
              onClick={() => setShowActionsDropdown(!showActionsDropdown)}
              className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              More Actions <ChevronDown size={12} />
            </button>
            {showActionsDropdown && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10 text-[10px] text-gray-700 font-bold">
                <button className="w-full text-left px-3 py-2 hover:bg-gray-50 border-b border-gray-100" onClick={() => { onViewAssignments(); setShowActionsDropdown(false); }}>View Assignments</button>
                <button className="w-full text-left px-3 py-2 hover:bg-gray-50 border-b border-gray-100" onClick={() => { alert('Edit Payroll settings dashboard option.'); setShowActionsDropdown(false); }}>Edit Payroll</button>
                <button className="w-full text-left px-3 py-2 hover:bg-gray-50 border-b border-gray-100" onClick={() => { alert('Exporting payroll data...'); setShowActionsDropdown(false); }}>Export Payroll</button>
                <button className="w-full text-left px-3 py-2 hover:bg-gray-50" onClick={() => { alert('Downloading Report...'); setShowActionsDropdown(false); }}>Download Report</button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 ml-2">
            <button className="p-1.5 bg-white border border-gray-200 rounded text-gray-400 hover:bg-gray-50 shadow-sm cursor-pointer" onClick={onBack} title="Back to list"><ChevronLeft size={14} /></button>
            <button className="p-1.5 bg-white border border-gray-200 rounded text-gray-400 hover:bg-gray-50 shadow-sm cursor-pointer" onClick={() => alert('Navigate next driver')} title="Next driver"><ChevronRight size={14} /></button>
          </div>
          </div>
        </div>

      {/* Top Flex Row containing Profile Card and Payroll Summary Card */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        
        {/* Driver Information Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col lg:flex-row gap-6 w-full lg:w-[68%] mb-0">
          
          {/* Left Avatar & Info Grid */}
          <div className="flex-grow flex flex-col sm:flex-row gap-5">
            <div className="relative shrink-0 mx-auto sm:mx-0">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&fit=crop&q=60" 
                alt="Mike Thompson" 
                className="w-[84px] h-[84px] rounded-full object-cover border border-gray-100" 
              />
              <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
            </div>

            <div className="flex-grow">
              <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
                <h2 className="text-[17px] font-bold text-gray-900">{driverInfo.name}</h2>
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${getStatusBadgeClass(driverInfo.status)}`}>
                  {driverInfo.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-4 text-[10.5px]">
                <div>
                  <span className="text-gray-500 font-semibold block mb-0.5">Employee ID</span>
                  <span className="font-extrabold text-gray-900">{driverInfo.id}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-semibold block mb-0.5">Licence Type</span>
                  <span className="font-extrabold text-gray-900">{driverInfo.licenceType}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-semibold block mb-0.5">Phone</span>
                  <span className="font-extrabold text-gray-900">{driverInfo.phone}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-semibold block mb-0.5">Email</span>
                  <span className="font-extrabold text-gray-900 truncate block max-w-[170px]" title={driverInfo.email}>{driverInfo.email}</span>
                </div>
                
                <div>
                  <span className="text-gray-500 font-semibold block mb-0.5">Date of Birth</span>
                  <span className="font-extrabold text-gray-900">{driverInfo.dob} ({driverInfo.age})</span>
                </div>
                <div>
                  <span className="text-gray-500 font-semibold block mb-0.5">Licence Number</span>
                  <span className="font-extrabold text-gray-900">{driverInfo.licenceNo}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-semibold block mb-0.5">Licence State</span>
                  <span className="font-extrabold text-gray-900">{driverInfo.licenceState}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-semibold block mb-0.5">Base Location</span>
                  <span className="font-extrabold text-gray-900">{driverInfo.baseLocation}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Status / Compliance box */}
          <div className="w-full lg:w-64 shrink-0 flex flex-row lg:flex-col justify-between sm:justify-around lg:justify-start gap-4 border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-6">
            <div>
              <span className="text-[10px] text-gray-500 font-bold block mb-1">Driver Status</span>
              <div className="relative w-[140px]">
                <select 
                  value={driverInfo.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-300 text-gray-800 font-bold text-[10.5px] py-1.5 pl-3 pr-8 rounded-lg focus:outline-none focus:border-indigo-500 cursor-pointer shadow-sm"
                >
                  <option value="On Duty">On Duty</option>
                  <option value="Off Duty">Off Duty</option>
                  <option value="Available">Available</option>
                  <option value="Busy">Busy</option>
                  <option value="On Leave">On Leave</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={12} />
              </div>
            </div>

            <div className="mt-2 lg:mt-3">
              <span className="text-[10px] text-gray-500 font-bold block mb-1.5">Overall Compliance</span>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                  <Shield className="text-green-600 fill-green-50" size={16} />
                </div>
                <div>
                  <span className="text-[12px] font-extrabold text-gray-900 block leading-tight">100%</span>
                  <span className="text-[9px] font-extrabold text-green-600">Compliant</span>
                </div>
              </div>
              <span className="text-[9px] text-gray-400 font-bold block mt-2.5">Last Updated: {driverInfo.lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Payroll Summary Card */}
        <div className="w-full lg:w-[32%] bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50">
            <h3 className="text-[11.5px] font-bold text-gray-900">Payroll Summary (July 2025)</h3>
          </div>
          
          <div className="p-4 flex-grow flex flex-col justify-between text-[10px]">
            <div className="space-y-3.5">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold">Total Earnings</span>
                <span className="font-extrabold text-gray-900">{sidebarSummary.totalEarnings}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold">Total Allowances</span>
                <span className="font-extrabold text-gray-900">{sidebarSummary.totalAllowances}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold">Total Deductions</span>
                <span className="font-extrabold text-red-600">{sidebarSummary.totalDeductions}</span>
              </div>
              
              <div className="h-px bg-gray-150 my-1"></div>

              <div className="flex justify-between items-center">
                <span className="text-gray-950 font-black">Net Pay</span>
                <span className="text-[13.5px] font-black text-green-700">{sidebarSummary.netPay}</span>
              </div>

              <div className="h-px bg-gray-150 my-1"></div>

              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold">Pay Period</span>
                <span className="font-bold text-gray-800">{sidebarSummary.payPeriod}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold">Payment Date</span>
                <span className="font-bold text-gray-800">{sidebarSummary.paymentDate}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold">Payment Method</span>
                <span className="font-bold text-gray-800">{sidebarSummary.paymentMethod}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
      </>
      )}

      {/* Tabs Menu */}
      <div className="flex flex-wrap gap-4 border-b border-gray-200 mb-6 text-[10.5px] font-bold">
        {[
          'Pay Overview',
          'Pay History',
          'Pay Rates & Rules',
          'Allowances',
          'Deductions',
          'Leave',
          'Superannuation'
        ].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 border-b-2 font-extrabold px-1 transition-colors duration-150 cursor-pointer ${
              activeTab === tab 
                ? 'border-[#6B21A8] text-[#6B21A8]' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Column Grid */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left main area (Pay Overview content) */}
        <div className="w-full lg:w-[73%] flex flex-col gap-6">
          
          {activeTab === 'Pay Overview' && (
            <>
              {/* Payroll Overview Stats Cards */}
              <div className="grid grid-cols-2 md:grid-cols-6 gap-3.5">
                
                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                  <span className="text-[9.5px] font-extrabold text-gray-400 block uppercase tracking-wider">Total Earnings (This Month)</span>
                  <span className="text-[17px] font-black text-gray-900 block mt-2">{stats.totalEarnings}</span>
                  <span className="text-[9px] text-green-600 font-extrabold flex items-center gap-1 mt-1">
                    ↑ 12% <span className="text-gray-400 font-semibold">vs last month</span>
                  </span>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                  <span className="text-[9.5px] font-extrabold text-gray-400 block uppercase tracking-wider">Net Pay (This Month)</span>
                  <span className="text-[17px] font-black text-gray-900 block mt-2">{stats.netPay}</span>
                  <span className="text-[9px] text-green-600 font-extrabold flex items-center gap-1 mt-1">
                    ↑ 10% <span className="text-gray-400 font-semibold">vs last month</span>
                  </span>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                  <span className="text-[9.5px] font-extrabold text-gray-400 block uppercase tracking-wider">Loads Completed</span>
                  <span className="text-[17px] font-black text-gray-900 block mt-2">{stats.loadsCompleted}</span>
                  <span className="text-[9px] text-green-600 font-extrabold flex items-center gap-1 mt-1">
                    ↑ 8 <span className="text-gray-400 font-semibold">vs last month</span>
                  </span>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                  <span className="text-[9.5px] font-extrabold text-gray-400 block uppercase tracking-wider">Total Kilometres</span>
                  <span className="text-[17px] font-black text-gray-900 block mt-2">{stats.totalKm}</span>
                  <span className="text-[9px] text-green-600 font-extrabold flex items-center gap-1 mt-1">
                    ↑ 654 km <span className="text-gray-400 font-semibold">vs last month</span>
                  </span>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                  <span className="text-[9.5px] font-extrabold text-gray-400 block uppercase tracking-wider">Avg. Daily Earnings</span>
                  <span className="text-[17px] font-black text-gray-900 block mt-2">{stats.avgDailyEarnings}</span>
                  <span className="text-[9px] text-green-600 font-extrabold flex items-center gap-1 mt-1">
                    ↑ $12.40 <span className="text-gray-400 font-semibold">vs last month</span>
                  </span>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                  <span className="text-[9.5px] font-extrabold text-gray-400 block uppercase tracking-wider">Pay Rate</span>
                  <span className="text-[15px] font-black text-gray-900 block mt-2">{stats.payRate}</span>
                  <span className="text-[9px] text-gray-400 font-extrabold block mt-2.5">{stats.payRateType}</span>
                </div>

              </div>

              {/* Earnings Summary Table Section */}
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                
                <div className="px-4 py-3.5 border-b border-gray-150 bg-gray-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <h3 className="text-[12px] font-bold text-gray-900">Earnings Summary (This Month)</h3>
                  
                  {/* Search filter input */}
                  <div className="relative w-full sm:w-64">
                    <input 
                      type="text"
                      placeholder="Search by Load ID or description..."
                      value={searchQuery}
                      onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                      className="w-full pl-3 pr-8 py-1.5 border border-gray-300 rounded-lg text-[10px] focus:outline-none focus:border-indigo-500 font-semibold text-gray-800"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"><X size={12} /></button>
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[10.5px] whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-gray-200 bg-white text-gray-500 font-extrabold">
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-3">Load ID</th>
                        <th className="py-3 px-3">Route / Description</th>
                        <th className="py-3 px-3">Type</th>
                        <th className="py-3 px-3">Hours / Days / Km</th>
                        <th className="py-3 px-3">Rate</th>
                        <th className="py-3 px-3">Amount</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150 font-medium">
                      {displayedData.length === 0 ? (
                        <tr>
                          <td colSpan="9" className="py-8 text-center text-gray-400 font-semibold">No payroll entries found matching query.</td>
                        </tr>
                      ) : (
                        displayedData.map((row, idx) => (
                          <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-3.5 px-4 text-gray-600 font-medium">{row.date}</td>
                            <td className="py-3.5 px-3 font-extrabold text-[#4F46E5] hover:underline cursor-pointer" onClick={() => alert(`Opening details of load ${row.loadId}`)}>{row.loadId}</td>
                            <td className="py-3.5 px-3 font-semibold text-gray-900">{row.desc}</td>
                            <td className="py-3.5 px-3">
                              <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${
                                row.type === 'Daily Rate' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                row.type === 'Allowance' ? 'bg-green-50 text-green-700 border border-green-200' :
                                'bg-red-50 text-red-700 border border-red-200'
                              }`}>
                                {row.type}
                              </span>
                            </td>
                            <td className="py-3.5 px-3 text-gray-700 font-semibold">{row.qty}</td>
                            <td className="py-3.5 px-3 text-gray-600 font-bold">{row.rate}</td>
                            <td className={`py-3.5 px-3 font-extrabold ${row.amount < 0 ? 'text-red-650' : 'text-gray-900'}`}>
                              {row.amount < 0 ? `-$${Math.abs(row.amount).toFixed(2)}` : `$${row.amount.toFixed(2)}`}
                            </td>
                            <td className="py-3.5 px-3">
                              <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-green-50 text-green-700 border border-green-200">
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <button className="p-1 text-gray-500 hover:text-gray-800 rounded hover:bg-gray-100" title="View details" onClick={() => alert(`View record details for ${row.loadId}`)}><Eye size={12} /></button>
                                <button className="p-1 text-green-600 hover:text-green-800 rounded hover:bg-green-50" title="Approve" onClick={() => handleApproveEntry(row.loadId)}><Check size={12} /></button>
                                <button className="p-1 text-red-500 hover:text-red-700 rounded hover:bg-red-50" title="Delete record" onClick={() => handleDeleteEntry(row.loadId)}><Trash2 size={12} /></button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls */}
                <div className="border-t border-gray-150 px-4 py-2.5 flex items-center justify-between text-[10.5px] text-gray-500 bg-white font-semibold">
                  <div>Showing {(currentPage - 1) * entriesPerPage + 1} to {Math.min(currentPage * entriesPerPage, totalEntries)} of {totalEntries} entries</div>
                  
                  {totalPages > 1 && (
                    <div className="flex items-center gap-1 font-bold">
                      <button 
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        className={`p-1 border border-gray-200 rounded text-gray-400 hover:bg-gray-50 ${currentPage === 1 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <ChevronLeft size={14} />
                      </button>
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <button
                          key={p}
                          onClick={() => setCurrentPage(p)}
                          className={`w-6 h-6 rounded flex items-center justify-center border font-bold transition-all cursor-pointer ${
                            currentPage === p 
                              ? 'bg-white shadow-xs font-black' 
                              : 'bg-white border-gray-200 text-gray-650 hover:bg-gray-50'
                          }`}
                          style={currentPage === p ? { color: '#6B21A8', borderColor: '#E9D5FF', backgroundColor: '#FFFFFF' } : {}}
                        >
                          {p}
                        </button>
                      ))}

                      <button 
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        className={`p-1 border border-gray-200 rounded text-gray-400 hover:bg-gray-50 ${currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </>
          )}

          {activeTab === 'Pay History' && (
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
                <h3 className="text-[12px] font-bold text-gray-900">Pay History & Invoice Logs</h3>
                <span className="text-[9px] text-gray-500 font-semibold">Completed payout records</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[10px] whitespace-nowrap">
                  <thead>
                    <tr className="border-b border-gray-200 bg-white text-gray-500 font-bold">
                      <th className="py-2.5 px-4">Pay Period</th>
                      <th className="py-2.5 px-3">Base Earnings</th>
                      <th className="py-2.5 px-3">Allowances</th>
                      <th className="py-2.5 px-3">Deductions</th>
                      <th className="py-2.5 px-3">Net Paid</th>
                      <th className="py-2.5 px-3">Payment Date</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">01 Jul - 15 Jul 2025</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">$3,300.00</td>
                      <td className="py-3 px-3 text-green-600 font-semibold">+$215.00</td>
                      <td className="py-3 px-3 text-red-500 font-semibold">-$324.50</td>
                      <td className="py-3 px-3 font-extrabold text-gray-900">$3,190.50</td>
                      <td className="py-3 px-3 font-medium text-gray-600">18/07/2025</td>
                      <td className="py-3 px-3">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-green-50 text-green-700 border-green-200">
                          Paid
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button onClick={() => alert('Downloading payslip for 01 Jul - 15 Jul 2025')} className="px-2.5 py-1 bg-white border border-gray-200 rounded text-gray-700 hover:bg-gray-50 font-bold text-[9px] shadow-xs cursor-pointer">
                          Download
                        </button>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">16 Jun - 30 Jun 2025</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">$3,300.00</td>
                      <td className="py-3 px-3 text-green-600 font-semibold">+$310.00</td>
                      <td className="py-3 px-3 text-red-500 font-semibold">-$120.00</td>
                      <td className="py-3 px-3 font-extrabold text-gray-900">$3,490.00</td>
                      <td className="py-3 px-3 font-medium text-gray-600">03/07/2025</td>
                      <td className="py-3 px-3">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-green-50 text-green-700 border-green-200">
                          Paid
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button onClick={() => alert('Downloading payslip for 16 Jun - 30 Jun 2025')} className="px-2.5 py-1 bg-white border border-gray-200 rounded text-gray-700 hover:bg-gray-50 font-bold text-[9px] shadow-xs cursor-pointer">
                          Download
                        </button>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">01 Jun - 15 Jun 2025</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">$3,300.00</td>
                      <td className="py-3 px-3 text-green-600 font-semibold">+$150.00</td>
                      <td className="py-3 px-3 text-red-500 font-semibold">-$450.00</td>
                      <td className="py-3 px-3 font-extrabold text-gray-900">$3,000.00</td>
                      <td className="py-3 px-3 font-medium text-gray-600">18/06/2025</td>
                      <td className="py-3 px-3">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-green-50 text-green-700 border-green-200">
                          Paid
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button onClick={() => alert('Downloading payslip for 01 Jun - 15 Jun 2025')} className="px-2.5 py-1 bg-white border border-gray-200 rounded text-gray-700 hover:bg-gray-50 font-bold text-[9px] shadow-xs cursor-pointer">
                          Download
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'Pay Rates & Rules' && (
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-5">
              <div className="border-b border-gray-150 pb-3">
                <h3 className="text-[12px] font-bold text-gray-900">Pay Rates & Rules Contract</h3>
                <p className="text-[9px] text-gray-500 font-semibold mt-0.5">Approved pricing structure for this driver's role</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Base Rate Type</span>
                  <span className="text-[12px] font-black text-gray-900 block mt-1">Daily Flat Rate</span>
                </div>
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Base Rate Value</span>
                  <span className="text-[12px] font-black text-[#6B21A8] block mt-1" style={{ color: '#6B21A8' }}>$550.00 / Day</span>
                </div>
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Standard Weekly Hours Limit</span>
                  <span className="text-[12px] font-black text-gray-900 block mt-1">38 Hours</span>
                </div>
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Overtime Hourly Rate</span>
                  <span className="text-[12px] font-black text-gray-900 block mt-1">$45.00 / Hour</span>
                </div>
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Weekend Work Rate</span>
                  <span className="text-[12px] font-black text-gray-900 block mt-1">$65.00 / Hour</span>
                </div>
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Public Holidays Rate</span>
                  <span className="text-[12px] font-black text-gray-900 block mt-1">Double Time ($90.00 / Hour)</span>
                </div>
              </div>

              <div className="border border-purple-100 bg-purple-50/30 rounded-lg p-4 text-[10px]">
                <h4 className="font-extrabold text-[#4C1D95] mb-1.5">Special Pricing Agreements</h4>
                <p className="text-gray-700 font-semibold leading-relaxed">
                  Interstate long-haul route assignments (NSW to QLD, NSW to VIC) receive a flat regional bonus of <strong>$100.00 per trip</strong>, which is categorized under Allowances during the timesheet review stage.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'Allowances' && (
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
                <h3 className="text-[12px] font-bold text-gray-900">Active & Pending Allowances</h3>
                <span className="text-[9px] text-gray-500 font-semibold">Tolls, fuel, and travel reimbursements</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[10px] whitespace-nowrap">
                  <thead>
                    <tr className="border-b border-gray-200 bg-white text-gray-500 font-bold">
                      <th className="py-2.5 px-4">Allowance Type</th>
                      <th className="py-2.5 px-3">Description / Reference</th>
                      <th className="py-2.5 px-3">Date Submitted</th>
                      <th className="py-2.5 px-3">Amount</th>
                      <th className="py-2.5 px-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">Fuel Reimbursement</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">Trip to Newcastle (Inv-028481)</td>
                      <td className="py-3 px-3 font-medium text-gray-600">12/07/2025</td>
                      <td className="py-3 px-3 text-green-600 font-extrabold">+$120.00</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-green-50 text-green-700 border-green-200">
                          Approved
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">Tolls & Parking</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">M4/M7 Toll fees (E-Toll sync)</td>
                      <td className="py-3 px-3 font-medium text-gray-600">10/07/2025</td>
                      <td className="py-3 px-3 text-green-600 font-extrabold">+$45.00</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-green-50 text-green-700 border-green-200">
                          Approved
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">Meal Allowance</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">Overnight stay Melbourne (Meal receipt)</td>
                      <td className="py-3 px-3 font-medium text-gray-600">08/07/2025</td>
                      <td className="py-3 px-3 text-green-600 font-extrabold">+$50.00</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-yellow-50 text-yellow-700 border-yellow-200">
                          Pending Approval
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'Deductions' && (
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
                <h3 className="text-[12px] font-bold text-gray-900">Deductions & Salary Sacrifice</h3>
                <span className="text-[9px] text-gray-500 font-semibold">Taxes, equipment contribution, and penalties</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[10px] whitespace-nowrap">
                  <thead>
                    <tr className="border-b border-gray-200 bg-white text-gray-500 font-bold">
                      <th className="py-2.5 px-4">Deduction Type</th>
                      <th className="py-2.5 px-3">Description / Reference</th>
                      <th className="py-2.5 px-3">Date Applied</th>
                      <th className="py-2.5 px-3">Amount</th>
                      <th className="py-2.5 px-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">Salary Sacrifice (Laptop)</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">Monthly equipment deduction (3 of 12)</td>
                      <td className="py-3 px-3 font-medium text-gray-600">15/07/2025</td>
                      <td className="py-3 px-3 text-red-500 font-extrabold">-$150.00</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-purple-50 text-purple-700 border-purple-200">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">Uniform Deduction</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">Company high-vis safety vests & boots</td>
                      <td className="py-3 px-3 font-medium text-gray-600">01/07/2025</td>
                      <td className="py-3 px-3 text-red-500 font-extrabold">-$50.00</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-blue-50 text-blue-700 border-blue-200">
                          Processed
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">Minor Vehicle Repair Share</td>
                      <td className="py-3 px-3 font-semibold text-gray-700">Bumper contribution - Job #PO-12540</td>
                      <td className="py-3 px-3 font-medium text-gray-600">25/06/2025</td>
                      <td className="py-3 px-3 text-red-500 font-extrabold">-$124.50</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-blue-50 text-blue-700 border-blue-200">
                          Processed
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'Leave' && (
            <div className="space-y-6">
              {/* Leave Balances Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-50 border border-green-200 text-green-600 flex items-center justify-center shrink-0">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Annual Leave</span>
                    <span className="text-[14px] font-black text-gray-900 block mt-0.5">12.5 Days Available</span>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Sick & Carer's Leave</span>
                    <span className="text-[14px] font-black text-gray-900 block mt-0.5">8.0 Days Available</span>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                    <AlertTriangle size={18} />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Unpaid Leave</span>
                    <span className="text-[14px] font-black text-gray-900 block mt-0.5">2.0 Days Taken (YTD)</span>
                  </div>
                </div>
              </div>

              {/* Leave History Card */}
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
                  <h3 className="text-[12px] font-bold text-gray-900">Leave History & Requests</h3>
                  <span className="text-[9px] text-gray-500 font-semibold">Track time-off applications</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[10px] whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-gray-200 bg-white text-gray-500 font-bold">
                        <th className="py-2.5 px-4">Leave Type</th>
                        <th className="py-2.5 px-3">Start Date</th>
                        <th className="py-2.5 px-3">End Date</th>
                        <th className="py-2.5 px-3">Total Days</th>
                        <th className="py-2.5 px-4 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150">
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-3 px-4 font-bold text-gray-900">Personal Leave</td>
                        <td className="py-3 px-3 font-semibold text-gray-700">12/08/2025</td>
                        <td className="py-3 px-3 font-semibold text-gray-700">13/08/2025</td>
                        <td className="py-3 px-3 font-medium text-gray-650">2 Days</td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-green-50 text-green-700 border-green-200">
                            Approved
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-3 px-4 font-bold text-gray-900">Annual Leave</td>
                        <td className="py-3 px-3 font-semibold text-gray-700">01/09/2025</td>
                        <td className="py-3 px-3 font-semibold text-gray-700">05/09/2025</td>
                        <td className="py-3 px-3 font-medium text-gray-650">5 Days</td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-yellow-50 text-yellow-700 border-yellow-200">
                            Pending Approval
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Superannuation' && (
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-5">
              <div className="border-b border-gray-150 pb-3">
                <h3 className="text-[12px] font-bold text-gray-900">Superannuation Configuration</h3>
                <p className="text-[9px] text-gray-500 font-semibold mt-0.5">Retirement fund contribution settings</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Super Fund Provider</span>
                  <span className="text-[12px] font-black text-gray-900 block mt-1">AustralianSuper</span>
                </div>
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Member Number</span>
                  <span className="text-[12px] font-black text-[#6B21A8] block mt-1" style={{ color: '#6B21A8' }}>US-9928371-B</span>
                </div>
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Statutory Guarantee Contribution (SGC)</span>
                  <span className="text-[12px] font-black text-gray-900 block mt-1">11.5%</span>
                </div>
                <div className="border border-gray-150 rounded-lg p-3.5 bg-slate-50/50">
                  <span className="text-[9px] font-extrabold text-gray-400 block uppercase tracking-wider">Salary Sacrifice Super</span>
                  <span className="text-[12px] font-black text-gray-900 block mt-1">$100.00 / Month</span>
                </div>
              </div>

              <div className="border border-green-100 bg-green-50/30 rounded-lg p-4 flex items-center justify-between text-[10px]">
                <div>
                  <h4 className="font-extrabold text-green-800 mb-0.5">YTD Super Contributions</h4>
                  <p className="text-gray-500 font-semibold">Total paid to your fund this financial year</p>
                </div>
                <span className="text-[16px] font-black text-green-700" style={{ color: '#15803D' }}>$3,450.00</span>
              </div>
            </div>
          )}


        </div>

        {/* Right Sidebar Column */}
        <div className="w-full lg:w-[27%] flex flex-col gap-6">
          


          {/* Earnings Breakdown Doughnut Chart */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50">
              <h3 className="text-[11.5px] font-bold text-gray-900">Earnings Breakdown (This Month)</h3>
            </div>
            
            <div className="p-4 flex flex-col items-center">
              {/* Custom SVG Doughnut Chart */}
              <div className="relative w-36 h-36 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
                  <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#E2E8F0" strokeWidth="4.5" />
                  
                  {/* Daily Rate segment (94.8% -> stroke-dasharray="94.8 5.2" stroke-dashoffset="0") */}
                  <circle 
                    cx="21" 
                    cy="21" 
                    r="15.915" 
                    fill="transparent" 
                    stroke="#2563EB" 
                    strokeWidth="4.5" 
                    strokeDasharray="94.8 5.2" 
                    strokeDashoffset="0" 
                  />
                  {/* Allowances segment (6.2% -> stroke-dasharray="6.2 93.8" stroke-dashoffset="-94.8") */}
                  <circle 
                    cx="21" 
                    cy="21" 
                    r="15.915" 
                    fill="transparent" 
                    stroke="#10B981" 
                    strokeWidth="4.5" 
                    strokeDasharray="6.2 93.8" 
                    strokeDashoffset="-94.8" 
                  />
                </svg>
                
                {/* Center text overlay */}
                <div className="absolute text-center">
                  <span className="text-[12px] font-black text-gray-900 block">$3,480</span>
                  <span className="text-[8px] font-bold text-gray-400 block uppercase">Total</span>
                </div>
              </div>

              {/* Legend Grid */}
              <div className="w-full space-y-2 text-[9.5px] font-bold">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-blue-600 inline-block"></span>
                    <span className="text-gray-500 font-semibold">Daily Rate</span>
                  </div>
                  <span className="text-gray-900 font-extrabold">$3,300 (94.8%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-green-500 inline-block"></span>
                    <span className="text-gray-500 font-semibold">Allowances</span>
                  </div>
                  <span className="text-gray-900 font-extrabold">$215 (6.2%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-red-500 inline-block"></span>
                    <span className="text-gray-500 font-semibold">Deductions</span>
                  </div>
                  <span className="text-red-650 font-extrabold">-$324.50</span>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Payments Card */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
              <h3 className="text-[11.5px] font-bold text-gray-900">Upcoming Payments</h3>
              <button 
                onClick={() => setActiveTab('Pay History')}
                className="text-[9px] font-extrabold text-[#6B21A8] hover:underline cursor-pointer"
              >
                View All ➔
              </button>
            </div>
            
            <div className="p-4 space-y-4 text-[10px]">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-[9px] font-black uppercase">
                    MT
                  </div>
                  <div>
                    <span className="font-extrabold text-gray-900 block leading-tight">Mike Thompson</span>
                    <span className="text-gray-400 text-[8.5px] font-semibold block mt-0.5">Payment Date: 01/08/2025</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-black text-gray-900 block leading-tight">$2,940.50</span>
                  <span className="text-[8.5px] text-gray-400 font-semibold block mt-0.5">Bank Transfer</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2.5 border-t border-gray-100">
                <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-purple-50 text-purple-700 border-purple-200">
                  Scheduled
                </span>
                <span className="text-gray-500 font-semibold">Next Pay Run: 01/08/2025</span>
              </div>
            </div>
          </div>

          {/* AI Payroll Assistant Card */}
          <div className="border border-purple-200 rounded-xl overflow-hidden bg-white shadow-sm">
            <div className="bg-[#FAF5FF] px-4 py-3 flex items-center gap-2 border-b border-purple-100">
              <span className="text-[#6B21A8]">
                <Sparkles size={14} className="fill-purple-100" />
              </span>
              <h3 className="text-[11.5px] font-bold text-[#4C1D95]">AI Payroll Assistant</h3>
              <span className="bg-purple-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded">AI</span>
            </div>
            
            <div className="p-4 flex flex-col gap-3.5 text-[9.5px]">
              <ul className="space-y-2 text-gray-600 font-semibold leading-relaxed">
                <li className="flex items-start gap-1.5">
                  <span className="text-green-600 font-extrabold mt-0.5">✓</span>
                  <span>All timesheets are approved.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-green-600 font-extrabold mt-0.5">✓</span>
                  <span>No anomalies detected in this pay run.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-green-600 font-extrabold mt-0.5">✓</span>
                  <span>Superannuation guarantee will be calculated automatically.</span>
                </li>
              </ul>
              
              <button 
                onClick={() => setShowAiModal(true)}
                className="w-full py-2 bg-white border border-[#6B21A8] hover:bg-purple-50 text-[#6B21A8] font-bold text-[10px] rounded-lg shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles size={12} /> View AI Insights
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Developer Notes - Driver Payroll */}
      <div className="bg-[#FAF5FF] border border-[#E9D5FF] rounded-xl p-5 text-indigo-950 shadow-xs mt-6">
        <h3 className="text-[11px] font-black mb-4 text-[#6B21A8] flex items-center gap-2">
          <ShieldCheck size={14} /> Developer Notes – Driver Payroll
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5 text-[9.5px] leading-relaxed">
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Purpose</h4>
            <p className="font-medium text-gray-750">This page manages driver earnings, allowances, deductions and payments.</p>
          </div>
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Key Features</h4>
            <ul className="list-disc pl-3 font-medium text-gray-700 space-y-1">
              <li>Multiple pay types: Daily, Hourly, Per Load, Per Km, Percentage.</li>
              <li>Support allowances (fuel, tolls, wash, meals, etc.).</li>
              <li>Support deductions (advances, fines, repairs, etc.).</li>
              <li>Auto calculate net pay and superannuation.</li>
              <li>Generate payslips (PDF) and export payroll reports.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Business Rules</h4>
            <ul className="list-disc pl-3 font-medium text-gray-700 space-y-1">
              <li>Pay is calculated based on approved assignments and timesheets.</li>
              <li>Allowances and deductions require admin approval.</li>
              <li>Pay period is configurable (weekly, fortnightly, monthly).</li>
              <li>Superannuation is calculated as per Australian legislation.</li>
              <li>Payroll cannot be edited after payment is processed.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Permissions</h4>
            <ul className="list-disc pl-3 font-medium text-gray-700 space-y-1">
              <li>View: Dispatch, Admin, Accounts</li>
              <li>Create/Edit: Admin, Accounts</li>
              <li>Approve Pay Run: Admin, Accounts</li>
              <li>Generate Payslip: Dispatch, Admin, Accounts</li>
              <li>Export Payroll: Admin, Accounts</li>
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Interactions</h4>
            <ul className="list-disc pl-3 font-medium text-gray-700 space-y-1">
              <li>Message Driver: Opens Right Side Panel</li>
              <li>Generate Payslip: Downloads PDF</li>
              <li>More Actions: Edit, Approve, Export, View History</li>
              <li>Status Badges: Draft, Pending, Approved, Paid</li>
            </ul>
          </div>
        </div>
      </div>

      {!isTabMode && (
        <div className="mt-6 flex justify-between text-[9px] text-gray-500 font-bold pb-8">
          <span>All times shown in your local time (AEST)</span>
          <span className="flex items-center gap-1">Data auto-refreshes every 5 minutes <RefreshCw size={10} className="animate-spin-slow" /></span>
        </div>
      )}

      {/* --- MODAL DIALOGS --- */}

      {/* 1. Payslip Generation Modal */}
      {showPayslipModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-lg overflow-hidden animate-zoom-in">
            <div className="px-5 py-4 bg-gray-50 border-b border-gray-150 flex justify-between items-center">
              <h3 className="text-[13px] font-bold text-gray-900 flex items-center gap-2">
                <FileSignature size={16} className="text-indigo-600" />
                Generate Payslip & Payout Invoice
              </h3>
              <button 
                onClick={() => setShowPayslipModal(false)}
                className="text-gray-400 hover:text-gray-700 font-bold"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="border border-gray-200 rounded-lg p-4 bg-slate-50 text-[10.5px]">
                <div className="flex justify-between font-bold text-gray-900 mb-3 pb-2 border-b border-gray-200">
                  <span>PAYSLIP RUN DETAILS</span>
                  <span className="text-indigo-650">PR-3001</span>
                </div>
                <div className="space-y-1.5 text-gray-650 font-bold">
                  <div className="flex justify-between"><span>Driver Name</span><span className="text-gray-900">Mike Thompson</span></div>
                  <div className="flex justify-between"><span>Employee ID</span><span className="text-gray-900">DRV001</span></div>
                  <div className="flex justify-between"><span>Total Gross Pay</span><span className="text-gray-900">$3,480.00</span></div>
                  <div className="flex justify-between"><span>Total Deductions</span><span className="text-red-650">-$324.50</span></div>
                  <div className="flex justify-between font-black text-[11px] text-gray-950 pt-1.5 border-t border-gray-250 mt-2">
                    <span>Net Pay Amount</span>
                    <span className="text-green-700">$2,940.50</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[10px] font-bold">
                <button 
                  onClick={() => { alert('Preparing print job...'); }}
                  className="py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer size={16} /> Print Payslip
                </button>
                <button 
                  onClick={() => { alert('Downloading PDF file...'); }}
                  className="py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download size={16} /> Download PDF
                </button>
                <button 
                  onClick={() => { alert('Payslip emailed to mike.thompson@herologistics.com.au.'); setShowPayslipModal(false); }}
                  className="py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Mail size={16} /> Email Payslip
                </button>
              </div>

              <div className="pt-3 border-t border-gray-150 flex justify-end text-[10px] font-bold">
                <button 
                  onClick={() => setShowPayslipModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Message Driver Modal (Chat Modal) */}
      {showMessageModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-md overflow-hidden animate-zoom-in">
            <div className="px-4 py-3 bg-[#4F46E5] text-white flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&fit=crop&q=60" className="w-8 h-8 rounded-full object-cover" alt="Mike avatar" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border border-white rounded-full"></span>
                </div>
                <div>
                  <span className="font-extrabold text-[12px] block">Mike Thompson</span>
                  <span className="text-[8.5px] text-indigo-100 font-semibold block uppercase">Driver · On Duty</span>
                </div>
              </div>
              <button 
                onClick={() => setShowMessageModal(false)}
                className="text-white/80 hover:text-white font-bold"
              >
                <X size={16} />
              </button>
            </div>

            <div className="h-64 overflow-y-auto p-4 bg-slate-50 space-y-3 text-[10px]">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.sender === 'Sarah Mitchell' ? 'items-end' : 'items-start'}`}>
                  <div className={`p-2.5 rounded-lg max-w-[80%] font-semibold leading-relaxed shadow-xs ${
                    msg.sender === 'Sarah Mitchell' 
                      ? 'bg-indigo-600 text-white rounded-br-none' 
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[7.5px] text-gray-400 mt-1 px-1 font-bold">{msg.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-200 flex gap-2 bg-white">
              <input 
                type="text" 
                placeholder="Type your message to Mike..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-grow px-3 py-1.5 border border-gray-300 rounded-lg text-[10px] focus:outline-none focus:border-indigo-500 font-semibold text-gray-800"
              />
              <button 
                type="submit" 
                className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm cursor-pointer flex items-center justify-center"
              >
                <Send size={12} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3. AI Insights Modal */}
      {showAiModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-lg overflow-hidden animate-zoom-in">
            <div className="px-5 py-4 bg-gradient-to-r from-purple-900 to-indigo-900 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-yellow-300 fill-yellow-300" />
                <h3 className="text-[13px] font-bold">AI Payroll Assistant Insights</h3>
              </div>
              <button 
                onClick={() => setShowAiModal(false)}
                className="text-white/80 hover:text-white font-bold"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 space-y-4 text-[10px] font-medium leading-relaxed text-gray-700">
              <div className="space-y-3">
                <div className="bg-purple-50/50 border border-purple-200 rounded-lg p-3">
                  <h4 className="font-extrabold text-[#6B21A8] mb-1">✓ No Payroll Anomalies</h4>
                  <p className="text-gray-600">The assistant scanned all timesheets, load IDs, rates, and fuel receipts. Everything aligns perfectly with the organizational base pay parameters.</p>
                </div>

                <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-3">
                  <h4 className="font-extrabold text-blue-750 mb-1">💡 Overtime Suggestions</h4>
                  <p className="text-gray-650">Mike worked 12 additional hours outside the standard fatigue management block during the Brisbane-Adelaide route. Consider adjusting the overnight travel allowance accordingly.</p>
                </div>

                <div className="bg-green-50/50 border border-green-200 rounded-lg p-3">
                  <h4 className="font-extrabold text-green-750 mb-1">🎁 Allowance Recommendation</h4>
                  <p className="text-gray-650">AI detected 3 unsubmitted toll gates on Route: Sydney ➔ Brisbane. Recommended toll wash allowance adjustment: +$35.00.</p>
                </div>

                <div className="bg-red-50/50 border border-red-200 rounded-lg p-3">
                  <h4 className="font-extrabold text-red-750 mb-1">✂ Deduction Summary</h4>
                  <p className="text-gray-650">One advance payroll load deduction of -$300.00 is active. This will automatically deduct from the net payout sum on August 1st.</p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-150 flex justify-end text-[10px] font-bold">
                <button 
                  onClick={() => setShowAiModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DriverPayroll;
