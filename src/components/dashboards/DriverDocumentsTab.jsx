import React from 'react';
import { 
  Download, MoreHorizontal, FileText, CheckCircle2, AlertTriangle, 
  ChevronLeft, ChevronRight, FileBadge, ClipboardList, ShieldAlert, Sparkles
} from 'lucide-react';

const DriverDocumentsTab = () => {
  const documents = [
    { type: 'Driver Licence (HR)', num: 'LPI1234567', issue: '12/03/2018', exp: '12/03/2028', status: 'Valid', days: '884 days', color: 'blue', icon: FileBadge },
    { type: 'Driver Licence (MR)', num: 'MR1122334', issue: '10/04/2016', exp: '10/04/2026', status: 'Valid', days: '235 days', color: 'blue', icon: FileBadge },
    { type: 'Medical Certificate', num: 'MED-567890', issue: '10/08/2024', exp: '10/08/2025', status: 'Expiring Soon', days: '28 days', color: 'orange', icon: ClipboardList },
    { type: 'First Aid Certificate', num: 'FA-334455', issue: '05/12/2024', exp: '05/12/2025', status: 'Valid', days: '113 days', color: 'green', icon: FileText },
    { type: 'Dangerous Goods (DG)', num: 'DG-778899', issue: '02/02/2024', exp: '02/02/2026', status: 'Valid', days: '145 days', color: 'orange', icon: FileText },
    { type: 'Fatigue Management Cert.', num: 'FM-445566', issue: '15/02/2024', exp: '15/02/2026', status: 'Valid', days: '158 days', color: 'green', icon: CheckCircle2 },
    { type: 'Working With Children', num: 'WWC-889900', issue: '01/07/2023', exp: '01/07/2026', status: 'Valid', days: '311 days', color: 'blue', icon: FileText },
    { type: 'Forklift Licence', num: 'FL-125678', issue: '20/01/2024', exp: '20/01/2026', status: 'Valid', days: '133 days', color: 'blue', icon: FileText },
    { type: 'Heavy Vehicle Accreditation', num: 'HVA-223344', issue: '18/03/2024', exp: '18/03/2026', status: 'Valid', days: '169 days', color: 'blue', icon: CheckCircle2 },
    { type: 'Chain of Responsibility', num: 'COR-556677', issue: '01/06/2024', exp: '01/06/2026', status: 'Valid', days: '244 days', color: 'blue', icon: CheckCircle2 },
    { type: 'Road Ranger Accreditation', num: 'RR-998877', issue: '01/09/2023', exp: '01/09/2025', status: 'Expired', days: 'Expired', color: 'red', icon: ShieldAlert },
    { type: 'Blue Card (QLD)', num: 'BC-667788', issue: '30/11/2023', exp: '10/11/2026', status: 'Valid', days: '308 days', color: 'green', icon: FileText },
  ];

  const getStatusBadge = (status) => {
    if (status === 'Valid') return <span className="text-[#10B981] bg-[#D1FAE5] px-2 py-0.5 rounded text-[10px] font-bold">Valid</span>;
    if (status === 'Expiring Soon') return <span className="text-[#F59E0B] bg-[#FEF3C7] px-2 py-0.5 rounded text-[10px] font-bold">Expiring Soon</span>;
    return <span className="text-[#EF4444] bg-[#FEE2E2] px-2 py-0.5 rounded text-[10px] font-bold">Expired</span>;
  };

  const getDaysClass = (status) => {
    if (status === 'Valid') return 'text-[#10B981]';
    if (status === 'Expiring Soon') return 'text-[#F59E0B]';
    return 'text-[#EF4444]';
  };

  const getIconColorClass = (color) => {
    if (color === 'blue') return 'text-[#3B82F6]';
    if (color === 'orange') return 'text-[#F59E0B]';
    if (color === 'green') return 'text-[#10B981]';
    return 'text-[#EF4444]';
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Column - Documents Table */}
      <div className="w-full lg:w-[68%]">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
          {/* Inner Tabs */}
          <div className="flex px-6 pt-4 gap-6 border-b border-gray-200 text-[11px] font-bold">
            <button className="pb-3 border-b-2 border-[#6B21A8] text-[#6B21A8]">All Documents</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700">Licences</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700">Medical</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700">Certifications</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700">Training</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700">Insurances</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700">Other</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-white border-b border-gray-100 text-gray-900 font-bold">
                <tr>
                  <th className="py-4 px-6">Document Type</th>
                  <th className="py-4 px-2">Document Number</th>
                  <th className="py-4 px-2">Issue Date</th>
                  <th className="py-4 px-2">Expiry Date</th>
                  <th className="py-4 px-2">Status</th>
                  <th className="py-4 px-2">Days Left</th>
                  <th className="py-4 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-900 divide-y divide-gray-50">
                {documents.map((doc, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-3 font-medium">
                        <doc.icon size={14} className={getIconColorClass(doc.color)} />
                        {doc.type}
                      </div>
                    </td>
                    <td className="py-3.5 px-2">{doc.num}</td>
                    <td className="py-3.5 px-2">{doc.issue}</td>
                    <td className="py-3.5 px-2">{doc.exp}</td>
                    <td className="py-3.5 px-2">{getStatusBadge(doc.status)}</td>
                    <td className={`py-3.5 px-2 font-bold ${getDaysClass(doc.status)}`}>{doc.days}</td>
                    <td className="py-3.5 px-6">
                      <div className="flex items-center justify-center gap-3 text-[#6B21A8]">
                        <Download size={14} className="cursor-pointer hover:text-purple-900" />
                        <MoreHorizontal size={14} className="cursor-pointer hover:text-purple-900" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between items-center px-6 py-4 border-t border-gray-100 text-[11px] text-gray-500 font-medium mt-auto">
            <div>Showing 1 to 12 of 12 documents</div>
            <div className="flex items-center gap-2">
              <button className="p-1 border border-gray-200 rounded text-gray-400 cursor-not-allowed"><ChevronLeft size={14} /></button>
              <button className="px-2.5 py-1 bg-[#6B21A8] text-white rounded font-bold">1</button>
              <button className="p-1 border border-gray-200 rounded text-gray-400 cursor-not-allowed"><ChevronRight size={14} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Cards */}
      <div className="w-full lg:w-[32%] flex flex-col gap-6">
        
        {/* Compliance Summary */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-[13px] font-bold text-gray-900 mb-6">Compliance Summary</h3>
          <div className="flex items-center gap-8">
            <div className="relative w-[110px] h-[110px]">
              <div className="w-full h-full rounded-full" style={{ background: 'conic-gradient(#10B981 0% 75%, #F59E0B 75% 91%, #EF4444 91% 100%)' }}></div>
              <div className="absolute top-3 left-3 w-[86px] h-[86px] bg-white rounded-full flex flex-col items-center justify-center">
                <span className="text-[26px] font-bold text-gray-900 leading-none">12</span>
                <span className="text-[11px] text-gray-500 font-medium mt-1">Total</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 text-[11px]">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#10B981]"></div><span className="font-bold text-gray-900">9</span> <span className="text-gray-500 font-medium">Valid</span></div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div><span className="font-bold text-gray-900">2</span> <span className="text-gray-500 font-medium">Expiring Soon</span></div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#EF4444]"></div><span className="font-bold text-gray-900">1</span> <span className="text-gray-500 font-medium">Expired</span></div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-gray-200"></div><span className="font-bold text-gray-900">0</span> <span className="text-gray-500 font-medium">Not Uploaded</span></div>
            </div>
          </div>
        </div>

        {/* Upcoming Expiry & Alerts */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[13px] font-bold text-gray-900">Upcoming Expiry & Alerts</h3>
            <button className="text-[11px] font-bold text-[#6B21A8] hover:underline flex items-center gap-1">View All <ChevronRight size={12}/></button>
          </div>
          <div className="flex flex-col gap-4 text-[11px]">
            <div className="flex justify-between items-start">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5"><ClipboardList size={14} className="text-[#F59E0B]"/></div>
                <div>
                  <div className="font-medium text-gray-900">Medical Certificate</div>
                  <div className="text-gray-500 mt-0.5">Expires on 10/08/2025</div>
                </div>
              </div>
              <div className="font-bold text-[#F59E0B] bg-[#FEF3C7] px-2 py-0.5 rounded">In 28 days</div>
            </div>
            
            <div className="flex justify-between items-start">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5"><FileBadge size={14} className="text-[#F59E0B]"/></div>
                <div>
                  <div className="font-medium text-gray-900">MR Licence</div>
                  <div className="text-gray-500 mt-0.5">Expires on 10/04/2026</div>
                </div>
              </div>
              <div className="font-bold text-[#F59E0B]">In 235 days</div>
            </div>
            
            <div className="flex justify-between items-start">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5"><FileBadge size={14} className="text-[#10B981]"/></div>
                <div>
                  <div className="font-medium text-gray-900">HR Licence</div>
                  <div className="text-gray-500 mt-0.5">Expires on 12/03/2028</div>
                </div>
              </div>
              <div className="font-bold text-[#10B981]">In 884 days</div>
            </div>
            
            <div className="flex justify-between items-start">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5"><ShieldAlert size={14} className="text-[#EF4444]"/></div>
                <div>
                  <div className="font-medium text-gray-900">Road Ranger Accreditation</div>
                  <div className="text-gray-500 mt-0.5">Expired on 01/09/2025</div>
                </div>
              </div>
              <div className="font-bold text-[#EF4444] bg-[#FEE2E2] px-2 py-0.5 rounded">Expired</div>
            </div>
          </div>
        </div>

        {/* AI Insights BETA */}
        <div className="bg-[#FDF9FF] border border-[#E9D5FF] rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <h3 className="text-[13px] font-bold text-[#4C1D95]">AI Insights</h3>
            <span className="bg-[#6B21A8] text-white text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ color: '#ffffff' }}>BETA</span>
          </div>
          <div className="flex flex-col gap-4 text-[11px] mb-5">
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5"><AlertTriangle size={14} className="text-[#6B21A8]"/></div>
              <div>
                <div className="font-medium text-gray-900">Road Ranger Accreditation has expired.</div>
                <div className="text-gray-500 mt-0.5">Recommend renewal.</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5"><ClipboardList size={14} className="text-[#6B21A8]"/></div>
              <div>
                <div className="font-medium text-gray-900">Medical Certificate will expire in 28 days.</div>
                <div className="text-gray-500 mt-0.5">Recommend booking.</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5"><CheckCircle2 size={14} className="text-[#6B21A8]"/></div>
              <div>
                <div className="font-medium text-gray-900">All critical licences are valid.</div>
                <div className="text-gray-500 mt-0.5">Great job!</div>
              </div>
            </div>
          </div>
          <button className="w-full bg-white border border-[#E9D5FF] text-[#6B21A8] font-bold text-[11px] py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-[#F3E8FF] transition-colors cursor-pointer shadow-sm">
            <Sparkles size={14} /> View AI Insights
          </button>
        </div>

      </div>
    </div>
  );
};

export default DriverDocumentsTab;
