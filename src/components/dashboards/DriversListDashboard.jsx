import React, { useState } from 'react';
import {
  Search, ChevronLeft, ChevronRight, ChevronDown, UserPlus, CheckCircle2, FileText, Calendar, Download,
  Users, Truck, Coffee, UserX, AlertTriangle, Clock, HelpCircle, Bell, MessageSquare, MoreHorizontal, Filter, Upload, Plus
} from 'lucide-react';
import DriverDetailsDashboard from './DriverDetailsDashboard';
import AddDriverDashboard from './AddDriverDashboard';

const INITIAL_DRIVERS = [
  { id: 'DRV001', name: 'Mike Thompson', age: 34, phone: '0412 345 678', licenceType: 'HR (Heavy Rigid)', licenceNo: 'NSW 12345678', status: 'On Duty', branch: 'Sydney', assignment: 'PO-12546\nCar Carrying', compliance: 'Compliant\n100%', img: 'https://i.pravatar.cc/150?img=11', email: 'mike.thompson@herologistics.com.au', dob: '1990-06-15', address: '12 Greenfield Rd, Campbelltown NSW 2560', city: 'Campbelltown', state: 'NSW', postalCode: '2560', country: 'Australia' },
  { id: 'DRV002', name: 'Rajesh Patel', age: 41, phone: '0433 765 432', licenceType: 'HC (Heavy Combination)', licenceNo: 'NSW 87654321', status: 'On Duty', branch: 'Melbourne', assignment: 'PO-12548\nGeneral Freight', compliance: 'Compliant\n92%', img: 'https://i.pravatar.cc/150?img=12', email: 'rajesh.patel@herologistics.com.au', dob: '1985-02-10', address: '45 Station St, Coburg VIC 3058', city: 'Coburg', state: 'VIC', postalCode: '3058', country: 'Australia' },
  { id: 'DRV003', name: 'Daniel White', age: 28, phone: '0401 112 233', licenceType: 'MR (Medium Rigid)', licenceNo: 'VIC 11223344', status: 'Off Duty', branch: 'Brisbane', assignment: '—\nNot assigned', compliance: 'Compliant\n85%', img: 'https://i.pravatar.cc/150?img=13', email: 'daniel.white@herologistics.com.au', dob: '1998-11-22', address: '88 Boundary St, West End QLD 4101', city: 'West End', state: 'QLD', postalCode: '4101', country: 'Australia' },
  { id: 'DRV004', name: 'Sandeep Singh', age: 38, phone: '0422 334 455', licenceType: 'HC (Heavy Combination)', licenceNo: 'QLD 44556677', status: 'On Leave', branch: 'Brisbane', assignment: '—\nOn Annual Leave', compliance: '1 Expiring\n78%', img: 'https://i.pravatar.cc/150?img=14', email: 'sandeep.singh@herologistics.com.au', dob: '1987-04-12', address: '12 Sandgate Rd, Nundah QLD 4012', city: 'Nundah', state: 'QLD', postalCode: '4012', country: 'Australia' },
  { id: 'DRV005', name: 'Lisa Brown', age: 31, phone: '0411 556 789', licenceType: 'LR (Light Rigid)', licenceNo: 'NSW 99887766', status: 'Off Duty', branch: 'Sydney', assignment: '—\nNot assigned', compliance: 'Compliant\n90%', img: 'https://i.pravatar.cc/150?img=5', email: 'lisa.brown@herologistics.com.au', dob: '1995-09-18', address: '302 Crown St, Surry Hills NSW 2010', city: 'Surry Hills', state: 'NSW', postalCode: '2010', country: 'Australia' },
  { id: 'DRV006', name: 'Ahmed Khan', age: 36, phone: '0430 687 788', licenceType: 'HC (Heavy Combination)', licenceNo: 'NSW 22334455', status: 'Unavailable', branch: 'Melbourne', assignment: '—\nMedical Leave', compliance: '2 Expiring\n60%', img: 'https://i.pravatar.cc/150?img=15', email: 'ahmed.khan@herologistics.com.au', dob: '1990-12-05', address: '78 Lygon St, Carlton VIC 3053', city: 'Carlton', state: 'VIC', postalCode: '3053', country: 'Australia' },
  { id: 'DRV007', name: 'Jake Martin', age: 29, phone: '0408 889 900', licenceType: 'MR (Medium Rigid)', licenceNo: 'VIC 33445566', status: 'On Duty', branch: 'Adelaide', assignment: 'PO-12550\nDangerous Goods', compliance: 'Compliant\n85%', img: 'https://i.pravatar.cc/150?img=16', email: 'jake.martin@herologistics.com.au', dob: '1997-03-24', address: '12 Hindley St, Adelaide SA 5000', city: 'Adelaide', state: 'SA', postalCode: '5000', country: 'Australia' },
  { id: 'DRV008', name: 'Priya Sharma', age: 27, phone: '0423 123 987', licenceType: 'MR (Medium Rigid)', licenceNo: 'QLD 55667788', status: 'Off Duty', branch: 'Perth', assignment: '—\nNot assigned', compliance: 'Compliant\n88%', img: 'https://i.pravatar.cc/150?img=9', email: 'priya.sharma@herologistics.com.au', dob: '1999-07-02', address: '55 St Georges Terrace, Perth WA 6000', city: 'Perth', state: 'WA', postalCode: '6000', country: 'Australia' }
];

const DriversListDashboard = () => {
  const [view, setView] = useState('list'); // 'list' | 'details' | 'add'
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [drivers, setDrivers] = useState(INITIAL_DRIVERS);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [licenceFilter, setLicenceFilter] = useState('All');
  const [complianceFilter, setComplianceFilter] = useState('All');
  const [branchFilter, setBranchFilter] = useState('All');

  // Filter computation logic
  const filteredDrivers = drivers.filter((d) => {
    // 1. Search Query
    const query = searchQuery.toLowerCase().trim();
    if (query) {
      const matchName = d.name?.toLowerCase().includes(query);
      const matchPhone = d.phone?.toLowerCase().includes(query);
      const matchLicenceType = d.licenceType?.toLowerCase().includes(query);
      const matchLicenceNo = d.licenceNo?.toLowerCase().includes(query);
      const matchId = d.id?.toLowerCase().includes(query);
      if (!matchName && !matchPhone && !matchLicenceType && !matchLicenceNo && !matchId) {
        return false;
      }
    }

    // 2. Status Filter
    if (statusFilter !== 'All') {
      if (d.status !== statusFilter) return false;
    }

    // 3. Licence Filter
    if (licenceFilter !== 'All') {
      if (!d.licenceType?.includes(licenceFilter)) return false;
    }

    // 4. Compliance Filter
    if (complianceFilter !== 'All') {
      if (complianceFilter === 'Compliant') {
        if (!d.compliance?.includes('Compliant')) return false;
      } else if (complianceFilter === 'Expiring') {
        if (!d.compliance?.includes('Expiring')) return false;
      }
    }

    // 5. Branch Filter
    if (branchFilter !== 'All') {
      if (d.branch !== branchFilter) return false;
    }

    return true;
  });

  const handleReset = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setLicenceFilter('All');
    setComplianceFilter('All');
    setBranchFilter('All');
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'On Duty': return 'bg-green-100 text-green-700 border-green-200';
      case 'Off Duty': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Available': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'On Leave': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Unavailable': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getComplianceStyle = (compliance) => {
    if (compliance.includes('Compliant')) return 'text-green-600';
    if (compliance.includes('1 Expiring')) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getComplianceIcon = (compliance) => {
    if (compliance.includes('Compliant')) return <div className="w-6 h-6 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mr-2 shrink-0"><CheckCircle2 size={10} className="text-green-500" /></div>;
    if (compliance.includes('Expiring')) return <div className="w-6 h-6 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center mr-2 shrink-0"><AlertTriangle size={10} className="text-orange-500" /></div>;
    return <div className="w-6 h-6 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mr-2 shrink-0"><AlertTriangle size={10} className="text-red-500" /></div>;
  };

  if (view === 'details') {
    // Find index of selected driver in filteredDrivers list to support pagination
    const currentIndex = filteredDrivers.findIndex(d => d.id === selectedDriver?.id);
    const prevDriver = currentIndex > 0 ? filteredDrivers[currentIndex - 1] : null;
    const nextDriver = currentIndex < filteredDrivers.length - 1 ? filteredDrivers[currentIndex + 1] : null;

    return (
      <DriverDetailsDashboard 
        driver={selectedDriver} 
        onBack={() => setView('list')} 
        onPrev={prevDriver ? () => setSelectedDriver(prevDriver) : null}
        onNext={nextDriver ? () => setSelectedDriver(nextDriver) : null}
        onEdit={() => setView('edit')}
      />
    );
  }

  if (view === 'add') {
    return (
      <AddDriverDashboard 
        onSave={(newDriver) => {
          setDrivers(prev => [newDriver, ...prev]);
          setView('list');
        }} 
        onCancel={() => setView('list')}
        existingDrivers={drivers}
      />
    );
  }

  if (view === 'edit') {
    return (
      <AddDriverDashboard 
        driverToEdit={selectedDriver}
        onSave={(updatedDriver) => {
          setDrivers(prev => prev.map(d => d.id === updatedDriver.id ? { ...d, ...updatedDriver } : d));
          setSelectedDriver(updatedDriver);
          setView('details');
        }} 
        onCancel={() => setView('details')}
        existingDrivers={drivers}
      />
    );
  }

  // Dynamic counter computations
  const totalCount = drivers.length;
  const onDutyCount = drivers.filter(d => d.status === 'On Duty').length;
  const offDutyCount = drivers.filter(d => d.status === 'Off Duty').length;
  const onLeaveCount = drivers.filter(d => d.status === 'On Leave').length;
  const unavailableCount = drivers.filter(d => d.status === 'Unavailable' || d.status === 'Draft').length;
  const expiringCount = drivers.filter(d => d.compliance && d.compliance.includes('Expiring')).length;

  return (
    <div className="p-4 sm:p-6 min-h-screen bg-[#F8FAFC]">
      {/* Top Header / Breadcrumbs Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 text-[11px] font-medium border-b border-gray-200 pb-4">
        <div className="flex items-center text-gray-500 mb-4 sm:mb-0">
          <span className="hover:text-gray-900 cursor-pointer">Home</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="hover:text-gray-900 cursor-pointer">Drivers</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="text-gray-900 font-bold">Drivers List</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button onClick={() => alert("Hero Logistics Support Center:\n- Help Line: 1800 555 LOG\n- Email: support@herologistics.com.au\n- Online Documentation: https://docs.herologistics.com")} className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-semibold cursor-pointer">
            <HelpCircle size={14} /> Need help?
          </button>
          <div onClick={() => alert("Unread Chat Channels:\n- Run Dispatch LD-12546 updates (1 message)\n- Sandeep Singh (Leave inquiry) (1 message)\n- Fleet Maintenance Team (1 message)")} className="relative cursor-pointer">
            <MessageSquare size={16} className="text-gray-600" />
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] font-bold px-1 py-0.5 rounded-full">3</span>
          </div>
          <div onClick={() => alert("Recent System Notifications (12):\n- [Warning] Rajesh Patel's Heavy Vehicle Licence expires in 28 days.\n- [Alert] Sandeep Singh requested annual leave for 28/07/2025.\n- [Audit] Compliance logs auto-generated for ELD Module.")} className="relative cursor-pointer mr-2">
            <Bell size={16} className="text-gray-600" />
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] font-bold px-1 py-0.5 rounded-full">12</span>
          </div>
          <div className="relative">
            <div 
              className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px] font-bold cursor-pointer"
              onClick={() => setShowUserDropdown(!showUserDropdown)}
            >
              SM
            </div>
            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-2 text-[10.5px]">
                <div className="px-3 py-2 border-b border-gray-150 font-bold text-gray-800">
                  Sarah Mitchell
                  <span className="block text-[8.5px] text-gray-500 font-semibold mt-0.5">Company Administrator</span>
                </div>
                <button onClick={() => { alert('Opening Admin settings...'); setShowUserDropdown(false); }} className="w-full text-left px-3 py-1.5 hover:bg-slate-50 rounded text-gray-700 font-semibold cursor-pointer">Admin Settings</button>
                <button onClick={() => { alert('Opening profile...'); setShowUserDropdown(false); }} className="w-full text-left px-3 py-1.5 hover:bg-slate-50 rounded text-gray-700 font-semibold cursor-pointer">My Profile</button>
                <button onClick={() => { alert('Signing out...'); setShowUserDropdown(false); }} className="w-full text-left px-3 py-1.5 hover:bg-red-50 rounded text-red-600 font-bold cursor-pointer">Sign Out</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Title Area */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 mb-1">4.1 Drivers List</h1>
          <p className="text-gray-500 text-[10px]">Manage all drivers, their details, compliance, assignments and performance.</p>
        </div>
        <button 
          onClick={() => setView('add')}
          className="bg-[#6B21A8] hover:bg-[#581c87] text-white px-4 py-2 rounded-lg text-[10px] font-bold flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
          style={{ color: '#ffffff' }}
        >
          <Plus size={14} style={{ color: '#ffffff' }} /> Add Driver <ChevronDown size={12} style={{ color: '#ffffff' }} />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Users size={18} />
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-gray-800">Total Drivers</div>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="text-xl font-bold text-gray-900">{totalCount}</span>
            <span className="text-[10px] text-gray-500">Active</span>
          </div>
          <div className="text-[10px] text-green-600 font-medium mt-1">↑ 2 this month</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <Truck size={18} />
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-gray-800">On Duty</div>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="text-xl font-bold text-gray-900">{onDutyCount}</span>
            <span className="text-[10px] text-gray-500">{totalCount ? Math.round((onDutyCount / totalCount) * 100) : 0}%</span>
          </div>
          <div className="text-[10px] text-gray-500 mt-1">Currently assigned</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
              <Coffee size={18} />
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-gray-800">Off Duty</div>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="text-xl font-bold text-gray-900">{offDutyCount}</span>
            <span className="text-[10px] text-gray-500">{totalCount ? Math.round((offDutyCount / totalCount) * 100) : 0}%</span>
          </div>
          <div className="text-[10px] text-gray-500 mt-1">Not assigned</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <Clock size={18} />
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-gray-800">On Leave</div>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="text-xl font-bold text-gray-900">{onLeaveCount}</span>
            <span className="text-[10px] text-gray-500">{totalCount ? Math.round((onLeaveCount / totalCount) * 100) : 0}%</span>
          </div>
          <div className="text-[10px] text-gray-500 mt-1">Approved leave</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <AlertTriangle size={18} />
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-gray-800">Unavailable</div>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="text-xl font-bold text-gray-900">{unavailableCount}</span>
            <span className="text-[10px] text-gray-500">{totalCount ? Math.round((unavailableCount / totalCount) * 100) : 0}%</span>
          </div>
          <div className="text-[10px] text-gray-500 mt-1">Not available</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <Calendar size={18} />
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-gray-800">Expiring Soon</div>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="text-xl font-bold text-gray-900">{expiringCount}</span>
            <span className="text-[10px] text-gray-500">Documents</span>
          </div>
          <div className="text-[10px] text-gray-500 mt-1">Next 30 days</div>
        </div>
      </div>

      {/* Main Content Area - Table + Sidebar */}
      <div className="flex flex-col lg:flex-row gap-4">
        
        {/* Left Column (Filters + Table) */}
        <div className="w-full lg:w-[75%] flex flex-col gap-4">
          
          {/* Filters Row */}
          <div className="flex flex-col lg:flex-row items-end gap-3 w-full">
            <div className="relative flex-grow lg:w-[35%]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by name, phone, licence, employee ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-[10px] focus:outline-none focus:border-indigo-500 shadow-sm"
              />
            </div>
            
            <div className="flex flex-col lg:w-[13%]">
              <span className="text-[10px] font-semibold text-gray-500 mb-0.5">Status</span>
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[10px] bg-white text-gray-700 focus:outline-none shadow-sm cursor-pointer"
              >
                <option value="All">All</option>
                <option value="On Duty">On Duty</option>
                <option value="Off Duty">Off Duty</option>
                <option value="On Leave">On Leave</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>
            <div className="flex flex-col lg:w-[13%]">
              <span className="text-[10px] font-semibold text-gray-500 mb-0.5">Licence Type</span>
              <select 
                value={licenceFilter}
                onChange={(e) => setLicenceFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[10px] bg-white text-gray-700 focus:outline-none shadow-sm cursor-pointer"
              >
                <option value="All">All</option>
                <option value="HR">HR</option>
                <option value="HC">HC</option>
                <option value="MR">MR</option>
                <option value="LR">LR</option>
              </select>
            </div>
            <div className="flex flex-col lg:w-[13%]">
              <span className="text-[10px] font-semibold text-gray-500 mb-0.5">Compliance</span>
              <select 
                value={complianceFilter}
                onChange={(e) => setComplianceFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[10px] bg-white text-gray-700 focus:outline-none shadow-sm cursor-pointer"
              >
                <option value="All">All</option>
                <option value="Compliant">Compliant</option>
                <option value="Expiring">Expiring Soon</option>
              </select>
            </div>
            <div className="flex flex-col lg:w-[13%]">
              <span className="text-[10px] font-semibold text-gray-500 mb-0.5">Branch</span>
              <select 
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[10px] bg-white text-gray-700 focus:outline-none shadow-sm cursor-pointer"
              >
                <option value="All">All</option>
                <option value="Sydney">Sydney</option>
                <option value="Melbourne">Melbourne</option>
                <option value="Brisbane">Brisbane</option>
                <option value="Adelaide">Adelaide</option>
                <option value="Perth">Perth</option>
              </select>
            </div>
            
            <div className="flex items-end gap-2 shrink-0">
              <button onClick={() => alert('Filtering options are already fully active on search, status, licence type, compliance, and branch.')} className="flex items-center gap-1.5 px-3 py-2 bg-white border border-indigo-200 rounded-lg text-[10px] font-bold text-[#6B21A8] hover:bg-purple-50 transition-colors h-[34px] shadow-sm cursor-pointer">
                <Filter size={14} /> More Filters
              </button>
              <button onClick={handleReset} className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-600 hover:bg-gray-50 transition-colors h-[34px] shadow-sm cursor-pointer">
                Reset
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm mt-1">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[10px] whitespace-nowrap">
                <thead>
                  <tr className="border-b border-gray-200 bg-white text-gray-800">
                    <th className="py-2 px-3 w-10"><input type="checkbox" className="rounded border-gray-300 text-indigo-600 cursor-pointer" /></th>
                    <th className="py-2 px-3 font-bold min-w-[160px]">Driver</th>
                    <th className="py-2 px-3 font-bold min-w-[120px]">Employee ID</th>
                    <th className="py-2 px-3 font-bold min-w-[120px]">Phone</th>
                    <th className="py-2 px-3 font-bold min-w-[180px]">Licence Type / No.</th>
                    <th className="py-2 px-3 font-bold min-w-[100px] text-center">Status</th>
                    <th className="py-2 px-3 font-bold min-w-[100px]">Branch</th>
                    <th className="py-2 px-3 font-bold min-w-[150px]">Current Assignment</th>
                    <th className="py-2 px-3 font-bold min-w-[130px]">Compliance</th>
                    <th className="py-2 px-3 font-bold w-[60px] text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredDrivers.map((d, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="py-2 px-3"><input type="checkbox" className="rounded border-gray-300 text-indigo-600 cursor-pointer" /></td>
                      <td className="py-2 px-3">
                        <div className="flex items-center gap-3">
                          <img src={d.img} alt={d.name} className="w-6 h-6 rounded-full object-cover shrink-0" />
                          <div>
                            <div 
                              className="font-bold text-gray-900 cursor-pointer hover:text-indigo-600"
                              onClick={() => {
                                setSelectedDriver(d);
                                setView('details');
                              }}
                            >
                              {d.name}
                            </div>
                            <div className="text-[9px] text-gray-500">Age {d.age}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 px-3 font-semibold text-gray-900">{d.id}</td>
                      <td className="py-2 px-3 font-semibold text-gray-900">{d.phone}</td>
                      <td className="py-2 px-3">
                        <div className="font-bold text-gray-900">{d.licenceType}</div>
                        <div className="text-[10px] text-gray-500">{d.licenceNo}</div>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(d.status)}`}>
                          {d.status}
                        </span>
                      </td>
                      <td className="py-2 px-3 font-medium text-gray-700">{d.branch}</td>
                      <td className="py-2 px-3">
                        <div className="font-bold text-gray-900">{d.assignment.split('\n')[0]}</div>
                        <div className="text-[10px] text-gray-500">{d.assignment.split('\n')[1]}</div>
                      </td>
                      <td className="py-2 px-3">
                        <div className="flex items-center">
                          {getComplianceIcon(d.compliance)}
                          <div>
                            <div className={`font-bold ${getComplianceStyle(d.compliance)}`}>{d.compliance.split('\n')[0]}</div>
                            <div className="text-[10px] text-gray-500">{d.compliance.split('\n')[1]}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-center text-gray-400 hover:text-gray-600 cursor-pointer">
                        <MoreHorizontal size={16} className="mx-auto" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="border-t border-gray-200 px-3 py-2 flex items-center justify-between text-[10px] text-gray-600 bg-white">
              <div>Showing 1 to 8 of 28 drivers</div>
              <div className="flex items-center gap-1">
                <button className="p-1 rounded hover:bg-gray-100 text-gray-400 cursor-pointer"><ChevronLeft size={16} /></button>
                <button className="w-6 h-6 rounded flex items-center justify-center bg-[#6B21A8] text-white font-medium cursor-pointer">1</button>
                <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-100 font-medium cursor-pointer">2</button>
                <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-100 font-medium cursor-pointer">3</button>
                <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-100 font-medium cursor-pointer">4</button>
                <button className="p-1 rounded hover:bg-gray-100 text-gray-400 cursor-pointer"><ChevronRight size={16} /></button>
              </div>
              <div className="flex items-center gap-2">
                Rows per page
                <select className="border border-gray-200 rounded py-1 px-2 focus:outline-none cursor-pointer">
                  <option>10</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar) */}
        <div className="w-full lg:w-[25%] flex flex-col gap-5 mt-1">
          
          {/* AI Driver Insights */}
          <div className="border border-purple-100 rounded-xl overflow-hidden bg-white shadow-sm">
            <div className="bg-[#FAF5FF] px-3 py-2 flex items-center gap-2 border-b border-purple-100">
              <div className="text-[#6B21A8]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
              </div>
              <h3 className="text-[11px] font-bold text-[#4C1D95]">AI Driver Insights</h3>
              <span className="bg-[#6B21A8] text-white text-[9px] font-bold px-1.5 py-0.5 rounded ml-1" style={{ color: '#ffffff' }}>BETA</span>
            </div>
            
            <div className="p-4 flex flex-col gap-4">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100"><Calendar size={12} className="text-orange-500" /></div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-900">5 Documents Expiring Soon</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">Driver licences, medicals, and other documents expiring within 30 days.</p>
                  <button className="text-[10px] font-bold text-[#6B21A8] mt-1 hover:underline cursor-pointer">View Alerts →</button>
                </div>
              </div>
              
              <div className="h-px bg-gray-100 ml-9"></div>
              
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100"><Users size={12} className="text-blue-500" /></div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-900">Suggested Drivers for Loads</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">AI suggests the best available drivers for upcoming unassigned loads.</p>
                  <button className="text-[10px] font-bold text-[#6B21A8] mt-1 hover:underline cursor-pointer">View Suggestions →</button>
                </div>
              </div>
              
              <div className="h-px bg-gray-100 ml-9"></div>
              
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-yellow-50 flex items-center justify-center shrink-0 border border-yellow-100"><AlertTriangle size={12} className="text-yellow-500" /></div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-900">Performance Watch</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">2 drivers have low compliance score. Review performance insights.</p>
                  <button className="text-[10px] font-bold text-[#6B21A8] mt-1 hover:underline cursor-pointer">View Insights →</button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm">
            <div className="px-3 py-2 border-b border-gray-100">
              <h3 className="text-[11px] font-bold text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-2 flex flex-col gap-0.5">
              <button 
                onClick={() => setView('add')}
                className="flex items-center gap-3 px-3 py-2.5 text-[10px] font-medium text-gray-700 hover:bg-gray-50 rounded-lg text-left transition-colors cursor-pointer"
              >
                <UserPlus size={16} className="text-gray-400" /> Add New Driver
              </button>
              <button className="flex items-center gap-3 px-3 py-2.5 text-[10px] font-medium text-gray-700 hover:bg-gray-50 rounded-lg text-left transition-colors cursor-pointer">
                <Upload size={16} className="text-gray-400" /> Bulk Upload Drivers
              </button>
              <button className="flex items-center gap-3 px-3 py-2.5 text-[10px] font-medium text-gray-700 hover:bg-gray-50 rounded-lg text-left transition-colors cursor-pointer">
                <FileText size={16} className="text-gray-400" /> Driver Document Upload
              </button>
              <button className="flex items-center gap-3 px-3 py-2.5 text-[10px] font-medium text-gray-700 hover:bg-gray-50 rounded-lg text-left transition-colors cursor-pointer">
                <Calendar size={16} className="text-gray-400" /> Driver Availability Calendar
              </button>
              <button className="flex items-center gap-3 px-3 py-2.5 text-[10px] font-medium text-gray-700 hover:bg-gray-50 rounded-lg text-left transition-colors cursor-pointer">
                <Download size={16} className="text-gray-400" /> Export Drivers List
              </button>
            </div>
          </div>

          {/* Notes */}
          <div className="border border-gray-200 rounded-xl bg-[#F8FAFC] shadow-sm">
            <div className="px-3 py-2 border-b border-gray-200 bg-white rounded-t-xl">
              <h3 className="text-[11px] font-bold text-gray-900">Notes</h3>
            </div>
            <div className="p-4">
              <ul className="list-disc pl-3 space-y-2 text-[11px] text-gray-600 font-medium leading-relaxed">
                <li>Compliance score is based on active and upcoming documents.</li>
                <li>Expiring Soon includes items expiring in the next 30 days.</li>
                <li>Use filters to quickly find specific drivers.</li>
                <li>Click on a driver name to view full details.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Developer Notes */}
      <div className="mt-8 bg-[#FAF5FF] border border-[#E9D5FF] rounded-xl p-5 text-indigo-900">
        <h3 className="text-[11px] font-bold mb-4 text-[#6B21A8]">Developer Notes – Drivers List</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-[10px]">
          <div>
            <h4 className="font-bold flex items-center gap-1.5 mb-2 text-[#4C1D95]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg> Purpose</h4>
            <p className="leading-relaxed font-medium">This page provides an overview of all drivers across the organisation with key status, compliance and assignment information.</p>
          </div>
          <div>
            <h4 className="font-bold flex items-center gap-1.5 mb-2 text-[#4C1D95]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> Key Features</h4>
            <ul className="list-disc pl-3 space-y-1 font-medium leading-relaxed">
              <li>Search, filters and sorting</li>
              <li>Compliance status with indicators</li>
              <li>Expiry alerts</li>
              <li>Quick actions</li>
              <li>AI insights (if enabled)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold flex items-center gap-1.5 mb-2 text-[#4C1D95]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> Business Rules</h4>
            <ul className="list-disc pl-3 space-y-1 font-medium leading-relaxed">
              <li>Only drivers belonging to the selected company and branch (based on user permissions) are visible.</li>
              <li>Compliance score is calculated from all required documents.</li>
              <li>Expiring Soon = within next 30 days.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold flex items-center gap-1.5 mb-2 text-[#4C1D95]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Permissions</h4>
            <ul className="list-disc pl-3 space-y-1 font-medium leading-relaxed">
              <li>View Drivers: All Dispatch, Admin, Accounts</li>
              <li>Add/Edit Drivers: Admin, Super Admin</li>
              <li>Delete Drivers: Super Admin only</li>
              <li>Sensitive info (licence no., DOB, medical) role based</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-between text-[10px] text-gray-500 font-medium pb-4">
        <div>All times shown in your local time (AEST)</div>
        <div>Data auto-refreshes every 5 minutes ↻</div>
      </div>

    </div>
  );
};

export default DriversListDashboard;
