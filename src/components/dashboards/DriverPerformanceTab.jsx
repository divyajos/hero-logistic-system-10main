import React from 'react';
import {
  Award, TrendingUp, Clock, MapPin, Truck, Shield, Star, AlertTriangle,
  Calendar, Activity, Download, Printer, Share2, ChevronRight
} from 'lucide-react';

const DriverPerformanceTab = ({ driver }) => {
  // Mock Data
  const summaryCards = [
    { label: 'Overall Performance', value: '96/100', change: '+2.4% vs last month', icon: Award, color: 'text-purple-600 bg-purple-50 border-purple-100' },
    { label: 'On-Time Delivery', value: '97.2%', change: '+0.8% vs last month', icon: Clock, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    { label: 'Loads Completed', value: '124', change: 'On track (target 130)', icon: Truck, color: 'text-green-600 bg-green-50 border-green-100' },
    { label: 'Safety Score', value: '98/100', change: 'Zero critical events', icon: Shield, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { label: 'Customer Rating', value: '4.92/5.0', change: '48 ratings received', icon: Star, color: 'text-amber-500 bg-amber-50 border-amber-100' },
    { label: 'Compliance Score', value: '100%', change: 'Fully Compliant', icon: Shield, color: 'text-teal-600 bg-teal-50 border-teal-100' }
  ];

  const kpiCards = [
    { label: 'Total Trips', value: '156', icon: Activity },
    { label: 'Total Distance', value: '78,420 km', icon: MapPin },
    { label: 'Fuel Efficiency', value: '2.4 km/L', icon: TrendingUp },
    { label: 'Avg Delivery Time', value: '4.2 hrs', icon: Clock },
    { label: 'Incidents Reported', value: '0', icon: AlertTriangle, valColor: 'text-green-600' },
    { label: 'Successful Deliveries', value: '154', icon: Award, valColor: 'text-indigo-600' }
  ];

  const driverStats = [
    { label: 'Completed Loads', value: 124, percentage: 96.8 },
    { label: 'Cancelled Loads', value: 1, percentage: 0.8 },
    { label: 'Delayed Loads', value: 3, percentage: 2.4 },
    { label: 'Average Hours Worked', value: '38h/week', percentage: 95 },
    { label: 'Working Days', value: '22 days', percentage: 73.3 },
    { label: 'Rest Days', value: '8 days', percentage: 26.7 }
  ];

  const breakdownMetrics = [
    { label: 'Delivery Performance (On-time & routing)', percentage: 97.2, color: 'bg-blue-600' },
    { label: 'Safety Performance (Speeding & hard braking)', percentage: 98.0, color: 'bg-green-600' },
    { label: 'Attendance & Schedule Adherence', percentage: 95.0, color: 'bg-purple-600' },
    { label: 'Regulatory & Document Compliance', percentage: 100.0, color: 'bg-teal-600' },
    { label: 'Vehicle Handling & Idle Time', percentage: 92.5, color: 'bg-amber-500' }
  ];

  const achievements = [
    { title: 'Safe Driver Badge', desc: 'Zero safety alerts or speeding events in the last 90 days.', icon: Shield, badgeColor: 'bg-green-50 text-green-700 border-green-200' },
    { title: 'On-Time Champion', desc: 'Maintained an on-time delivery rate above 95% for 3 consecutive months.', icon: Clock, badgeColor: 'bg-blue-50 text-blue-700 border-blue-200' },
    { title: 'High Performer', desc: 'Completed more than 100 successful loads in a single calendar year.', icon: Award, badgeColor: 'bg-purple-50 text-purple-700 border-purple-200' },
    { title: 'Zero Accidents', desc: 'Maintained a clean safety sheet for this entire calendar year.', icon: Activity, badgeColor: 'bg-teal-50 text-teal-700 border-teal-200' },
    { title: 'Excellent Attendance', desc: 'Zero unscheduled leaves or absences in the last 6 months.', icon: Calendar, badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200' }
  ];

  const recentLogs = [
    { date: '08/07/2026', assignment: 'LD-34412 (HR Heavy Rigid)', route: 'Sydney NSW ➔ Canberra ACT', score: '96/100', status: 'Completed', remarks: 'Smooth vehicle handling recorded.' },
    { date: '05/07/2026', assignment: 'LD-34301 (HR Heavy Rigid)', route: 'Goulburn NSW ➔ Sydney NSW', score: '97/100', status: 'Completed', remarks: 'Zero driving incidents, customer gave 5 stars.' },
    { date: '02/07/2026', assignment: 'LD-34288 (HR Heavy Rigid)', route: 'Sydney NSW Local Route', score: '94/100', status: 'Completed', remarks: 'Delayed by 15 mins due to road construction.' }
  ];



  const handleExportCSV = () => {
    const csvRows = [
      ["Parameter", "Value"],
      ["Driver ID", driver?.id || "DRV001"],
      ["Driver Name", driver?.name || "Mike Thompson"],
      ["Overall Score", "96/100"],
      ["On-Time Delivery", "97.2%"],
      ["Loads Completed", "124"],
      ["Safety Score", "98/100"],
      ["Customer Rating", "4.92/5.0"],
      ["Compliance Score", "100%"],
      [],
      ["Date", "Assignment", "Route", "Score", "Status", "Remarks"],
      ...recentLogs.map(log => [
        log.date,
        log.assignment,
        log.route,
        log.score,
        log.status,
        log.remarks
      ])
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + csvRows.map(e => e.map(val => `"${val}"`).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${(driver?.name || "Mike_Thompson").replace(/\s+/g, '_')}_Performance_Data.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadTextReport = () => {
    const reportText = `==================================================
HERO LOGISTICS OPERATING SYSTEM — PERFORMANCE REPORT
==================================================
Date Generated: ${new Date().toLocaleDateString()}
Driver Profile:
- Name: ${driver?.name || "Mike Thompson"}
- Employee ID: ${driver?.id || "DRV001"}
- Status: ${driver?.status || "On Duty"}

--------------------------------------------------
PERFORMANCE KEY METRICS
--------------------------------------------------
- Overall Performance Score: 96/100 (Excellent)
- On-Time Delivery %: 97.2%
- Loads Completed: 124 Runs
- Safety Score: 98/100
- Customer Rating: 4.92 / 5.0 stars
- Compliance Score: 100% (Fully Compliant)

--------------------------------------------------
RECENT DRIVING LOG DETAILS
--------------------------------------------------
${recentLogs.map((log, idx) => `${idx + 1}. Date: ${log.date}
   Run ID: ${log.assignment}
   Route: ${log.route}
   Score: ${log.score}
   Status: ${log.status}
   Remarks: ${log.remarks}`).join("\n\n")}

==================================================
END OF REPORT — SECURITY VERIFIED BY AUDITOR MODULE
==================================================`;

    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${(driver?.name || "Mike_Thompson").replace(/\s+/g, '_')}_Performance_Report.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      
      {/* Action Buttons Header */}
      <div className="flex justify-between items-center bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-xs">
        <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">Performance Analytics</span>
        <div className="flex gap-2">
          <button 
            onClick={handleExportCSV}
            className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Share2 size={12} /> Export Performance
          </button>
          <button 
            onClick={handleDownloadTextReport}
            className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Download size={12} /> Download Report
          </button>
          <button 
            onClick={() => window.print()}
            className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Printer size={12} /> Print Report
          </button>
        </div>
      </div>

      {/* Performance Summary Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {summaryCards.map((card, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[9.5px] font-extrabold text-gray-500 leading-tight block uppercase">{card.label}</span>
              <div className={`p-1.5 rounded-lg border ${card.color.split(' ').slice(1).join(' ')} shrink-0`}>
                <card.icon className={card.color.split(' ')[0]} size={12} />
              </div>
            </div>
            <div>
              <span className="text-[17px] font-black text-gray-900 block leading-tight">{card.value}</span>
              <span className="text-[8.5px] font-extrabold text-gray-400 mt-1 block">{card.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts & Breakdown Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Monthly Performance Trend Chart */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm lg:col-span-2 flex flex-col justify-between">
          <div className="border-b border-gray-150 pb-3 mb-4 flex justify-between items-center">
            <h3 className="text-[11.5px] font-bold text-gray-900">Monthly Performance Trend</h3>
            <span className="text-[9px] font-extrabold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-md px-2 py-0.5">YTD - 2026</span>
          </div>

          <div className="relative w-full h-44 mt-2">
            {/* Custom Responsive SVG Chart */}
            <svg viewBox="0 0 500 160" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#A855F7" stopOpacity="0.00" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="40" y1="60" x2="480" y2="60" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="40" y1="100" x2="480" y2="100" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="40" y1="140" x2="480" y2="140" stroke="#E2E8F0" strokeWidth="1" />

              {/* Area Under Line */}
              <path
                d="M40,140 L40,108 L113,92 L186,100 L259,80 L332,84 L405,72 L478,76 L478,140 Z"
                fill="url(#areaGradient)"
              />

              {/* Trend Line */}
              <path
                d="M40,108 L113,92 L186,100 L259,80 L332,84 L405,72 L478,76"
                fill="none"
                stroke="#6B21A8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data Point Circles */}
              <circle cx="40" cy="108" r="4.5" fill="#FFFFFF" stroke="#6B21A8" strokeWidth="2.5" />
              <circle cx="113" cy="92" r="4.5" fill="#FFFFFF" stroke="#6B21A8" strokeWidth="2.5" />
              <circle cx="186" cy="100" r="4.5" fill="#FFFFFF" stroke="#6B21A8" strokeWidth="2.5" />
              <circle cx="259" cy="80" r="4.5" fill="#FFFFFF" stroke="#6B21A8" strokeWidth="2.5" />
              <circle cx="332" cy="84" r="4.5" fill="#FFFFFF" stroke="#6B21A8" strokeWidth="2.5" />
              <circle cx="405" cy="72" r="4.5" fill="#FFFFFF" stroke="#6B21A8" strokeWidth="2.5" />
              <circle cx="478" cy="76" r="4.5" fill="#FFFFFF" stroke="#6B21A8" strokeWidth="2.5" />
            </svg>

            {/* X-Axis labels */}
            <div className="flex justify-between items-center text-[9px] text-gray-400 font-extrabold px-9 mt-1">
              <span>Jan (88%)</span>
              <span>Feb (92%)</span>
              <span>Mar (90%)</span>
              <span>Apr (95%)</span>
              <span>May (94%)</span>
              <span>Jun (97%)</span>
              <span>Jul (96%)</span>
            </div>
          </div>
        </div>

        {/* Performance Breakdown */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div className="border-b border-gray-150 pb-3 mb-4">
            <h3 className="text-[11.5px] font-bold text-gray-900">Performance Breakdown</h3>
          </div>
          
          <div className="space-y-4 flex-grow flex flex-col justify-center">
            {breakdownMetrics.map((metric, i) => (
              <div key={i} className="text-[10px]">
                <div className="flex justify-between items-center font-bold text-gray-700 mb-1">
                  <span>{metric.label}</span>
                  <span className="text-gray-900 font-extrabold">{metric.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${metric.color}`} style={{ width: `${metric.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {kpiCards.map((kpi, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
              <kpi.icon className="text-gray-400" size={14} />
            </div>
            <div>
              <span className="text-[9px] font-extrabold text-gray-400 block uppercase leading-tight">{kpi.label}</span>
              <span className={`text-[12px] font-black block mt-0.5 ${kpi.valColor || 'text-gray-900'}`}>{kpi.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Statistics & Achievements Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Driver Statistics */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div className="border-b border-gray-150 pb-3 mb-3">
            <h3 className="text-[11.5px] font-bold text-gray-900">Driver Activity Statistics</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4 my-2">
            {driverStats.map((stat, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex flex-col justify-between">
                <span className="text-[9.5px] font-extrabold text-gray-500 uppercase">{stat.label}</span>
                <div className="flex justify-between items-baseline mt-2">
                  <span className="text-[15px] font-black text-gray-900">{stat.value}</span>
                  {typeof stat.percentage === 'number' && (
                    <span className="text-[8.5px] font-extrabold text-gray-400">{stat.percentage}%</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Badges */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm lg:col-span-2 flex flex-col justify-between">
          <div className="border-b border-gray-150 pb-3 mb-4">
            <h3 className="text-[11.5px] font-bold text-gray-900">Driver Accomplishments & Achievements</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((ach, i) => (
              <div key={i} className="flex gap-3 bg-white border border-gray-150 rounded-xl p-3 shadow-xs">
                <div className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${ach.badgeColor}`}>
                  <ach.icon size={16} />
                </div>
                <div>
                  <h4 className="text-[10.5px] font-black text-gray-900 leading-snug">{ach.title}</h4>
                  <p className="text-[9px] text-gray-500 font-medium leading-relaxed mt-0.5">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Performance History Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
          <h3 className="text-[11.5px] font-bold text-gray-900">Performance Evaluation Log</h3>
          <span className="text-[9px] text-gray-400 font-extrabold">Showing last 5 completed routes</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[10px] text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-150 font-bold text-gray-500 uppercase">
                <th className="px-5 py-3 font-extrabold w-24">Date</th>
                <th className="px-5 py-3 font-extrabold w-44">Assignment</th>
                <th className="px-5 py-3 font-extrabold">Route</th>
                <th className="px-5 py-3 font-extrabold text-center w-24">Evaluation</th>
                <th className="px-5 py-3 font-extrabold text-center w-28">Status</th>
                <th className="px-5 py-3 font-extrabold">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
              {recentLogs.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-3 font-extrabold text-gray-900">{row.date}</td>
                  <td className="px-5 py-3 font-bold text-indigo-600 hover:underline cursor-pointer">{row.assignment}</td>
                  <td className="px-5 py-3 font-bold text-gray-900">{row.route}</td>
                  <td className="px-5 py-3 font-extrabold text-center text-gray-900">{row.score}</td>
                  <td className="px-5 py-3 text-center">
                    <span className="px-2.5 py-0.5 rounded-full text-[8.5px] font-bold border bg-green-50 text-green-700 border-green-200">
                      {row.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-gray-500 text-[9.5px] font-semibold">{row.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default DriverPerformanceTab;
