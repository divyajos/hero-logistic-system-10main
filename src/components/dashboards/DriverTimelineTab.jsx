import React, { useState, useMemo } from 'react';
import {
  Calendar, Search, Printer, Share2, Filter, User, Clock,
  FileText, CheckCircle2, AlertTriangle, CreditCard, Shield, Truck
} from 'lucide-react';

const DriverTimelineTab = ({ driver }) => {
  // Filters & State
  const [selectedSubFilter, setSelectedSubFilter] = useState('All Activities');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Mock Timeline Data
  const timelineEvents = [
    {
      id: 1,
      date: '2026-07-13',
      dateStr: 'Today',
      time: '06:00 PM',
      title: 'Compliance Updated',
      desc: 'Medical Certificate verification completed successfully.',
      performedBy: 'Compliance Automated Auditor',
      type: 'Compliance',
      status: 'Verified',
      statusColor: 'bg-green-50 text-green-700 border-green-200',
      icon: Shield,
      iconColor: 'text-green-600 bg-green-50 border-green-200'
    },
    {
      id: 2,
      date: '2026-07-13',
      dateStr: 'Today',
      time: '05:15 PM',
      title: 'Vehicle Returned',
      desc: 'Returned vehicle Volvo FH16 (VH-8930) after shift completion. Post-trip inspection checks passed.',
      performedBy: 'Mike Thompson (Driver)',
      type: 'Assignments',
      status: 'Success',
      statusColor: 'bg-blue-50 text-blue-700 border-blue-200',
      icon: Truck,
      iconColor: 'text-blue-600 bg-blue-50 border-blue-200'
    },
    {
      id: 3,
      date: '2026-07-13',
      dateStr: 'Today',
      time: '08:35 AM',
      title: 'Vehicle Assigned',
      desc: 'Assigned vehicle Volvo FH16 (VH-8930) for current route.',
      performedBy: 'Fleet Manager',
      type: 'Assignments',
      status: 'Active',
      statusColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      icon: Truck,
      iconColor: 'text-indigo-600 bg-indigo-50 border-indigo-200'
    },
    {
      id: 4,
      date: '2026-07-13',
      dateStr: 'Today',
      time: '08:30 AM',
      title: 'Status Changed',
      desc: 'Duty status updated to "On Duty". Location: Sydney Branch.',
      performedBy: 'Sarah Mitchell (HR)',
      type: 'Status Changes',
      status: 'Updated',
      statusColor: 'bg-purple-50 text-purple-700 border-purple-200',
      icon: Clock,
      iconColor: 'text-purple-600 bg-purple-50 border-purple-200'
    },
    {
      id: 5,
      date: '2026-07-10',
      dateStr: '10/07/2026',
      time: '10:30 AM',
      title: 'Leave Requested',
      desc: 'Requested annual leave for 10-15 August 2026. Pending operational approval.',
      performedBy: 'Mike Thompson (Driver)',
      type: 'Leave',
      status: 'Pending',
      statusColor: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      icon: Calendar,
      iconColor: 'text-yellow-600 bg-yellow-50 border-yellow-200'
    },
    {
      id: 6,
      date: '2026-07-08',
      dateStr: '08/07/2026',
      time: '08:00 AM',
      title: 'Payroll Generated',
      desc: 'Pay slip check generated for pay period 01 Jul - 15 Jul 2026.',
      performedBy: 'Automated Payroll System',
      type: 'Payroll',
      status: 'Processed',
      statusColor: 'bg-teal-50 text-teal-700 border-teal-200',
      icon: CreditCard,
      iconColor: 'text-teal-600 bg-teal-50 border-teal-200'
    },
    {
      id: 7,
      date: '2026-07-02',
      dateStr: '02/07/2026',
      time: '04:30 PM',
      title: 'Assignment Completed',
      desc: 'Delivered load assignment LD-34288 to Sydney NSW Local Route.',
      performedBy: 'Mike Thompson (Driver)',
      type: 'Assignments',
      status: 'Delivered',
      statusColor: 'bg-green-50 text-green-700 border-green-200',
      icon: Truck,
      iconColor: 'text-green-600 bg-green-50 border-green-200'
    },
    {
      id: 8,
      date: '2026-07-02',
      dateStr: '02/07/2026',
      time: '06:00 AM',
      title: 'Assignment Started',
      desc: 'Began transit for load assignment LD-34288.',
      performedBy: 'Mike Thompson (Driver)',
      type: 'Assignments',
      status: 'In Transit',
      statusColor: 'bg-blue-50 text-blue-700 border-blue-200',
      icon: Truck,
      iconColor: 'text-blue-600 bg-blue-50 border-blue-200'
    },
    {
      id: 9,
      date: '2026-07-01',
      dateStr: '01/07/2026',
      time: '08:15 AM',
      title: 'Assignment Accepted',
      desc: 'Accepted load assignment LD-34288.',
      performedBy: 'Mike Thompson (Driver)',
      type: 'Assignments',
      status: 'Accepted',
      statusColor: 'bg-green-50 text-green-700 border-green-200',
      icon: Truck,
      iconColor: 'text-green-600 bg-green-50 border-green-200'
    },
    {
      id: 10,
      date: '2026-06-25',
      dateStr: '25/06/2026',
      time: '02:30 PM',
      title: 'Licence Verified',
      desc: 'Licence state NSW checked and verified with transport authority.',
      performedBy: 'John Doe (Compliance Officer)',
      type: 'Compliance',
      status: 'Verified',
      statusColor: 'bg-green-50 text-green-700 border-green-200',
      icon: Shield,
      iconColor: 'text-green-600 bg-green-50 border-green-200'
    },
    {
      id: 11,
      date: '2026-06-24',
      dateStr: '24/06/2026',
      time: '11:15 AM',
      title: 'Documents Uploaded',
      desc: 'HR Licence (Heavy Rigid) uploaded to driver profile.',
      performedBy: 'System',
      type: 'Documents',
      status: 'Uploaded',
      statusColor: 'bg-blue-50 text-blue-700 border-blue-200',
      dateStr: '25 June 2026',
      time: '07:30 AM',
      title: 'Driver Status Changed',
      desc: 'Updated active duty status from "Off Duty" to "On Duty" upon return from scheduled rest break.',
      performedBy: 'John Doe (Dispatcher)',
      type: 'Status Changes',
      status: 'Updated',
      statusColor: 'bg-blue-50 text-blue-700 border-blue-200',
      icon: User,
      iconColor: 'text-blue-600 bg-blue-50 border-blue-200'
    }
  ];

  // Sub filters options mapped from data
  const subFilters = [
    'All Activities',
    'Assignments',
    'Safety',
    'Documents',
    'Payroll',
    'Compliance',
    'Leave',
    'Status Changes'
  ];

  // Filtered Events
  const filteredEvents = useMemo(() => {
    return timelineEvents.filter(ev => {
      // 1. Sub filter match
      if (selectedSubFilter !== 'All Activities' && ev.type !== selectedSubFilter) {
        return false;
      }
      // 2. Query search match
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesQuery = 
          ev.title.toLowerCase().includes(query) ||
          ev.desc.toLowerCase().includes(query) ||
          ev.performedBy.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }
      // 3. Date range match
      if (dateFrom !== '') {
        if (ev.date < dateFrom) return false;
      }
      if (dateTo !== '') {
        if (ev.date > dateTo) return false;
      }
      return true;
    });
  }, [selectedSubFilter, searchQuery, dateFrom, dateTo]);

  const handleExportCSV = () => {
    const csvRows = [
      ["Date", "Time", "Event Title", "Description", "Performed By", "Type", "Status"],
      ...filteredEvents.map(evt => [
        evt.date,
        evt.time,
        evt.title,
        evt.desc,
        evt.performedBy,
        evt.type,
        evt.status
      ])
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + csvRows.map(e => e.map(val => `"${val}"`).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${(driver?.name || "Mike_Thompson").replace(/\s+/g, '_')}_Activity_Timeline.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Actions and Filters Panel */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
        
        {/* Top Header Actions row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#FAF5FF] border border-[#E9D5FF] text-[#6B21A8] rounded-lg shrink-0">
              <Calendar size={14} />
            </span>
            <div>
              <h3 className="text-[11.5px] font-bold text-gray-900 leading-snug">Driver Audit Trail & History</h3>
              <p className="text-[9px] text-gray-400 font-bold">Comprehensive activity logs for {driver?.id || 'DRV001'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <button 
              onClick={handleExportCSV}
              className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Share2 size={12} /> Export Timeline
            </button>
            <button 
              onClick={() => window.print()}
              className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Printer size={12} /> Print Timeline
            </button>
          </div>
        </div>

        {/* Filters and search row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          
          {/* Keyword Search */}
          <div className="md:col-span-2">
            <span className="text-[9.5px] text-gray-500 font-extrabold block mb-1.5 uppercase">Search Activity</span>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by keyword (e.g. Licence, Volvo, Started...)"
                className="w-full pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-300 text-gray-800 text-[10.5px] font-bold rounded-lg focus:outline-none focus:bg-white focus:border-indigo-500 shadow-xs"
              />
            </div>
          </div>

          {/* Date range inputs */}
          <div>
            <span className="text-[9.5px] text-gray-500 font-extrabold block mb-1.5 uppercase">From Date</span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3 py-1 bg-gray-50 border border-gray-300 text-gray-800 text-[10.5px] font-bold rounded-lg focus:outline-none focus:bg-white focus:border-indigo-500 shadow-xs"
            />
          </div>

          <div>
            <span className="text-[9.5px] text-gray-500 font-extrabold block mb-1.5 uppercase">To Date</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3 py-1 bg-gray-50 border border-gray-300 text-gray-800 text-[10.5px] font-bold rounded-lg focus:outline-none focus:bg-white focus:border-indigo-500 shadow-xs"
            />
          </div>

        </div>

      </div>

      {/* Horizontal Sub-filters Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-150 pb-2">
        {subFilters.map((sub, i) => (
          <button
            key={i}
            onClick={() => setSelectedSubFilter(sub)}
            className={`px-3 py-1.5 text-[9.5px] font-bold border rounded-lg transition-colors duration-150 cursor-pointer ${
              selectedSubFilter === sub 
                ? 'bg-[#6B21A8] text-white border-[#6B21A8] shadow-xs' 
                : 'bg-white text-gray-600 border-gray-250 hover:bg-gray-50'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Vertical Timeline Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12">
            <AlertTriangle className="mx-auto text-gray-400 mb-2" size={32} />
            <p className="text-[11px] font-bold text-gray-900">No matching activities found</p>
            <p className="text-[9px] text-gray-500 mt-1">Try clearing your search query or filters.</p>
          </div>
        ) : (
          <div className="relative pl-6 border-l-2 border-gray-100 space-y-8">
            {filteredEvents.map((ev, idx) => (
              <div key={ev.id} className="relative group">
                
                {/* Timeline Icon Marker */}
                <div className={`absolute -left-[37px] top-0 w-8 h-8 rounded-full border-2 border-white flex items-center justify-center shadow-xs shrink-0 ${ev.iconColor}`}>
                  <ev.icon size={12} />
                </div>

                {/* Timeline Card Content */}
                <div className="bg-white border border-gray-200 hover:border-indigo-200 rounded-xl p-4 shadow-xs transition-colors">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11.5px] font-black text-gray-900">{ev.title}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold border ${ev.statusColor}`}>
                        {ev.status}
                      </span>
                      <span className="bg-gray-100 text-gray-600 text-[8px] font-bold px-1.5 py-0.5 rounded border border-gray-200">
                        {ev.type}
                      </span>
                    </div>
                    
                    {/* Timestamp */}
                    <div className="flex items-center gap-1.5 text-gray-400 text-[9px] font-bold">
                      <Clock size={10} />
                      <span>{ev.dateStr} at {ev.time}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-600 font-medium leading-relaxed mb-3">
                    {ev.desc}
                  </p>

                  <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between text-[9px] font-bold">
                    <div className="flex items-center gap-1.5 text-gray-500">
                      <User size={10} className="text-gray-400" />
                      <span>Performed by: <span className="text-gray-800 font-extrabold">{ev.performedBy}</span></span>
                    </div>
                    
                    <span className="text-gray-400">ID: #{1000 + ev.id}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default DriverTimelineTab;
