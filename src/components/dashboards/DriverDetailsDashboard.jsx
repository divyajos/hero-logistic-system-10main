import React, { useState } from 'react';
import {
  ChevronRight, HelpCircle, MessageSquare, Bell, ChevronLeft, Edit2, Shield,
  FileText, CheckCircle2, AlertTriangle, Truck, User, Calendar, MapPin, Activity, FileCheck, ArrowRight, AlertCircle, Plus, ChevronDown, Clock, ArrowLeft, Lock,
  IdCard, CreditCard, ClipboardList, Download
} from 'lucide-react';
import DriverDocumentsTab from './DriverDocumentsTab';
import DriverAssignmentsAvailability from './DriverAssignmentsAvailability';
import DriverPayroll from './DriverPayroll';
import DriverPerformanceTab from './DriverPerformanceTab';
import DriverTimelineTab from './DriverTimelineTab';

const DriverDetailsDashboard = ({ onBack, driver, onEdit, onPrev, onNext }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const defaultDriver = {
    id: 'DRV001',
    name: 'Mike Thompson',
    status: 'On Duty',
    age: 34,
    dob: '15/06/1990',
    gender: 'Male',
    nationality: 'Australian',
    phone: '0412 345 678',
    email: 'mike.thompson@herologistics.com.au',
    emergencyName: 'Jane Thompson (Wife)',
    emergencyPhone: '0411 987 654',
    address: '12 Greenfield Rd, Campbelltown NSW 2560',
    city: 'Campbelltown',
    state: 'NSW',
    postalCode: '2560',
    country: 'Australia',
    role: 'Driver',
    employmentType: 'Full Time',
    branch: 'Sydney',
    reportsTo: 'Sarah Mitchell',
    joiningDate: '12/03/2023',
    shift: 'Morning',
    category: 'Heavy Rig',
    licenceType: 'HR (Heavy Rigid)',
    licenceNo: 'NSW 12345678',
    licenceState: 'NSW',
    issueDate: '12/03/2020',
    expiryDate: '12/03/2030',
    img: 'https://i.pravatar.cc/150?img=11',
    payType: 'Daily',
    payRate: '350.00',
    bankName: 'Commonwealth Bank',
    accountNumber: '•••• 4567',
    bsb: '062-900',
    taxNumber: '123 456 789',
    superFund: 'AustralianSuper',
    preferredVehicle: 'Volvo FH16',
    preferredRoutes: 'Sydney - Melbourne',
    preferredRegions: 'East Coast',
    maxDistance: '1000',
    dangerousGoods: 'No',
    heavyVehicle: 'Yes',
    availableFrom: 'Immediately',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    preferredShift: 'Morning',
    weeklyHours: '38',
    maxHours: '45',
    restDays: '2',
    notes: 'Excellent driver. Very reliable and takes great care of the vehicles.',
    comments: 'No history of driving infractions.'
  };

  const currentDriver = driver ? { ...defaultDriver, ...driver } : defaultDriver;



  return (
    <div className="p-4 sm:p-6 min-h-screen bg-[#F8FAFC]">
      {/* Top Header / Breadcrumbs Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 text-[11px] font-medium border-b border-gray-200 pb-4">
        <div className="flex items-center text-gray-500 mb-4 sm:mb-0">
          <span className="hover:text-gray-900 cursor-pointer" onClick={onBack}>Home</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="hover:text-gray-900 cursor-pointer" onClick={onBack}>Drivers</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="hover:text-gray-900 cursor-pointer" onClick={onBack}>Drivers List</span>
          <ChevronRight size={12} className="mx-2" />
          <span className="text-gray-900 font-bold">Driver Details</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button onClick={() => alert("Hero Logistics Support Center:\n- Help Line: 1800 555 LOG\n- Email: support@herologistics.com.au\n- Online Documentation: https://docs.herologistics.com")} className="flex items-center gap-1.5 text-gray-600 hover:text-gray-950 font-semibold cursor-pointer">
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

      {/* Title Area & Actions */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 mb-1">
            {(activeTab === 'overview' || activeTab === 'performance' || activeTab === 'timeline') && '4.2 Driver Details'}
            {activeTab === 'documents' && '4.3 Driver Documents & Compliance'}
            {activeTab === 'assignments' && '4.4 Driver Assignments & Availability'}
            {activeTab === 'payroll' && '4.5 Driver Payroll'}
          </h1>
          <p className="text-gray-500 text-[10px]">View and manage driver information, documents, assignments and performance.</p>
        </div>
        <div className="flex items-center gap-2">
          {(activeTab === 'overview' || activeTab === 'performance' || activeTab === 'timeline') && (
            <button 
              onClick={onEdit}
              className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Edit2 size={12} /> Edit Driver
            </button>
          )}
          {activeTab === 'assignments' && (
            <button 
              className="px-3 py-1.5 bg-[#6B21A8] hover:bg-[#581c87] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer" 
              style={{ color: '#ffffff' }}
              onClick={() => alert('Add Assignment modal...')}
            >
              <Plus size={12} style={{ color: '#ffffff' }} /> Add Assignment
            </button>
          )}
          {activeTab === 'payroll' && (
            <button className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-bold text-gray-800 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm cursor-pointer" onClick={() => alert('Generating Payslip...')}>
              <Download size={12} /> Generate Payslip
            </button>
          )}

          <button 
            onClick={() => alert(`Opening secure messaging channel with driver ${driver?.name || 'Mike Thompson'}...`)}
            className="px-3 py-1.5 bg-white border border-purple-200 rounded-lg text-xs font-bold text-[#6B21A8] hover:bg-purple-50 flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <MessageSquare size={12} /> Message Driver
          </button>
          <button 
            onClick={() => alert("Actions Available:\n- Block Driver Profile\n- Trigger Compliance Review\n- Reset Driver Password\n- Export PDF Report")}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            More Actions <ChevronDown size={12} />
          </button>
          <div className="flex items-center gap-1 ml-2">
            <button 
              disabled={!onPrev}
              onClick={onPrev}
              className={`p-1.5 bg-white border border-gray-200 rounded text-gray-400 hover:bg-gray-50 shadow-sm ${!onPrev ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <ChevronLeft size={14} />
            </button>
            <button 
              disabled={!onNext}
              onClick={onNext}
              className={`p-1.5 bg-white border border-gray-200 rounded text-gray-400 hover:bg-gray-50 shadow-sm ${!onNext ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Top Flex Row containing Profile Card and Driver Summary Card */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        
        {/* Main Driver Profile Header Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col lg:flex-row gap-6 w-full lg:w-[68%]">
          {/* Left: Avatar & Info Grid */}
          <div className="flex-1 flex gap-5">
            <div className="relative shrink-0">
              <img src={currentDriver.img || "https://i.pravatar.cc/150?img=11"} alt={currentDriver.name} className="w-[84px] h-[84px] rounded-full object-cover border border-gray-100" />
              <div className="absolute top-1 right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-lg font-bold text-gray-900">{currentDriver.name}</h2>
                <span className="bg-green-50 text-green-700 border border-green-200 text-[10px] font-bold px-2 py-0.5 rounded-full">{currentDriver.status}</span>
              </div>
              
              <div className="grid grid-cols-[1fr_1.5fr_1fr] gap-y-3 gap-x-6 text-[11px]">
                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Employee</div>
                  <div className="font-bold text-gray-900">{currentDriver.id}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Age</div>
                  <div className="font-bold text-gray-900">{currentDriver.age}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Date of Birth</div>
                  <div className="font-bold text-gray-900">{currentDriver.dob}</div>
                </div>
                
                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">DR</div>
                  <div className="font-bold text-gray-900">{currentDriver.licenceState || 'NSW'} /990</div>
                </div>
                <div></div>
                <div></div>

                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Licence Type</div>
                  <div className="font-bold text-gray-900">{currentDriver.licenceType.split('\n')[0]}</div>
                </div>
                <div></div>
                <div>
                  <div className="font-bold text-gray-900 leading-tight">{currentDriver.address}</div>
                </div>

                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Licence No.</div>
                  <div className="font-bold text-gray-900">{currentDriver.licenceNo}</div>
                </div>
                <div>
                  <div className="font-bold text-gray-900 mt-[14px]">{currentDriver.joiningDate}</div>
                </div>
                <div></div>

                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Phone</div>
                  <div className="font-bold text-gray-900">{currentDriver.phone}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Email</div>
                  <div className="font-bold text-gray-900 truncate block max-w-[200px]" title={currentDriver.email}>{currentDriver.email}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Branch</div>
                  <div className="font-bold text-gray-900">{currentDriver.branch}</div>
                </div>

                <div></div>
                <div>
                  <div className="text-gray-500 mb-0.5 font-medium">Employment Type</div>
                  <div className="font-bold text-gray-900">{currentDriver.employmentType}</div>
                </div>
                <div></div>
              </div>
            </div>
          </div>

          {/* Right: Status & Compliance */}
          <div className="w-full lg:w-64 shrink-0 flex flex-col gap-4 border-l border-gray-100 pl-6">
            <div>
              <div className="text-[11px] text-gray-500 font-bold mb-1">Driver Status</div>
              <div className="relative w-[140px]">
                <select className="w-full appearance-none bg-white border border-green-200 text-green-700 font-bold text-[11px] py-1.5 px-3 rounded-lg focus:outline-none cursor-pointer">
                  <option>{currentDriver.status}</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-green-600" size={12} />
              </div>
            </div>
            <div>
              <div className="text-[11px] text-gray-500 font-bold mb-1.5">Overall Compliance</div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                  <Shield className="text-green-600" size={16} />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900 leading-none">100%</div>
                  <div className="text-[10px] font-bold text-green-600 mt-1">Compliant</div>
                </div>
              </div>
              <div className="text-[9px] text-gray-500 mt-2.5 font-bold">Last Updated: Today, 8:30 AM</div>
            </div>
          </div>
        </div>

        {/* Driver Summary Card */}
        {activeTab === 'payroll' ? (
          <div className="w-full lg:w-[32%] bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50">
              <h3 className="text-[11.5px] font-bold text-gray-900">Payroll Summary (July 2025)</h3>
            </div>
            
            <div className="p-4 flex-grow flex flex-col justify-between text-[10px]">
              <div className="space-y-3.5">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">Total Earnings</span>
                  <span className="font-extrabold text-gray-900">$10,850.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">Total Allowances</span>
                  <span className="font-extrabold text-gray-900">$450.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">Total Deductions</span>
                  <span className="font-extrabold text-red-600">-$280.00</span>
                </div>
                
                <div className="h-px bg-gray-150 my-1"></div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-950 font-black">Net Pay</span>
                  <span className="text-[13.5px] font-black text-green-700">$11,020.00</span>
                </div>

                <div className="h-px bg-gray-150 my-1"></div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">Pay Period</span>
                  <span className="font-bold text-gray-800">01 Jul - 15 Jul 2025</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">Payment Date</span>
                  <span className="font-bold text-gray-800">18/07/2025</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">Payment Method</span>
                  <span className="font-bold text-gray-800">Bank Transfer</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full lg:w-[32%] bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="px-4 py-3 border-b border-gray-100">
              <h3 className="text-xs font-bold text-gray-900">Driver Summary</h3>
            </div>
            <div className="p-4 flex-grow flex flex-col justify-between text-[11px]">
              <div className="space-y-3.5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5 text-gray-500 font-bold">
                    <Truck size={14} className="text-gray-400" />
                    <span className="text-gray-700">Total Loads Completed</span>
                  </div>
                  <span className="font-extrabold text-gray-900">124</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5 text-gray-500 font-bold">
                    <Clock size={14} className="text-gray-400" />
                    <span className="text-gray-700">On Time Delivery</span>
                  </div>
                  <span className="font-extrabold text-gray-900">97%</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5 text-gray-500 font-bold">
                    <MapPin size={14} className="text-gray-400" />
                    <span className="text-gray-700">Total Distance (YTD)</span>
                  </div>
                  <span className="font-extrabold text-gray-900">78,420 km</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5 text-gray-500 font-bold">
                    <AlertTriangle size={14} className="text-gray-400" />
                    <span className="text-gray-700">Incidents</span>
                  </div>
                  <span className="font-extrabold text-gray-900">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5 text-gray-500 font-bold">
                    <Activity size={14} className="text-gray-400" />
                    <span className="text-gray-700">Accidents</span>
                  </div>
                  <span className="font-extrabold text-gray-900">0</span>
                </div>
              </div>
              <button onClick={() => setActiveTab('performance')} className="text-[10px] font-bold text-[#6B21A8] hover:underline flex items-center gap-1 mt-3">View Performance <ArrowRight size={10} /></button>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-8 border-b border-gray-200 mb-6 text-[11px] font-bold">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`pb-3 border-b-2 ${activeTab === 'overview' ? 'border-[#6B21A8] text-[#6B21A8]' : 'border-transparent text-gray-500 hover:text-gray-700 cursor-pointer'}`}
        >
          Overview
        </button>
        <button 
          onClick={() => setActiveTab('documents')}
          className={`pb-3 border-b-2 ${activeTab === 'documents' ? 'border-[#6B21A8] text-[#6B21A8]' : 'border-transparent text-gray-500 hover:text-gray-700 cursor-pointer'}`}
        >
          Documents & Compliance
        </button>
        <button 
          onClick={() => setActiveTab('assignments')}
          className={`pb-3 border-b-2 ${activeTab === 'assignments' ? 'border-[#6B21A8] text-[#6B21A8]' : 'border-transparent text-gray-500 hover:text-gray-700 cursor-pointer'}`}
        >
          Assignments & Availability
        </button>
        <button 
          onClick={() => setActiveTab('performance')}
          className={`pb-3 border-b-2 ${activeTab === 'performance' ? 'border-[#6B21A8] text-[#6B21A8]' : 'border-transparent text-gray-500 hover:text-gray-700 cursor-pointer'}`}
        >
          Performance
        </button>
        <button 
          onClick={() => setActiveTab('payroll')}
          className={`pb-3 border-b-2 ${activeTab === 'payroll' ? 'border-[#6B21A8] text-[#6B21A8]' : 'border-transparent text-gray-500 hover:text-gray-700 cursor-pointer'}`}
        >
          Payroll
        </button>
        <button 
          onClick={() => setActiveTab('timeline')}
          className={`pb-3 border-b-2 ${activeTab === 'timeline' ? 'border-[#6B21A8] text-[#6B21A8]' : 'border-transparent text-gray-500 hover:text-gray-700 cursor-pointer'}`}
        >
          Activity Timeline
        </button>
      </div>

      {activeTab === 'documents' && <DriverDocumentsTab />}

      {activeTab === 'assignments' && (
        <DriverAssignmentsAvailability 
          onBack={onBack} 
          onBackToOverview={() => setActiveTab('overview')}
          onViewPayroll={() => setActiveTab('payroll')} 
          onTabChange={setActiveTab}
          isTabMode={true}
          driver={currentDriver}
        />
      )}

      {activeTab === 'payroll' && (
        <DriverPayroll 
          onBack={onBack} 
          onBackToOverview={() => setActiveTab('overview')}
          onViewAssignments={() => setActiveTab('assignments')} 
          isTabMode={true}
          driver={currentDriver}
        />
      )}

      {activeTab === 'performance' && <DriverPerformanceTab driver={currentDriver} />}

      {activeTab === 'timeline' && <DriverTimelineTab driver={currentDriver} />}

      {activeTab === 'overview' && (
        <>
          <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Column (Main Info) */}
        <div className="w-full lg:w-[68%] flex flex-col gap-4">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Personal Information */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="text-xs font-bold text-gray-900">Personal Information</h3>
                <button className="text-[9px] font-bold text-gray-600 hover:text-gray-900 flex items-center gap-1 border border-gray-200 px-2 py-0.5 rounded shadow-sm"><Plus size={10} /> Edit</button>
              </div>
              <div className="p-4 space-y-3.5 text-[11px] flex-grow">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Emergency Contact</span>
                  <span className="font-bold text-gray-900">{currentDriver.emergencyName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Emergency Phone</span>
                  <span className="font-bold text-gray-900">{currentDriver.emergencyPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Nationality</span>
                  <span className="font-bold text-gray-900">{currentDriver.nationality}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Language</span>
                  <span className="font-bold text-gray-900">English</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Driver Reference No.</span>
                  <span className="font-bold text-gray-900">{currentDriver.licenceState || 'NSW'}11234567</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Notes</span>
                  <span className="font-bold text-gray-900">{currentDriver.notes || '—'}</span>
                </div>
              </div>
            </div>

            {/* Employment Information */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="text-xs font-bold text-gray-900">Employment Information</h3>
                <button className="text-[9px] font-bold text-gray-600 hover:text-gray-900 flex items-center gap-1 border border-gray-200 px-2 py-0.5 rounded shadow-sm"><Plus size={10} /> Edit</button>
              </div>
              <div className="p-4 space-y-3.5 text-[11px] flex-grow">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Role</span>
                  <span className="font-bold text-gray-900">{currentDriver.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Reports To</span>
                  <span className="font-bold text-gray-900">{currentDriver.reportsTo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Pay Rate</span>
                  <span className="font-bold text-gray-900">${currentDriver.payRate} / {currentDriver.payType.toLowerCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Pay Type</span>
                  <span className="font-bold text-gray-900">{currentDriver.payType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Super Fund</span>
                  <span className="font-bold text-gray-900">{currentDriver.superFund}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">TFN</span>
                  <span className="font-bold text-gray-900">{currentDriver.taxNumber || '*** *** 123'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Bank Account</span>
                  <span className="font-bold text-gray-900">BSB {currentDriver.bsb || '062-900'} A/C {currentDriver.accountNumber || '•••• 4567'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Days Worked (YTD)</span>
                  <span className="font-bold text-gray-900">86 days</span>
                </div>
              </div>
            </div>

            {/* Skills & Endorsements */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="text-xs font-bold text-gray-900">Skills & Endorsements</h3>
                <button className="text-[9px] font-bold text-gray-600 hover:text-gray-900 flex items-center gap-1 border border-gray-200 px-2 py-0.5 rounded shadow-sm"><Plus size={10} /> Add / Edit</button>
              </div>
              <div className="p-4 space-y-3 text-[11px] flex-grow">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded-full border border-green-500 bg-green-50 flex items-center justify-center shrink-0"><CheckCircle2 size={10} className="text-green-500" /></div> <span className="font-bold text-gray-600">Load Restraint</span></div>
                  <span className="font-bold text-gray-900">Yes</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded-full border border-green-500 bg-green-50 flex items-center justify-center shrink-0"><CheckCircle2 size={10} className="text-green-500" /></div> <span className="font-bold text-gray-600">Forklift Licence</span></div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-900">LF123456</span>
                    <span className="text-[9px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full border border-green-200">Valid</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded-full border border-green-500 bg-green-50 flex items-center justify-center shrink-0"><CheckCircle2 size={10} className="text-green-500" /></div> <span className="font-bold text-gray-600">Dangerous Goods (DG)</span></div>
                  <span className="font-bold text-gray-900">{currentDriver.dangerousGoods || 'No'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded-full border border-green-500 bg-green-50 flex items-center justify-center shrink-0"><CheckCircle2 size={10} className="text-green-500" /></div> <span className="font-bold text-gray-600">First Aid</span></div>
                  <span className="font-bold text-gray-900">Yes</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded-full border border-green-500 bg-green-50 flex items-center justify-center shrink-0"><CheckCircle2 size={10} className="text-green-500" /></div> <span className="font-bold text-gray-600">Advanced Fatigue Management</span></div>
                  <span className="font-bold text-gray-900">Yes</span>
                </div>
              </div>
            </div>

            {/* Medical Information */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="text-xs font-bold text-gray-900">Medical Information</h3>
                <button className="text-[9px] font-bold text-gray-600 hover:text-gray-900 flex items-center gap-1 border border-gray-200 px-2 py-0.5 rounded shadow-sm"><Plus size={10} /> Edit</button>
              </div>
              <div className="p-4 space-y-4 text-[11px] flex-grow">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-medium">Medical Expiry Date</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">10/08/2025</span>
                    <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-full border border-orange-200 w-[60px] text-center">In 28 days</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Last Medical Result</span>
                  <span className="font-bold text-gray-900">Fit to Drive</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Restrictions</span>
                  <span className="font-bold text-gray-900">Corrective lenses when driving</span>
                </div>
              </div>
            </div>

            {/* Current Assignment */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="text-xs font-bold text-gray-900">Current Assignment</h3>
                <button onClick={() => setActiveTab('assignments')} className="text-[9px] font-bold text-[#6B21A8] hover:underline flex items-center gap-1 cursor-pointer">View Assignments <ArrowRight size={10} /></button>
              </div>
              <div className="p-4 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-indigo-50 text-[#4F46E5] rounded"><Truck size={12} /></div>
                    <div className="font-bold text-gray-900 text-[11px]">TRK-101 | Volvo FH 540</div>
                  </div>
                  <span className="bg-indigo-50 text-[#4F46E5] border border-indigo-200 text-[9px] font-bold px-2 py-0.5 rounded-full">Assigned</span>
                </div>
                
                <div className="mb-4">
                  <div className="text-[9px] text-gray-500 font-bold mb-1">Current Load</div>
                  <div className="flex justify-between items-center bg-[#F8FAFC] border border-gray-100 p-2 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-700 shrink-0">@</div>
                      <span className="text-[10px] font-bold text-gray-900">PO-12546 | ABC Motors - Car Transport</span>
                    </div>
                    <button onClick={() => alert('Opening Dispatch Details for Load PO-12546...')} className="text-[9px] font-bold text-[#6B21A8] hover:underline flex items-center gap-1 shrink-0 cursor-pointer">View Load <ArrowRight size={10} /></button>
                  </div>
                </div>

                <div className="flex items-center text-[10px]">
                  <div className="w-[35%]">
                    <div className="text-gray-500 font-bold mb-0.5">From</div>
                    <div className="font-bold text-gray-900">Sydney NSW</div>
                    <div className="text-gray-500 font-medium mt-0.5">15/07/2025 08:00 AM</div>
                  </div>
                  <div className="w-[35%]">
                    <div className="text-gray-500 font-bold mb-0.5">To</div>
                    <div className="font-bold text-gray-900">Brisbane QLD</div>
                    <div className="text-gray-500 font-medium mt-0.5">16/07/2025 09:00 AM</div>
                  </div>
                  <div className="w-[30%]">
                    <div className="text-gray-500 font-bold mb-0.5">Status</div>
                    <span className="bg-green-50 text-green-700 border border-green-200 text-[9px] font-bold px-2 py-0.5 rounded-full">In Progress</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="text-xs font-bold text-gray-900">- Availability</h3>
                <button className="text-[9px] font-bold text-gray-600 hover:text-gray-900 flex items-center gap-1 border border-gray-200 px-2 py-0.5 rounded shadow-sm"><Plus size={10} /> Edit</button>
              </div>
              <div className="p-4 space-y-3.5 text-[11px] flex-grow">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Next Available From</span>
                  <span className="font-bold text-gray-900">21/07/2025 08:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Available For (Days)</span>
                  <span className="font-bold text-gray-900">3 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Preferred Regions</span>
                  <span className="font-bold text-gray-900">NSW, QLD, VIC</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Unavailability</span>
                  <span className="font-bold text-gray-900">—</span>
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Right Column (Sidebar) */}
        <div className="w-full lg:w-[32%] flex flex-col gap-4">
          

          
          {/* Upcoming Expiry & Alerts */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="text-xs font-bold text-gray-900">Upcoming Expiry & Alerts</h3>
              <button onClick={() => setActiveTab('documents')} className="text-[9px] font-bold text-[#6B21A8] hover:underline flex items-center gap-1 cursor-pointer">View All <ArrowRight size={10} /></button>
            </div>
            <div className="p-4 space-y-3.5 text-[11px]">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5"><div className="w-5 h-5 rounded-full border border-orange-200 bg-orange-50 flex items-center justify-center"><IdCard size={10} className="text-orange-500"/></div> <span className="font-bold text-gray-900">Licence Expiry (HR)</span></div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-500">20/09/2026</span>
                  <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-full border border-orange-200 w-[60px] text-center">In 63 days</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5"><div className="w-5 h-5 rounded-full border border-red-200 bg-red-50 flex items-center justify-center"><Plus size={10} className="text-red-500 stroke-[3.5]"/></div> <span className="font-bold text-gray-900">Medical Expiry</span></div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-500">10/08/2025</span>
                  <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-full border border-orange-200 w-[60px] text-center">In 28 days</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5"><div className="w-5 h-5 rounded-full border border-orange-200 bg-orange-50 flex items-center justify-center"><CreditCard size={10} className="text-orange-500"/></div> <span className="font-bold text-gray-900">Driver Card Expiry</span></div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-500">12/10/2025</span>
                  <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-full border border-orange-200 w-[60px] text-center">In 91 days</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5"><div className="w-5 h-5 rounded-full border border-green-200 bg-green-50 flex items-center justify-center"><FileCheck size={10} className="text-green-600"/></div> <span className="font-bold text-gray-900">First Aid Expiry</span></div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-500">05/12/2025</span>
                  <span className="text-[9px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full border border-green-200 w-[60px] text-center">In 135 days</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5"><div className="w-5 h-5 rounded-full border border-green-200 bg-green-50 flex items-center justify-center"><FileText size={10} className="text-green-600"/></div> <span className="font-bold text-gray-900">Fatigue Certificate</span></div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-500">15/02/2026</span>
                  <span className="text-[9px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full border border-green-200 w-[60px] text-center">In 207 days</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="border border-purple-100 rounded-xl overflow-hidden bg-white shadow-sm">
            <div className="bg-[#FAF5FF] px-4 py-3 flex items-center gap-2 border-b border-purple-100">
              <div className="text-[#6B21A8]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
              </div>
              <h3 className="text-xs font-bold text-[#4C1D95]">AI Insights</h3>
              <span className="bg-[#6B21A8] text-white text-[8px] font-bold px-1.5 py-0.5 rounded ml-1" style={{ color: '#ffffff' }}>BETA</span>
            </div>
            <div className="p-4 flex flex-col gap-4">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-green-50 border border-green-100 flex items-center justify-center shrink-0"><AlertTriangle size={12} className="text-green-600"/></div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-900">Performance Insight</h4>
                  <p className="text-[9px] text-gray-500 mt-0.5 leading-relaxed font-medium">Mike has 97% on-time delivery. Keep up the excellent work!</p>
                </div>
              </div>
              
              <div className="h-px bg-gray-100 ml-9"></div>
              
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-green-50 border border-green-100 flex items-center justify-center shrink-0"><Truck size={12} className="text-green-600"/></div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-900">Suggested Next Loads</h4>
                  <p className="text-[9px] text-gray-500 mt-0.5 leading-relaxed font-medium">AI suggests 2 loads suitable for Mike based on location and availability.</p>
                  <button onClick={() => alert("Suggested Next Loads for Mike Thompson:\n1. Load LD-34522: Sydney NSW to Wollongong NSW (Starts Tomorrow)\n2. Load LD-34538: Wollongong NSW to Newcastle NSW (Starts Jul 16)")} className="text-[9px] font-bold text-[#6B21A8] hover:underline flex items-center gap-1 mt-1.5 cursor-pointer">View Suggestions <ArrowRight size={10} /></button>
                </div>
              </div>
              
              <div className="h-px bg-gray-100 ml-9"></div>
              
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-green-50 border border-green-100 flex items-center justify-center shrink-0"><CheckCircle2 size={12} className="text-green-600"/></div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-900">Risk Check</h4>
                  <p className="text-[9px] text-gray-500 mt-0.5 leading-relaxed font-medium">No risks detected. Driver is compliant and ready for assignments.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="text-xs font-bold text-gray-900">Notes</h3>
              <button onClick={() => alert('Opening dispatcher note logging dialog...')} className="text-[9px] font-bold text-[#6B21A8] hover:underline flex items-center gap-1 cursor-pointer"><Plus size={10} /> Add Note</button>
            </div>
            <div className="p-4">
              <div className="bg-[#F8FAFC] border border-gray-100 rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-800 text-white flex items-center justify-center text-[9px] font-bold shrink-0">SM</div>
                    <div>
                      <div className="text-[10px] font-bold text-gray-900 flex items-center gap-1">Sarah Mitchell <span className="bg-indigo-50 text-indigo-600 text-[8px] px-1 py-0.5 rounded border border-indigo-100 font-bold ml-1">Internal</span></div>
                    </div>
                  </div>
                  <div className="text-[8px] text-gray-400 font-bold mt-0.5">10/07/2026 09:15 AM</div>
                </div>
                <p className="text-[10px] text-gray-700 leading-relaxed ml-8 font-medium">Excellent driver. Very reliable and takes great care of the vehicles.</p>
              </div>
              <button onClick={() => setActiveTab('timeline')} className="text-[9px] font-bold text-[#6B21A8] hover:underline flex items-center gap-1 mt-3 cursor-pointer">View All Notes <ArrowRight size={10} /></button>
            </div>
          </div>

        </div>
      </div>

      {/* Developer Notes */}
      <div className="mt-8 bg-[#FAF5FF] border border-[#E9D5FF] rounded-xl p-5 text-indigo-900 shadow-sm">
        <h3 className="text-[11px] font-bold mb-4 text-[#6B21A8]">Developer Notes – Driver Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[10px] leading-relaxed">
          <div>
            <h4 className="font-bold flex items-center gap-1.5 mb-2 text-[#4C1D95]"><User size={12} /> Purpose</h4>
            <p className="font-medium">This page displays the complete driver profile including personal details, compliance, assignments, performance and activity.</p>
          </div>
          <div>
            <h4 className="font-bold flex items-center gap-1.5 mb-2 text-[#4C1D95]"><FileCheck size={12} /> Key Features</h4>
            <ul className="list-disc pl-3 font-medium space-y-0.5">
              <li>Driver profile and status</li>
              <li>Compliance and expiry tracking</li>
              <li>Current assignment and availability</li>
              <li>Documents, performance and payroll access</li>
              <li>AI insights (if enabled)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold flex items-center gap-1.5 mb-2 text-[#4C1D95]"><Shield size={12} /> Business Rules</h4>
            <ul className="list-disc pl-3 font-medium space-y-0.5">
              <li>Drivers belong to a specific company and branch.</li>
              <li>Compliance score is calculated from all required documents.</li>
              <li>Expiring Soon = within next 30 days.</li>
              <li>Overall Compliance is shown as a percentage.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold flex items-center gap-1.5 mb-2 text-[#4C1D95]"><Lock size={12} /> Permissions</h4>
            <ul className="list-disc pl-3 font-medium space-y-0.5">
              <li>View Driver Details: Dispatch, Admin, Accounts</li>
              <li>Edit Driver: Admin, Super Admin</li>
              <li>Delete Driver: Super Admin only</li>
              <li>Sensitive info (licence, dob, medical) restricted</li>
            </ul>
          </div>
        </div>
      </div>
      </>
      )}

      <div className="mt-4 flex justify-between text-[9px] text-gray-500 font-bold pb-4">
        <div>All times shown in your local time (AEST)</div>
        <div className="flex items-center gap-1">Data auto-refreshes every 5 minutes <Clock size={10} /></div>
      </div>

    </div>
  );
};

export default DriverDetailsDashboard;
