import React, { useState } from 'react';
import {
  ChevronLeft, ChevronRight, ChevronDown, CheckCircle2, AlertTriangle, Clock, Calendar as CalendarIcon,
  HelpCircle, Bell, MessageSquare, MoreHorizontal, Mail, Phone, MapPin, Sparkles, Plus, PlusCircle,
  Trash2, Edit, Check, X, Shield, Truck, Eye, RefreshCw, Send, ShieldCheck, ClipboardList, Activity
} from 'lucide-react';

const DriverAssignmentsAvailability = ({ onBack, onBackToOverview, onViewPayroll, onTabChange, isTabMode, driver }) => {
  // Tabs State
  const [activeTab, setActiveTab] = useState('Current Assignments');

  // Actions Dropdown State
  const [showActionsDropdown, setShowActionsDropdown] = useState(false);

  // Modals State
  const [showAddAssignmentModal, setShowAddAssignmentModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  // Message / Chat State
  const [messages, setMessages] = useState([
    { sender: 'Sarah Mitchell', text: 'Hi Mike, are you on track for the Brisbane delivery tomorrow?', time: 'Today, 10:15 AM' },
    { sender: 'Mike Thompson', text: 'Yes Sarah, just completed the stop 1 check. On schedule.', time: 'Today, 10:20 AM' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  // Default driver values fallback
  const defaultDriver = {
    name: 'Mike Thompson',
    id: 'DRV001',
    status: 'On Duty',
    licenceType: 'HR (Heavy Rigid)',
    licenceNo: 'LPI1234567',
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
        licenceNo: driver.licenceNo || 'LPI1234567',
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

  // Current Assignments State
  const [currentAssignments, setCurrentAssignments] = useState([
    {
      id: 'LD-12546',
      loadType: 'Car Carrier',
      route: 'Sydney NSW ➔ Brisbane QLD',
      stops: '2 Stops',
      vehicle: 'Volvo FH 540 | TRK-101',
      startDate: '15/07/2025 08:00 AM',
      endDate: '18/07/2025 09:00 AM',
      status: 'In Progress'
    },
    {
      id: 'LD-12557',
      loadType: 'General Freight',
      route: 'Melbourne VIC ➔ Sydney NSW',
      stops: '3 Stops',
      vehicle: 'Volvo FH 540 | TRK-101',
      startDate: '19/07/2025 07:00 AM',
      endDate: '20/07/2025 06:00 PM',
      status: 'Assigned'
    }
  ]);

  // Upcoming Assignments State
  const [upcomingAssignments, setUpcomingAssignments] = useState([
    {
      id: 'LD-12568',
      loadType: 'Car Carrier',
      route: 'Brisbane QLD ➔ Adelaide SA',
      stops: '2 Stops',
      vehicle: 'Volvo FH 540 | TRK-101',
      startDate: '21/07/2025 08:00 AM',
      endDate: '22/07/2025 05:00 PM',
      status: 'Scheduled'
    },
    {
      id: 'LD-12572',
      loadType: 'Car Carrier',
      route: 'Adelaide SA ➔ Melbourne VIC',
      stops: '2 Stops',
      vehicle: 'Volvo FH 540 | TRK-101',
      startDate: '24/07/2025 09:00 AM',
      endDate: '25/07/2025 06:00 PM',
      status: 'Scheduled'
    }
  ]);

  // Calendar Day Click Detail State
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(null);

  // Add Assignment Form State
  const [newAssignmentForm, setNewAssignmentForm] = useState({
    loadId: 'LD-' + Math.floor(10000 + Math.random() * 90000),
    loadType: 'Car Carrier',
    route: 'Sydney NSW ➔ Melbourne VIC',
    vehicle: 'Volvo FH 540 | TRK-101',
    stops: '2 Stops',
    startDate: '2025-07-26',
    startTime: '08:00',
    endDate: '2025-07-27',
    endTime: '17:00'
  });

  // Edit Assignment / Reschedule state
  const [editingAssignment, setEditingAssignment] = useState(null);

  // Status Handlers
  const handleStatusChange = (newStatus) => {
    let compliance = '100% Compliant';
    if (newStatus === 'On Leave') {
      compliance = 'Leave Status';
    } else if (newStatus === 'Busy') {
      compliance = 'Busy (Assigned)';
    }

    setDriverInfo(prev => ({
      ...prev,
      status: newStatus,
      compliance,
      lastUpdated: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    }));
  };

  // Add Assignment Handler
  const handleAddAssignment = (e) => {
    e.preventDefault();

    const formattedStartDate = `${newAssignmentForm.startDate.split('-').reverse().join('/')} ${convertTo12Hour(newAssignmentForm.startTime)}`;
    const formattedEndDate = `${newAssignmentForm.endDate.split('-').reverse().join('/')} ${convertTo12Hour(newAssignmentForm.endTime)}`;

    const assignment = {
      id: newAssignmentForm.loadId,
      loadType: newAssignmentForm.loadType,
      route: newAssignmentForm.route,
      stops: newAssignmentForm.stops,
      vehicle: newAssignmentForm.vehicle,
      startDate: formattedStartDate,
      endDate: formattedEndDate,
      status: 'Scheduled'
    };

    // Determine if current or upcoming based on start date
    const isUpcoming = new Date(newAssignmentForm.startDate) >= new Date('2025-07-21');
    if (isUpcoming) {
      setUpcomingAssignments(prev => [assignment, ...prev]);
    } else {
      setCurrentAssignments(prev => [assignment, ...prev]);
    }

    // Reset Form & Close Modal
    setNewAssignmentForm({
      loadId: 'LD-' + Math.floor(10000 + Math.random() * 90000),
      loadType: 'Car Carrier',
      route: 'Sydney NSW ➔ Melbourne VIC',
      vehicle: 'Volvo FH 540 | TRK-101',
      stops: '2 Stops',
      startDate: '2025-07-26',
      startTime: '08:00',
      endDate: '2025-07-27',
      endTime: '17:00'
    });
    setShowAddAssignmentModal(false);
  };

  const convertTo12Hour = (timeString) => {
    if (!timeString) return '12:00 PM';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour.toString().padStart(2, '0')}:${minutes} ${suffix}`;
  };

  // Send Message Handler
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setMessages(prev => [...prev, {
      sender: 'Sarah Mitchell',
      text: newMessage,
      time: 'Just Now'
    }]);
    setNewMessage('');

    // Mock automatic reply from driver
    setTimeout(() => {
      setMessages(prev => [...prev, {
        sender: 'Mike Thompson',
        text: 'Received. Thanks for updating!',
        time: 'Just Now'
      }]);
    }, 1500);
  };

  // Action helpers
  const handleCompleteAssignment = (id) => {
    setCurrentAssignments(prev => prev.filter(item => item.id !== id));
    alert(`Assignment ${id} marked as completed!`);
  };

  const handleCancelAssignment = (id, type) => {
    if (type === 'current') {
      setCurrentAssignments(prev => prev.filter(item => item.id !== id));
    } else {
      setUpcomingAssignments(prev => prev.filter(item => item.id !== id));
    }
    alert(`Assignment ${id} has been cancelled!`);
  };

  const handleDeleteAssignment = (id) => {
    setUpcomingAssignments(prev => prev.filter(item => item.id !== id));
    alert(`Assignment ${id} deleted!`);
  };

  // Get dynamic background for status badge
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

  // Calendar days mock coloring data (July 2025 layout)
  const calendarDays = [
    { date: 30, month: 'June', type: 'available' },
    { date: 1, month: 'July', type: 'available' },
    { date: 2, month: 'July', type: 'available' },
    { date: 3, month: 'July', type: 'available' },
    { date: 4, month: 'July', type: 'available' },
    { date: 5, month: 'July', type: 'unavailable', details: 'Medical Appointment' },
    { date: 6, month: 'July', type: 'available' },
    { date: 7, month: 'July', type: 'available' },
    { date: 8, month: 'July', type: 'available' },
    { date: 9, month: 'July', type: 'available' },
    { date: 10, month: 'July', type: 'available' },
    { date: 11, month: 'July', type: 'available' },
    { date: 12, month: 'July', type: 'available' },
    { date: 13, month: 'July', type: 'available' },
    { date: 14, month: 'July', type: 'available' },
    { date: 15, month: 'July', type: 'assigned', loadId: 'LD-12546' },
    { date: 16, month: 'July', type: 'assigned', loadId: 'LD-12546' },
    { date: 17, month: 'July', type: 'assigned', loadId: 'LD-12546' },
    { date: 18, month: 'July', type: 'assigned', loadId: 'LD-12546' },
    { date: 19, month: 'July', type: 'assigned', loadId: 'LD-12557' },
    { date: 20, month: 'July', type: 'assigned', loadId: 'LD-12557' },
    { date: 21, month: 'July', type: 'assigned', loadId: 'LD-12568' },
    { date: 22, month: 'July', type: 'assigned', loadId: 'LD-12568' },
    { date: 23, month: 'July', type: 'available' },
    { date: 24, month: 'July', type: 'assigned', loadId: 'LD-12572' },
    { date: 25, month: 'July', type: 'assigned', loadId: 'LD-12572' },
    { date: 26, month: 'July', type: 'available' },
    { date: 27, month: 'July', type: 'available' },
    { date: 28, month: 'July', type: 'leave', details: 'Annual Leave' },
    { date: 29, month: 'July', type: 'leave', details: 'Annual Leave' },
    { date: 30, month: 'July', type: 'leave', details: 'Annual Leave' },
    { date: 31, month: 'July', type: 'leave', details: 'Annual Leave' },
    { date: 1, month: 'August', type: 'leave', details: 'Annual Leave' },
    { date: 2, month: 'August', type: 'available' },
    { date: 3, month: 'August', type: 'available' }
  ];

  // Dynamic states updated by driverStatus
  const isAvailableNow = ['On Duty', 'Available'].includes(driverInfo.status);
  const nextAvailableText = isAvailableNow ? '26/07/2025 08:00 AM' : '—';
  const availableForText = isAvailableNow ? '5 days' : '0 days';

  const handleCalendarDayClick = (day) => {
    let description = 'Driver is available for assignments.';
    if (day.type === 'assigned') {
      const load = [...currentAssignments, ...upcomingAssignments].find(item => item.id === day.loadId) || { loadType: 'Freight Delivery', route: 'Local Route' };
      description = `Assigned to ${load.loadId} (${load.loadType}) on Route: ${load.route}`;
    } else if (day.type === 'leave') {
      description = `Approved Leave: ${day.details}`;
    } else if (day.type === 'unavailable') {
      description = `Unavailable: ${day.details}`;
    }
    setSelectedCalendarDate({
      day: day.date,
      month: day.month,
      type: day.type,
      description
    });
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
          <span className="text-gray-900 font-bold">Assignments & Availability</span>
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
            <h1 className="text-[22px] font-bold text-gray-900">4.4 Driver Assignments & Availability</h1>
            <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
              <ShieldCheck size={14} className="text-blue-600 fill-blue-50" />
            </div>
          </div>
          <p className="text-gray-500 text-[10px] mt-0.5">View current assignments and manage driver availability.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <button 
            onClick={() => setShowMessageModal(true)}
            className="px-3 py-1.5 bg-white border border-indigo-200 rounded-lg text-[10px] font-bold text-[#4F46E5] hover:bg-purple-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <MessageSquare size={12} /> Message Driver
          </button>
          
          <button 
            onClick={() => setShowAddAssignmentModal(true)}
            className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-bold text-gray-800 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <PlusCircle size={12} /> Add Assignment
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
                <button className="w-full text-left px-3 py-2 hover:bg-gray-50 border-b border-gray-100" onClick={() => { alert('Edit Driver Profile screen will open.'); setShowActionsDropdown(false); }}>Edit Driver</button>
                <button className="w-full text-left px-3 py-2 hover:bg-gray-50 border-b border-gray-100 text-red-600 font-extrabold" onClick={() => { alert('Remove Driver trigger.'); setShowActionsDropdown(false); }}>Remove Driver</button>
                <button className="w-full text-left px-3 py-2 hover:bg-gray-50 border-b border-gray-100" onClick={() => { onViewPayroll(); setShowActionsDropdown(false); }}>View Payroll</button>
                <button className="w-full text-left px-3 py-2 hover:bg-gray-50" onClick={() => { alert('Exporting Assignments as CSV...'); setShowActionsDropdown(false); }}>Export Assignments</button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 ml-2">
            <button className="p-1.5 bg-white border border-gray-200 rounded text-gray-400 hover:bg-gray-50 shadow-sm cursor-pointer" onClick={onBack} title="Back to list"><ChevronLeft size={14} /></button>
            <button className="p-1.5 bg-white border border-gray-200 rounded text-gray-400 hover:bg-gray-50 shadow-sm cursor-pointer" onClick={() => alert('Navigate next driver')} title="Next driver"><ChevronRight size={14} /></button>
          </div>
        </div>
      {/* Top Flex Row containing Profile Card and Driver Summary Card */}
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

        {/* Driver Summary Card */}
        <div className="w-full lg:w-[32%] bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50">
            <h3 className="text-[11.5px] font-bold text-gray-900">Driver Summary</h3>
          </div>
          <div className="p-4 flex-grow flex flex-col justify-between text-[10px]">
            <div className="space-y-3.5">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold flex items-center gap-2"><Truck size={14} className="text-gray-400" /> Total Loads Completed</span>
                <span className="font-black text-gray-900">124</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold flex items-center gap-2"><Clock size={14} className="text-gray-400" /> On Time Delivery</span>
                <span className="font-black text-gray-900">97%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold flex items-center gap-2"><MapPin size={14} className="text-gray-400" /> Total Distance (YTD)</span>
                <span className="font-black text-gray-900">78,420 km</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold flex items-center gap-2"><AlertTriangle size={14} className="text-gray-400" /> Incidents</span>
                <span className="font-black text-gray-900">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold flex items-center gap-2"><X size={14} className="text-gray-400" /> Accidents</span>
                <span className="font-black text-gray-900">0</span>
              </div>
            </div>
            
            <div className="pt-2 border-t border-gray-100 mt-3">
              <button 
                className="text-[10px] font-extrabold text-[#6B21A8] hover:underline flex items-center gap-1 cursor-pointer" 
                onClick={() => {
                  if (onTabChange) {
                    onTabChange('performance');
                  } else {
                    alert('Opening driver performance details...');
                  }
                }}
              >
                View Performance ➔
              </button>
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
          'Current Assignments'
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

      {/* Main Responsive Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Side Section */}
        <div className="w-full lg:w-[73%] flex flex-col gap-6">
          
          {/* Tabs Conditional Rendering */}
          {activeTab === 'Current Assignments' && (
            <>
              {/* Current Assignments Section */}
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
                  <h3 className="text-[12px] font-bold text-gray-900">Current Assignments ({currentAssignments.length})</h3>
                  <span className="text-[9px] text-gray-500 font-semibold">Active tasks on the road</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[10px] whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-gray-200 bg-white text-gray-500 font-bold">
                        <th className="py-2.5 px-4">Load ID</th>
                        <th className="py-2.5 px-3">Load Type</th>
                        <th className="py-2.5 px-3">Route / Stops</th>
                        <th className="py-2.5 px-3">Vehicle</th>
                        <th className="py-2.5 px-3">Start Date & Time</th>
                        <th className="py-2.5 px-3">Est. End Date & Time</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150">
                      {currentAssignments.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="py-8 text-center text-gray-400 font-semibold">No current assignments scheduled.</td>
                        </tr>
                      ) : (
                        currentAssignments.map((row) => (
                          <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-3 px-4 font-extrabold text-[#4F46E5] hover:underline cursor-pointer" onClick={() => alert(`View details of Load ${row.id}`)}>{row.id}</td>
                            <td className="py-3 px-3 font-semibold text-gray-800">{row.loadType}</td>
                            <td className="py-3 px-3">
                              <div className="font-bold text-gray-900">{row.route}</div>
                              <div className="text-[9px] text-gray-500">{row.stops}</div>
                            </td>
                            <td className="py-3 px-3 font-semibold text-gray-700">{row.vehicle}</td>
                            <td className="py-3 px-3 font-medium text-gray-600">{row.startDate}</td>
                            <td className="py-3 px-3 font-medium text-gray-600">{row.endDate}</td>
                            <td className="py-3 px-3">
                              <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                                row.status === 'In Progress' 
                                  ? 'bg-green-50 text-green-700 border-green-200' 
                                  : 'bg-blue-50 text-blue-700 border-blue-200'
                              }`}>
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                <button className="p-1 text-gray-500 hover:text-gray-800 rounded hover:bg-gray-100" title="View details" onClick={() => alert(`Viewing load ${row.id}`)}><Eye size={12} /></button>
                                <button className="p-1 text-indigo-500 hover:text-indigo-800 rounded hover:bg-indigo-50" title="Edit Assignment" onClick={() => { setEditingAssignment({ ...row, type: 'current' }); setShowAddAssignmentModal(true); }}><Edit size={12} /></button>
                                <button className="p-1 text-green-600 hover:text-green-800 rounded hover:bg-green-50" title="Mark as Completed" onClick={() => handleCompleteAssignment(row.id)}><Check size={12} /></button>
                                <button className="p-1 text-red-500 hover:text-red-800 rounded hover:bg-red-50" title="Cancel Load" onClick={() => handleCancelAssignment(row.id, 'current')}><X size={12} /></button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                
                <div className="border-t border-gray-150 px-4 py-2 flex items-center justify-between text-[10px] text-gray-500 bg-white font-semibold">
                  <div>Showing 1 to {currentAssignments.length} of {currentAssignments.length} assignments</div>
                </div>
              </div>

              {/* Upcoming Assignments Section */}
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
                  <h3 className="text-[12px] font-bold text-gray-900">Upcoming Assignments ({upcomingAssignments.length})</h3>
                  <span className="text-[9px] text-gray-500 font-semibold">Planned trips & dispatch queue</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[10px] whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-gray-200 bg-white text-gray-500 font-bold">
                        <th className="py-2.5 px-4">Load ID</th>
                        <th className="py-2.5 px-3">Load Type</th>
                        <th className="py-2.5 px-3">Route / Stops</th>
                        <th className="py-2.5 px-3">Vehicle</th>
                        <th className="py-2.5 px-3">Start Date & Time</th>
                        <th className="py-2.5 px-3">Est. End Date & Time</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150">
                      {upcomingAssignments.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="py-8 text-center text-gray-400 font-semibold">No upcoming assignments. Click 'Add Assignment' to schedule one.</td>
                        </tr>
                      ) : (
                        upcomingAssignments.map((row) => (
                          <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-3 px-4 font-extrabold text-[#4F46E5] hover:underline cursor-pointer" onClick={() => alert(`View details of Load ${row.id}`)}>{row.id}</td>
                            <td className="py-3 px-3 font-semibold text-gray-800">{row.loadType}</td>
                            <td className="py-3 px-3">
                              <div className="font-bold text-gray-900">{row.route}</div>
                              <div className="text-[9px] text-gray-500">{row.stops}</div>
                            </td>
                            <td className="py-3 px-3 font-semibold text-gray-700">{row.vehicle}</td>
                            <td className="py-3 px-3 font-medium text-gray-600">{row.startDate}</td>
                            <td className="py-3 px-3 font-medium text-gray-600">{row.endDate}</td>
                            <td className="py-3 px-3">
                              <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold border bg-purple-50 text-purple-700 border-purple-200">
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                <button className="p-1 text-gray-500 hover:text-gray-800 rounded hover:bg-gray-100" title="View details" onClick={() => alert(`Viewing upcoming load ${row.id}`)}><Eye size={12} /></button>
                                <button className="p-1 text-indigo-500 hover:text-indigo-800 rounded hover:bg-indigo-50" title="Reschedule" onClick={() => { setEditingAssignment({ ...row, type: 'upcoming' }); setShowAddAssignmentModal(true); }}><Edit size={12} /></button>
                                <button className="p-1 text-red-500 hover:text-red-700 rounded hover:bg-red-50" title="Cancel/Delete" onClick={() => handleDeleteAssignment(row.id)}><Trash2 size={12} /></button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                
                <div className="border-t border-gray-150 px-4 py-2 flex items-center justify-between text-[10px] text-gray-500 bg-white font-semibold">
                  <div>Showing 1 to {upcomingAssignments.length} of {upcomingAssignments.length} upcoming assignments</div>
                </div>
              </div>

              {/* Availability Snapshot Cards */}
              <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <h3 className="text-[12px] font-bold text-gray-900 mb-4">Availability Snapshot</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
                  <div className="bg-slate-50 rounded-lg p-3 border border-gray-150 flex items-start gap-3 shadow-xs">
                    <div className="w-8 h-8 rounded-full bg-green-50 border border-green-200 text-green-600 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Available Now</span>
                      <span className="text-[13px] font-black text-gray-900 block mt-0.5">{isAvailableNow ? 'Yes' : 'No'}</span>
                      <span className="text-[9px] text-gray-500 font-semibold block mt-0.5">{isAvailableNow ? 'Ready for assignment' : 'Unavailable'}</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-3 border border-gray-150 flex items-start gap-3 shadow-xs">
                    <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
                      <CalendarIcon size={16} />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Next Available From</span>
                      <span className="text-[11px] font-black text-gray-900 block mt-0.5 leading-tight">{nextAvailableText}</span>
                      <span className="text-[9px] text-gray-500 font-semibold block mt-0.5">{isAvailableNow ? 'In 2 days' : 'On Leave/Duty'}</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-3 border border-gray-150 flex items-start gap-3 shadow-xs">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                      <Clock size={16} />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Available For (Days)</span>
                      <span className="text-[13px] font-black text-gray-900 block mt-0.5">{availableForText}</span>
                      <span className="text-[9px] text-gray-500 font-semibold block mt-0.5">{isAvailableNow ? '26/07/2025 - 30/07/2025' : '—'}</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-3 border border-gray-150 flex items-start gap-3 shadow-xs">
                    <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center shrink-0">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Preferred Regions</span>
                      <span className="text-[11.5px] font-black text-gray-900 block mt-0.5 leading-tight">NSW, QLD, VIC</span>
                      <span className="text-[9px] text-gray-500 font-semibold block mt-0.5">Primary Preference</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-3 border border-gray-150 flex items-start gap-3 shadow-xs">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                      <Truck size={16} />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider">Max Distance</span>
                      <span className="text-[13px] font-black text-gray-900 block mt-0.5 leading-tight">1,200 km</span>
                      <span className="text-[9px] text-gray-500 font-semibold block mt-0.5">Per trip preference</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'Availability Calendar' && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col gap-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-150">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">July 2025 – Dispatch & Availability Calendar</h3>
                  <p className="text-[10px] text-gray-500">Interactive scheduler view detailing allocated runs and rest shifts.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('Current Assignments')}
                  className="px-3 py-1.5 bg-[#6B21A8] hover:bg-[#581c87] text-white rounded-lg text-[9.5px] font-bold shadow-sm cursor-pointer transition-colors"
                  style={{ color: '#ffffff' }}
                >
                  Return to Assignments Overview
                </button>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-50 border border-gray-150 rounded-xl p-3 flex flex-col justify-between shadow-xs">
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Total Days</span>
                  <span className="text-base font-extrabold text-slate-800 mt-1">31 Days</span>
                </div>
                <div className="bg-green-50 border border-green-150 rounded-xl p-3 flex flex-col justify-between shadow-xs">
                  <span className="text-[9px] font-bold text-green-600 uppercase">Available Days</span>
                  <span className="text-base font-extrabold text-green-700 mt-1">22 Days</span>
                </div>
                <div className="bg-purple-50 border border-purple-150 rounded-xl p-3 flex flex-col justify-between shadow-xs">
                  <span className="text-[9px] font-bold text-purple-600 uppercase">Assigned Days</span>
                  <span className="text-base font-extrabold text-purple-700 mt-1">6 Days</span>
                </div>
                <div className="bg-red-50 border border-red-150 rounded-xl p-3 flex flex-col justify-between shadow-xs">
                  <span className="text-[9px] font-bold text-red-600 uppercase">Off-duty / Leave</span>
                  <span className="text-base font-extrabold text-red-700 mt-1">3 Days</span>
                </div>
              </div>

              {/* Full Calendar Grid */}
              <div>
                <span className="text-[11px] font-extrabold text-slate-700 block mb-3 uppercase tracking-wider text-center">July 2025 Calendar</span>
                <div className="grid grid-cols-7 gap-2">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                    <span key={d} className="text-gray-500 text-[8.5px] uppercase font-black text-center py-1">{d}</span>
                  ))}
                  {calendarDays.map((day, idx) => {
                    let cellBg = 'bg-green-50 border-green-100 text-green-700 hover:bg-green-100';
                    let label = 'Available';
                    if (day.type === 'assigned') {
                      cellBg = 'bg-purple-50 border-purple-100 text-purple-700 hover:bg-purple-100';
                      label = 'Assigned';
                    } else if (day.type === 'unavailable') {
                      cellBg = 'bg-red-50 border-red-100 text-red-700 hover:bg-red-100';
                      label = 'Unavailable';
                    } else if (day.type === 'leave') {
                      cellBg = 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-250';
                      label = 'On Leave';
                    }
                    if (day.month !== 'July') {
                      cellBg = 'bg-gray-50 border-transparent text-gray-300 opacity-40 cursor-not-allowed';
                    }

                    return (
                      <div 
                        key={idx}
                        className={`min-h-[60px] p-2 border rounded-lg flex flex-col justify-between transition-all ${cellBg}`}
                        style={{ cursor: day.month === 'July' ? 'pointer' : 'default' }}
                        onClick={() => day.month === 'July' && handleCalendarDayClick(day)}
                      >
                        <span className="text-[10px] font-black">{day.date}</span>
                        {day.month === 'July' && (
                          <span className="text-[7.5px] font-bold text-right uppercase tracking-tighter opacity-80">{label}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Day Click Detail View inside Full Calendar */}
              {selectedCalendarDate && (
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-[10px] relative animate-fade-in shadow-xs">
                  <button onClick={() => setSelectedCalendarDate(null)} className="absolute top-2.5 right-3.5 text-gray-500 hover:text-gray-700 font-extrabold"><X size={14} /></button>
                  <span className="font-black text-purple-900 block text-xs">Selected Date: {selectedCalendarDate.day} {selectedCalendarDate.month} 2025</span>
                  <p className="text-purple-800 font-semibold mt-1 text-[10.5px] leading-relaxed">{selectedCalendarDate.description}</p>
                </div>
              )}

              {/* Chronological List of Events */}
              <div>
                <h4 className="text-xs font-black text-gray-900 mb-3 border-b border-gray-100 pb-2">Chronological Schedule & Leaves Log</h4>
                <div className="space-y-3">
                  {[
                    { id: 'LD-12546', route: 'Sydney NSW → Brisbane QLD', type: 'Assigned Run', date: 'Jul 15, 2025 - Jul 18, 2025', status: 'In Progress', color: 'purple' },
                    { id: 'LD-12557', route: 'Melbourne VIC → Sydney NSW', type: 'Assigned Run', date: 'Jul 18, 2025 - Jul 20, 2025', status: 'Scheduled', color: 'purple' },
                    { id: 'LD-12588', route: 'Brisbane QLD → Adelaide SA', type: 'Assigned Run', date: 'Jul 21, 2025 - Jul 22, 2025', status: 'Scheduled', color: 'purple' },
                    { id: 'LD-12572', route: 'Adelaide SA → Melbourne VIC', type: 'Assigned Run', date: 'Jul 24, 2025 - Jul 25, 2025', status: 'Scheduled', color: 'purple' },
                    { id: 'LEAVE', route: 'Annual Approved Leave', type: 'Approved Leave', date: 'Jul 28, 2025 - Aug 01, 2025', status: 'Approved', color: 'orange' }
                  ].map((evt, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 border border-gray-150 rounded-xl text-[10px] font-semibold">
                      <div>
                        <span className="font-extrabold text-slate-800">{evt.id} — {evt.type}</span>
                        <div className="text-[9.5px] text-gray-500 font-medium mt-0.5">{evt.route} ({evt.date})</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded font-bold text-[9px] uppercase border ${
                        evt.color === 'purple' 
                          ? 'bg-purple-50 text-purple-700 border-purple-200' 
                          : 'bg-orange-50 text-orange-700 border-orange-200'
                      }`}>{evt.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Leave & Unavailability' && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col gap-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-150">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Leave Balance & Unavailability Log</h3>
                  <p className="text-[10px] text-gray-500">Historical logs, leave balances, and scheduled offline availability.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('Current Assignments')}
                  className="px-3 py-1.5 bg-[#6B21A8] hover:bg-[#581c87] text-white rounded-lg text-[9.5px] font-bold shadow-sm cursor-pointer transition-colors"
                  style={{ color: '#ffffff' }}
                >
                  Return to Assignments Overview
                </button>
              </div>

              {/* Leave Balances Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#FAF5FF] border border-purple-150 rounded-xl p-4 text-center shadow-xs">
                  <span className="text-[9.5px] font-bold text-[#6B21A8] uppercase tracking-wider block">Annual Leave</span>
                  <span className="text-xl font-black text-[#4C1D95] block mt-1">15.5 Days</span>
                  <span className="text-[8px] text-gray-500 block mt-1 font-semibold">Accrued YTD</span>
                </div>
                <div className="bg-[#FAF5FF] border border-purple-150 rounded-xl p-4 text-center shadow-xs">
                  <span className="text-[9.5px] font-bold text-[#6B21A8] uppercase tracking-wider block">Sick Leave</span>
                  <span className="text-xl font-black text-[#4C1D95] block mt-1">8.0 Days</span>
                  <span className="text-[8px] text-gray-500 block mt-1 font-semibold">Available Balance</span>
                </div>
                <div className="bg-[#FAF5FF] border border-purple-150 rounded-xl p-4 text-center shadow-xs">
                  <span className="text-[9.5px] font-bold text-[#6B21A8] uppercase tracking-wider block">Personal Leave</span>
                  <span className="text-xl font-black text-[#4C1D95] block mt-1">4.0 Days</span>
                  <span className="text-[8px] text-gray-500 block mt-1 font-semibold">Compassionate/Carers</span>
                </div>
                <div className="bg-[#FAF5FF] border border-purple-150 rounded-xl p-4 text-center shadow-xs">
                  <span className="text-[9.5px] font-bold text-[#6B21A8] uppercase tracking-wider block">Approved Unavailability</span>
                  <span className="text-xl font-black text-[#4C1D95] block mt-1">2 Records</span>
                  <span className="text-[8px] text-gray-500 block mt-1 font-semibold">Next 30 Days</span>
                </div>
              </div>

              {/* Leave and Unavailability History Logs */}
              <div>
                <h4 className="text-xs font-black text-gray-900 mb-3 border-b border-gray-100 pb-2">Leave History and Requests Log</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[10px] whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-gray-200 bg-slate-50 text-gray-700">
                        <th className="py-2.5 px-3 font-bold">Leave Type / Category</th>
                        <th className="py-2.5 px-3 font-bold">From Date</th>
                        <th className="py-2.5 px-3 font-bold">To Date</th>
                        <th className="py-2.5 px-3 font-bold text-center">Duration</th>
                        <th className="py-2.5 px-3 font-bold">Status</th>
                        <th className="py-2.5 px-3 font-bold">Approved By</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-semibold">
                      {[
                        { type: 'Annual Leave', from: '28/07/2025', to: '01/08/2025', duration: '5.0 Days', status: 'Approved', reviewer: 'Sarah Mitchell (HR)' },
                        { type: 'Medical Appointment (Sick)', from: '05/08/2025', to: '05/08/2025', duration: '1.0 Day', status: 'Approved', reviewer: 'Sarah Mitchell (HR)' },
                        { type: 'Sick Leave (Flu)', from: '14/04/2025', to: '15/04/2025', duration: '2.0 Days', status: 'Completed', reviewer: 'Sarah Mitchell (HR)' },
                        { type: 'Personal Unavailability', from: '12/12/2024', to: '12/12/2024', duration: '1.0 Day', status: 'Completed', reviewer: 'Sarah Mitchell (HR)' }
                      ].map((log, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 px-3 font-extrabold text-slate-800">{log.type}</td>
                          <td className="py-2.5 px-3 text-gray-600">{log.from}</td>
                          <td className="py-2.5 px-3 text-gray-600">{log.to}</td>
                          <td className="py-2.5 px-3 text-gray-600 text-center font-bold">{log.duration}</td>
                          <td className="py-2.5 px-3">
                            <span className={`px-2 py-0.5 rounded text-[8.5px] font-bold border uppercase ${
                              log.status === 'Approved' 
                                ? 'bg-green-50 text-green-700 border-green-200' 
                                : 'bg-gray-100 text-gray-600 border-gray-200'
                            }`}>{log.status}</span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-700">{log.reviewer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Form / Leave Request Simulator */}
              <div className="bg-slate-50 border border-gray-150 rounded-xl p-5 flex flex-col gap-4">
                <div>
                  <h4 className="text-xs font-black text-gray-800">Request Leave or File Unavailability</h4>
                  <p className="text-[9.5px] text-gray-500 mt-0.5">Submit a formal request to HR & Dispatchers for scheduling approval.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-gray-500 mb-1 uppercase">Leave Category</span>
                    <select className="border border-gray-250 rounded p-1.5 bg-white text-[10px] font-bold focus:outline-none focus:border-[#6B21A8] cursor-pointer">
                      <option>Annual Leave</option>
                      <option>Sick Leave</option>
                      <option>Personal Leave</option>
                      <option>Unscheduled Offline Time</option>
                    </select>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-gray-500 mb-1 uppercase">Start Date</span>
                    <input type="date" className="border border-gray-250 rounded p-1.5 bg-white text-[10px] font-bold focus:outline-none focus:border-[#6B21A8]" defaultValue="2025-07-28" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-gray-500 mb-1 uppercase">End Date</span>
                    <input type="date" className="border border-gray-250 rounded p-1.5 bg-white text-[10px] font-bold focus:outline-none focus:border-[#6B21A8]" defaultValue="2025-08-01" />
                  </div>
                </div>
                <button onClick={() => alert('Leave request submitted successfully. Waiting for dispatcher review.')} className="px-4 py-2 bg-[#6B21A8] hover:bg-[#581c87] text-white font-bold rounded-lg text-[9.5px] self-start shadow-sm cursor-pointer transition-colors" style={{ color: '#ffffff' }}>
                  Submit Request
                </button>
              </div>
            </div>
          )}


        </div>

        {/* Right Sidebar Section */}
        <div className="w-full lg:w-[27%] flex flex-col gap-6">
          


          {/* Availability This Month Card (Calendar) */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
              <h3 className="text-[11.5px] font-bold text-gray-900">Availability This Month</h3>
              <button 
                onClick={() => setActiveTab('Availability Calendar')}
                className="text-[9px] font-extrabold text-[#6B21A8] hover:underline cursor-pointer"
              >
                View Calendar ➔
              </button>
            </div>
            
            <div className="p-4">
              <span className="text-[10px] text-gray-400 font-extrabold text-center block mb-3 uppercase">July 2025</span>
              
              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 text-[9.5px] text-center font-bold text-gray-600 mb-4">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <span key={day} className="text-gray-400 py-1 text-[8.5px] uppercase font-bold">{day}</span>
                ))}

                {calendarDays.map((day, idx) => {
                  let cellBg = 'bg-[#E8F5E9] text-[#2E7D32] hover:bg-green-100'; // available
                  if (day.type === 'assigned') {
                    cellBg = 'bg-[#F3E5F5] text-[#7B1FA2] hover:bg-purple-100';
                  } else if (day.type === 'unavailable') {
                    cellBg = 'bg-[#FFEBEE] text-[#C62828] hover:bg-red-100';
                  } else if (day.type === 'leave') {
                    cellBg = 'bg-[#ECEFF1] text-[#37474F] hover:bg-blue-100';
                  }

                  // Override coloring if status is On Leave or Offline
                  if (driverInfo.status === 'On Leave' && day.month === 'July') {
                    cellBg = 'bg-[#ECEFF1] text-[#37474F]'; // Greyed out leave color
                  } else if (driverInfo.status === 'Busy' && day.type === 'available' && day.month === 'July') {
                    cellBg = 'bg-[#F3E5F5] text-[#7B1FA2]'; // Force assigned
                  }

                  const isOffMonth = day.month !== 'July';

                  return (
                    <button
                      key={idx}
                      onClick={() => handleCalendarDayClick(day)}
                      disabled={isOffMonth}
                      className={`h-7 w-full rounded flex items-center justify-center font-bold cursor-pointer transition-colors ${cellBg} ${isOffMonth ? 'opacity-30 cursor-not-allowed' : ''}`}
                    >
                      {day.date}
                    </button>
                  );
                })}
              </div>

              {/* Day Click Detail View */}
              {selectedCalendarDate && (
                <div className="bg-slate-50 border border-gray-200 rounded-lg p-2.5 mb-4 text-[9.5px] relative animate-fade-in">
                  <button onClick={() => setSelectedCalendarDate(null)} className="absolute top-1 right-1.5 text-gray-400 hover:text-gray-600 font-extrabold"><X size={10} /></button>
                  <span className="font-extrabold text-slate-800 block">Selected: {selectedCalendarDate.day} {selectedCalendarDate.month}</span>
                  <span className="text-slate-600 font-medium block mt-1 leading-relaxed">{selectedCalendarDate.description}</span>
                </div>
              )}

              {/* Legend Grid */}
              <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-[9px] pt-3 border-t border-gray-100 font-bold font-sans">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-[#E8F5E9] border border-green-200 inline-block"></span>
                  <span className="text-gray-650">Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-[#F3E5F5] border border-purple-200 inline-block"></span>
                  <span className="text-gray-655">Assigned</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-[#FFEBEE] border border-red-200 inline-block"></span>
                  <span className="text-gray-655">Unavailable</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-[#ECEFF1] border border-slate-350 inline-block"></span>
                  <span className="text-gray-655">Leave</span>
                </div>
              </div>
            </div>
          </div>

          {/* Unavailability & Leave Card */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
              <h3 className="text-[11.5px] font-bold text-gray-900">Unavailability & Leave</h3>
              <button 
                onClick={() => setActiveTab('Leave & Unavailability')}
                className="text-[9px] font-extrabold text-[#6B21A8] hover:underline cursor-pointer"
              >
                View All ➔
              </button>
            </div>
            
            <div className="p-4 space-y-3 text-[9.5px]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-extrabold text-slate-800 block">Annual Leave</span>
                  <span className="text-gray-500 font-semibold block mt-0.5">28/07/2025 - 01/08/2025</span>
                </div>
                <span className="bg-orange-50 text-orange-600 border border-orange-200 rounded px-2 py-0.5 font-bold">5 days</span>
              </div>
              
              <div className="h-px bg-gray-100"></div>

              <div className="flex justify-between items-start">
                <div>
                  <span className="font-extrabold text-slate-800 block">Medical Appointment</span>
                  <span className="text-gray-500 font-semibold block mt-0.5">05/08/2025</span>
                </div>
                <span className="bg-orange-50 text-orange-600 border border-orange-200 rounded px-2 py-0.5 font-bold">1 day</span>
              </div>
              
              <div className="h-px bg-gray-100"></div>

              <div className="flex justify-between items-start">
                <div>
                  <span className="font-extrabold text-slate-800 block">Personal Leave</span>
                  <span className="text-gray-500 font-semibold block mt-0.5">12/08/2025 - 13/08/2025</span>
                </div>
                <span className="bg-orange-50 text-orange-600 border border-orange-200 rounded px-2 py-0.5 font-bold">2 days</span>
              </div>
            </div>
          </div>

          {/* AI Assignment Assistant Card */}
          <div className="border border-purple-200 rounded-xl overflow-hidden bg-white shadow-sm">
            <div className="bg-[#FAF5FF] px-4 py-3 flex items-center gap-2 border-b border-purple-100">
              <span className="text-[#6B21A8]">
                <Sparkles size={14} className="fill-purple-100" />
              </span>
              <h3 className="text-[11.5px] font-bold text-[#4C1D95]">AI Assignment Assistant</h3>
              <span className="bg-[#6B21A8] text-white text-[8px] font-bold px-1.5 py-0.5 rounded" style={{ color: '#ffffff' }}>BETA</span>
            </div>
            
            <div className="p-4 flex flex-col gap-3.5">
              <p className="text-[10px] text-gray-500 leading-relaxed font-semibold">
                AI suggests best matching loads based on driver availability, location and preferences.
              </p>
              
              <button 
                onClick={() => setShowAiModal(true)}
                className="w-full py-2 bg-white border border-[#6B21A8] hover:bg-purple-50 text-[#6B21A8] font-bold text-[10px] rounded-lg shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles size={12} /> View AI Suggestions
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Developer Notes - Driver Assignments & Availability */}
      <div className="bg-[#FAF5FF] border border-[#E9D5FF] rounded-xl p-5 text-indigo-950 shadow-xs mt-6">
        <h3 className="text-[11px] font-black mb-4 text-[#6B21A8] flex items-center gap-2">
          <ShieldCheck size={14} /> Developer Notes – Driver Assignments & Availability
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5 text-[9.5px] leading-relaxed">
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Purpose</h4>
            <p className="font-medium text-gray-705">This page manages driver assignments and availability to ensure optimal allocation.</p>
          </div>
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Key Features</h4>
            <ul className="list-disc pl-3 font-medium text-gray-700 space-y-1">
              <li>View current, upcoming and past assignments.</li>
              <li>Calendar view of availability.</li>
              <li>Set recurring availability and preferences.</li>
              <li>Manage leave and unavailability.</li>
              <li>AI suggestions for best matching loads.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Business Rules</h4>
            <ul className="list-disc pl-3 font-medium text-gray-700 space-y-1">
              <li>Driver cannot be double-booked.</li>
              <li>Assignments respect driver preferences and maximum distance.</li>
              <li>Unavailability blocks auto-assignment.</li>
              <li>All changes are logged in audit trail.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Permissions</h4>
            <ul className="list-disc pl-3 font-medium text-gray-700 space-y-1">
              <li>View: Dispatch, Admin, Accounts</li>
              <li>Create/Edit Assignments: Dispatch, Admin</li>
              <li>Delete Assignment: Dispatch, Admin</li>
              <li>View Availability: All Dispatch, Admin</li>
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-[#4C1D95] mb-2 uppercase tracking-wide">Interactions</h4>
            <ul className="list-disc pl-3 font-medium text-gray-700 space-y-1">
              <li>Add Assignment: Opens Load Selector Modal</li>
              <li>Message Driver: Right Side Panel</li>
              <li>View Calendar: Opens Calendar View</li>
              <li>More Actions: Edit, Remove, View History</li>
            </ul>
          </div>
        </div>
      </div>

      {/* --- MODAL DIALOGS --- */}

      {/* 1. Add / Edit Assignment Modal */}
      {showAddAssignmentModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-lg overflow-hidden animate-zoom-in">
            <div className="px-5 py-4 bg-gray-50 border-b border-gray-150 flex justify-between items-center">
              <h3 className="text-[13px] font-bold text-gray-900 flex items-center gap-2">
                <PlusCircle size={16} className="text-indigo-600" />
                {editingAssignment ? 'Edit/Reschedule Assignment' : 'Add New Assignment'}
              </h3>
              <button 
                onClick={() => { setShowAddAssignmentModal(false); setEditingAssignment(null); }}
                className="text-gray-400 hover:text-gray-700 font-bold"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleAddAssignment} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Load ID</label>
                  <input 
                    type="text" 
                    required
                    value={newAssignmentForm.loadId}
                    onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, loadId: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] focus:outline-none focus:border-indigo-500 font-bold text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Load Type</label>
                  <select 
                    value={newAssignmentForm.loadType}
                    onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, loadType: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] bg-white focus:outline-none focus:border-indigo-500 font-bold text-gray-800 cursor-pointer"
                  >
                    <option value="Car Carrier">Car Carrier</option>
                    <option value="General Freight">General Freight</option>
                    <option value="Dangerous Goods">Dangerous Goods</option>
                    <option value="Refrigerated Freight">Refrigerated Freight</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Route / Stops Description</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Sydney NSW ➔ Brisbane QLD (3 Stops)"
                  value={newAssignmentForm.route}
                  onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, route: e.target.value }))}
                  className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] focus:outline-none focus:border-indigo-500 font-bold text-gray-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Vehicle Assignment</label>
                  <input 
                    type="text" 
                    required
                    value={newAssignmentForm.vehicle}
                    onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, vehicle: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] focus:outline-none focus:border-indigo-500 font-bold text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Route Stops Count</label>
                  <input 
                    type="text" 
                    required
                    value={newAssignmentForm.stops}
                    onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, stops: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] focus:outline-none focus:border-indigo-500 font-bold text-gray-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Start Date</label>
                  <input 
                    type="date" 
                    required
                    value={newAssignmentForm.startDate}
                    onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, startDate: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] focus:outline-none focus:border-indigo-500 font-bold text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Start Time</label>
                  <input 
                    type="time" 
                    required
                    value={newAssignmentForm.startTime}
                    onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, startTime: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] focus:outline-none focus:border-indigo-500 font-bold text-gray-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Est. End Date</label>
                  <input 
                    type="date" 
                    required
                    value={newAssignmentForm.endDate}
                    onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, endDate: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] focus:outline-none focus:border-indigo-500 font-bold text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-[9.5px] font-bold text-gray-500 uppercase mb-1">Est. End Time</label>
                  <input 
                    type="time" 
                    required
                    value={newAssignmentForm.endTime}
                    onChange={(e) => setNewAssignmentForm(prev => ({ ...prev, endTime: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-gray-350 rounded-lg text-[10.5px] focus:outline-none focus:border-indigo-500 font-bold text-gray-800"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-gray-150 flex justify-end gap-2 text-[10px] font-bold">
                <button 
                  type="button"
                  onClick={() => { setShowAddAssignmentModal(false); setEditingAssignment(null); }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm cursor-pointer"
                >
                  {editingAssignment ? 'Update Assignment' : 'Save Assignment'}
                </button>
              </div>
            </form>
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

      {/* 3. AI Suggestions Modal (Beta Spark suggestions) */}
      {showAiModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-lg overflow-hidden animate-zoom-in">
            <div className="px-5 py-4 bg-gradient-to-r from-purple-900 to-indigo-900 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-yellow-300 fill-yellow-300" />
                <h3 className="text-[13px] font-bold">AI Load Assistant Recommendations</h3>
              </div>
              <button 
                onClick={() => setShowAiModal(false)}
                className="text-white/80 hover:text-white font-bold"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 space-y-4 text-[10px]">
              <p className="text-gray-500 font-semibold leading-relaxed">
                The Assistant scanned active loads matching <strong>Mike Thompson</strong>'s HR licence, 1,200 km max distance preference, availability starting 26/07/2025, and preferred regions (NSW, QLD, VIC):
              </p>

              <div className="space-y-3">
                {/* Suggestion 1 */}
                <div className="bg-purple-50/50 border border-purple-200 rounded-lg p-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-extrabold text-[#6B21A8]">LD-12901 (General Freight)</span>
                      <span className="bg-green-100 text-green-700 text-[8px] font-bold px-1.5 py-0.5 rounded">98% Match</span>
                    </div>
                    <span className="font-bold text-gray-800 block">Sydney NSW ➔ Melbourne VIC (2 Stops)</span>
                    <span className="text-gray-500 font-semibold block mt-0.5">Start: 26/07/2025 08:00 AM · Distance: 870 km</span>
                  </div>
                  <button 
                    onClick={() => {
                      setNewAssignmentForm(prev => ({
                        ...prev,
                        loadId: 'LD-12901',
                        loadType: 'General Freight',
                        route: 'Sydney NSW ➔ Melbourne VIC',
                        stops: '2 Stops',
                        startDate: '2025-07-26',
                        startTime: '08:00',
                        endDate: '2025-07-27',
                        endTime: '17:00'
                      }));
                      setShowAiModal(false);
                      setShowAddAssignmentModal(true);
                    }}
                    className="px-3 py-1.5 bg-[#6B21A8] hover:bg-[#581C87] text-white font-bold rounded shadow-xs cursor-pointer shrink-0 transition-colors"
                  >
                    Select Load
                  </button>
                </div>

                {/* Suggestion 2 */}
                <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg p-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-extrabold text-indigo-700">LD-12908 (Car Carrier)</span>
                      <span className="bg-green-100 text-green-700 text-[8px] font-bold px-1.5 py-0.5 rounded">92% Match</span>
                    </div>
                    <span className="font-bold text-gray-800 block">Brisbane QLD ➔ Sydney NSW (3 Stops)</span>
                    <span className="text-gray-500 font-semibold block mt-0.5">Start: 28/07/2025 09:00 AM · Distance: 920 km</span>
                  </div>
                  <button 
                    onClick={() => {
                      setNewAssignmentForm(prev => ({
                        ...prev,
                        loadId: 'LD-12908',
                        loadType: 'Car Carrier',
                        route: 'Brisbane QLD ➔ Sydney NSW',
                        stops: '3 Stops',
                        startDate: '2025-07-28',
                        startTime: '09:00',
                        endDate: '2025-07-29',
                        endTime: '18:00'
                      }));
                      setShowAiModal(false);
                      setShowAddAssignmentModal(true);
                    }}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded shadow-xs cursor-pointer shrink-0 transition-colors"
                  >
                    Select Load
                  </button>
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

export default DriverAssignmentsAvailability;
