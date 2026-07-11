import React, { useState } from 'react';
import { 
  FileText, Shield, DollarSign, Activity, File, Eye, Download, MoreHorizontal, 
  Search, Filter, Upload, CloudLightning, ArrowUpRight, Cloud, AlertTriangle, 
  CheckCircle, Plus, ToggleRight, Share2, Mail,
  ChevronLeft, ChevronRight, Settings, Clock, Link, Check, X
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
            <X size={16} />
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

const CustomerDocumentsTab = () => {
  const [activeCategory, setActiveCategory] = useState('Contracts & Agreements');
  const [aiRemindersEnabled, setAiRemindersEnabled] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState({
    name: 'Master Service Agreement.pdf',
    size: '2.4 MB',
    type: 'PDF Document',
    version: 'Version 2.1 (Current)',
    status: 'Active',
    date: '01/07/2025'
  });
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const categories = [
    { name: 'Contracts & Agreements', count: 8, icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'Insurance Documents', count: 4, icon: Shield, color: 'text-slate-600', bg: '' },
    { name: 'Compliance Certificates', count: 6, icon: CheckCircle, color: 'text-slate-600', bg: '' },
    { name: 'Pricing & Rate Sheets', count: 5, icon: DollarSign, color: 'text-slate-600', bg: '' },
    { name: 'Tax & Financial', count: 3, icon: Activity, color: 'text-slate-600', bg: '' },
    { name: 'Licenses & Permits', count: 4, icon: File, color: 'text-slate-600', bg: '' },
    { name: 'Invoices & Statements', count: 12, icon: FileText, color: 'text-slate-600', bg: '' },
    { name: 'Other Documents', count: 3, icon: File, color: 'text-slate-600', bg: '' },
  ];

  const documents = [
    { id: 1, name: 'Master Service Agreement.pdf', size: '2.4 MB', version: 'Version 2.1', category: 'Contracts', type: 'Agreement', uploader: 'Sarah Mitchell', uploaderInitials: 'SM', uploaderColor: 'bg-emerald-100 text-emerald-700', date: '01/07/2025', time: '10:24 AM', status: 'Active' },
    { id: 2, name: 'Service Level Agreement.docx', size: '1.1 MB', version: 'Version 1.0', category: 'Contracts', type: 'SLA', uploader: 'Sarah Mitchell', uploaderInitials: 'SM', uploaderColor: 'bg-emerald-100 text-emerald-700', date: '15/06/2025', time: '02:15 PM', status: 'Active' },
    { id: 3, name: 'Insurance Certificate 2025.pdf', size: '2.3 MB', version: 'Version 1.0', category: 'Insurance', type: 'Certificate', uploader: 'John Davis', uploaderInitials: 'JD', uploaderColor: 'bg-amber-100 text-amber-700', date: '15/06/2025', time: '08:30 AM', status: 'Active' },
    { id: 4, name: 'Public Liability Insurance.pdf', size: '1.7 MB', version: 'Version 1.0', category: 'Insurance', type: 'Policy', uploader: 'John Davis', uploaderInitials: 'JD', uploaderColor: 'bg-amber-100 text-amber-700', date: '20/05/2025', time: '09:12 AM', status: 'Active' },
    { id: 5, name: 'Pricing Matrix 2025.xlsx', size: '952 KB', version: 'Version 1.0', category: 'Pricing', type: 'Rate Sheet', uploader: 'Sarah Mitchell', uploaderInitials: 'SM', uploaderColor: 'bg-emerald-100 text-emerald-700', date: '20/05/2025', time: '11:05 AM', status: 'Active' },
    { id: 6, name: 'Dox Invoice Template.pdf', size: '1.2 MB', version: 'Version 1.0', category: 'Financial', type: 'Template', uploader: 'Sarah Mitchell', uploaderInitials: 'SM', uploaderColor: 'bg-emerald-100 text-emerald-700', date: '03/05/2025', time: '03:45 PM', status: 'Active' },
    { id: 7, name: 'Dangerous Goods Approval.pdf', size: '2.6 MB', version: 'Version 1.0', category: 'Compliance', type: 'Certificate', uploader: 'Sarah Mitchell', uploaderInitials: 'SM', uploaderColor: 'bg-emerald-100 text-emerald-700', date: '10/05/2025', time: '02:10 PM', status: 'Expiring Soon' },
    { id: 8, name: 'DG Chain of Responsibility.pdf', size: '1.4 MB', version: 'Version 1.0', category: 'Compliance', type: 'Certificate', uploader: 'John Davis', uploaderInitials: 'JD', uploaderColor: 'bg-amber-100 text-amber-700', date: '10/05/2025', time: '09:30 AM', status: 'Active' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Sidebar - Categories */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <h3 className="font-bold text-slate-800 text-sm mb-4">Document Categories</h3>
            <div className="space-y-1">
              {categories.map((cat, idx) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.name;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${isActive ? 'bg-indigo-50 border border-indigo-100' : 'hover:bg-slate-50 border border-transparent'}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon size={16} className={isActive ? 'text-indigo-600' : 'text-slate-500'} />
                      <span className={`text-xs font-bold truncate ${isActive ? 'text-indigo-900' : 'text-slate-700'}`}>{cat.name}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-white text-indigo-600 border border-indigo-100' : 'bg-slate-100 text-slate-500'}`}>{cat.count}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <h4 className="text-[11px] font-bold text-slate-500 mb-2">Storage Usage</h4>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-800 font-bold">2.24 GB <span className="text-slate-500 font-medium">of 10 GB used</span></span>
                <span className="font-bold text-slate-700">22%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mb-3">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '22%' }}></div>
              </div>
              <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">Manage Storage</button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-6 flex flex-col space-y-4">
          
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            
            {/* Filters & Actions - Single Line (Scrollable) */}
            <div className="flex flex-nowrap items-center gap-3 mb-4 pb-4 border-b border-slate-100 overflow-x-auto custom-scrollbar w-full">
              
              {/* Documents Count */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm font-bold text-slate-900 whitespace-nowrap">Documents (8)</span>
              </div>
              
              {/* Central Filters */}
              <div className="flex items-center gap-2 shrink-0 ml-auto mr-auto">
                <div className="relative shrink-0">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input type="text" placeholder="Search..." className="pl-9 pr-3 py-1.5 border border-slate-200 rounded-lg text-sm w-36 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <select className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-32 shrink-0">
                  <option>Categories</option>
                </select>
                <select className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-32 shrink-0">
                  <option>Subcategories</option>
                </select>
                <select className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-28 shrink-0">
                  <option>Types</option>
                </select>
                <select className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-28 shrink-0">
                  <option>Status</option>
                </select>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-3 shrink-0 ml-auto">
                <select className="border-none bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer">
                  <option>Newest First</option>
                </select>
                <button onClick={() => setUploadModalOpen(true)} className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer whitespace-nowrap">
                  <Upload size={14} /> Upload Document
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto min-w-0">
              <table className="w-full text-left whitespace-nowrap">
                <thead>
                  <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                    <th className="pb-3 px-2">Document Name</th>
                    <th className="pb-3 px-2">Category</th>
                    <th className="pb-3 px-2">Type</th>
                    <th className="pb-3 px-2">Uploaded By</th>
                    <th className="pb-3 px-2">Date</th>
                    <th className="pb-3 px-2">Status</th>
                    <th className="pb-3 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-xs">
                  {documents.map((doc, idx) => (
                    <tr 
                      key={idx} 
                      className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors cursor-pointer group"
                      onClick={() => setSelectedDocument({
                        name: doc.name,
                        size: doc.size,
                        version: doc.version,
                        type: doc.name.endsWith('pdf') ? 'PDF Document' : 'Document',
                        status: doc.status,
                        date: doc.date
                      })}
                    >
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-3 min-w-[200px]">
                          {doc.name.endsWith('pdf') ? (
                            <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center text-rose-500 shrink-0"><FileText size={16}/></div>
                          ) : doc.name.endsWith('docx') ? (
                            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-500 shrink-0"><FileText size={16}/></div>
                          ) : (
                            <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-500 shrink-0"><FileText size={16}/></div>
                          )}
                          <div>
                            <div className="font-bold text-slate-800 text-[13px] group-hover:text-indigo-600 transition-colors">{doc.name}</div>
                            <div className="text-[10px] text-slate-500">{doc.size} - {doc.version}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <span className="text-indigo-600 font-medium">{doc.category}</span>
                      </td>
                      <td className="py-3 px-2 text-slate-600">{doc.type}</td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full ${doc.uploaderColor} flex items-center justify-center text-[9px] font-bold`}>{doc.uploaderInitials}</div>
                          <span className="text-slate-700 font-medium">{doc.uploader}</span>
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <div className="text-slate-800">{doc.date}</div>
                        <div className="text-[10px] text-slate-500">{doc.time}</div>
                      </td>
                      <td className="py-3 px-2">
                        {doc.status === 'Active' ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Active</span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-100">Expiring Soon</span>
                        )}
                      </td>
                      <td className="py-3 px-2 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"><Eye size={14}/></button>
                          <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"><Download size={14}/></button>
                          <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"><MoreHorizontal size={14}/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
              <span className="text-xs font-medium text-slate-500">Showing 1 to 8 of 8 documents</span>
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-400 hover:bg-slate-50"><ChevronLeft size={14}/></button>
                <button className="w-7 h-7 flex items-center justify-center rounded border border-indigo-600 bg-indigo-600 text-white font-bold text-xs">1</button>
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-400 hover:bg-slate-50"><ChevronRight size={14}/></button>
              </div>
            </div>

          </div>
        </div>

        {/* Right Sidebar - Preview */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sticky top-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 text-sm">Document Preview</h3>
              <button className="text-slate-400 hover:text-slate-600"><X size={16}/></button>
            </div>
            
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 shrink-0">
                <FileText size={20}/>
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-900 text-sm truncate">{selectedDocument.name}</h4>
                <div className="text-xs text-slate-500 mt-0.5">{selectedDocument.size} · {selectedDocument.type}</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
              <select className="text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded px-2 py-1 outline-none">
                <option>{selectedDocument.version}</option>
              </select>
              {selectedDocument.status === 'Active' ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Active</span>
              ) : (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700">Expiring Soon</span>
              )}
            </div>

            {/* Simulated Preview Box */}
            <div className="aspect-[3/4] w-full bg-slate-50 rounded-lg border border-slate-200 mb-4 flex flex-col items-center justify-center p-6 text-center shadow-inner relative overflow-hidden group cursor-pointer hover:bg-slate-100 transition-colors">
              <div className="absolute inset-0 bg-white shadow-sm m-2 border border-slate-100 flex flex-col items-center p-6 text-center">
                 {/* Fake Document Content */}
                 <div className="text-indigo-600 font-black text-2xl mb-4 tracking-tighter flex items-center gap-1">
                   <div className="w-6 h-6 bg-indigo-600 text-white flex items-center justify-center rounded-sm text-xs">H</div> Hero LS
                 </div>
                 <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6">Master Service Agreement</div>
                 <div className="text-[8px] text-slate-500 space-y-2 max-w-[80%] mx-auto">
                   <p>Between</p>
                   <p className="font-bold text-slate-800 text-[10px]">ABC Motors Pty Ltd</p>
                   <p>and</p>
                   <p className="font-bold text-slate-800 text-[10px]">Hero Logistics Pty Ltd</p>
                 </div>
                 <div className="mt-auto text-[7px] text-slate-400 text-left w-full border-t border-slate-100 pt-2">
                   Effective Date: {selectedDocument.date}<br/>
                   Review Date: 01 July 2026
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors shadow-sm">
                <Download size={14}/> Download
              </button>
              <button className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors">
                <Share2 size={14}/> Share Document
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Features Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* AI Reminder Banner */}
        <div className="lg:col-span-12">
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start md:items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                <CloudLightning size={16} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-indigo-900 text-sm">AI Document Reminders</h3>
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-indigo-200 text-indigo-800 uppercase tracking-wider">Beta</span>
                  <button onClick={() => setAiRemindersEnabled(!aiRemindersEnabled)} className="cursor-pointer">
                    <ToggleRight size={24} className={aiRemindersEnabled ? 'text-indigo-600' : 'text-slate-300'} />
                  </button>
                </div>
                <p className="text-xs text-indigo-700 mt-0.5">AI automatically detects expiry dates and sends reminders before documents expire.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="bg-white border border-indigo-100 rounded-lg px-3 py-1.5 text-xs flex items-center gap-2 shadow-sm">
                <span className="font-medium text-slate-600">Expiring in 30 Days</span>
                <span className="font-black text-indigo-700">2</span>
              </div>
              <div className="bg-white border border-indigo-100 rounded-lg px-3 py-1.5 text-xs flex items-center gap-2 shadow-sm">
                <span className="font-medium text-slate-600">Expiring in 60 Days</span>
                <span className="font-black text-indigo-700">3</span>
              </div>
              <div className="bg-white border border-rose-100 rounded-lg px-3 py-1.5 text-xs flex items-center gap-2 shadow-sm">
                <span className="font-medium text-slate-600">Expired</span>
                <span className="font-black text-rose-600">0</span>
              </div>
              <button className="text-xs font-bold text-indigo-700 bg-white border border-indigo-200 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors shadow-sm cursor-pointer">
                Manage Reminder Settings
              </button>
            </div>
          </div>
        </div>

        {/* Upload & Expiry Alerts */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="font-bold text-slate-800 text-sm mb-4">Upload New Document</h3>
            <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/30 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-indigo-50/60 transition-colors cursor-pointer group">
              <Cloud size={24} className="text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-sm font-bold text-indigo-900 mb-1">Drag and drop files here</div>
              <div className="text-xs text-indigo-600 font-medium mb-3">or click to browse</div>
              <div className="text-[10px] text-slate-400">Max file size 25MB | Allowed: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG</div>
            </div>
            <div className="mt-3 flex justify-end">
              <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={12}/> Upload Folder</button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="flex items-center gap-2 font-bold text-slate-800 text-sm">
                <AlertTriangle size={16} className="text-amber-500" /> Document Expiry Alerts
              </h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText size={14} className="text-slate-400 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">Insurance Certificate 2025.pdf</span>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] font-bold text-rose-600">Expires in 14 days</div>
                  <div className="text-[9px] text-slate-400">15/07/2026</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText size={14} className="text-slate-400 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">Public Liability Insurance.pdf</span>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] font-bold text-rose-600">Expires in 32 days</div>
                  <div className="text-[9px] text-slate-400">02/08/2026</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText size={14} className="text-slate-400 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">Dangerous Goods Approval.pdf</span>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] font-bold text-amber-600">Expires in 45 days</div>
                  <div className="text-[9px] text-slate-400">15/08/2026</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText size={14} className="text-slate-400 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">Service Level Agreement.docx</span>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] font-medium text-slate-600">Valid for 11 months</div>
                  <div className="text-[9px] text-slate-400">15/06/2026</div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-100">
              <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800">View All Alerts (5)</button>
            </div>
          </div>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 h-full flex flex-col">
            <h3 className="font-bold text-slate-800 text-sm mb-4">Recent Activity</h3>
            <div className="space-y-4 flex-1">
              
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[8px] font-bold shrink-0">SM</div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-800"><span className="font-bold">Sarah Mitchell</span> uploaded</div>
                  <div className="text-xs font-bold text-indigo-600 cursor-pointer truncate hover:underline">Master Service Agreement.pdf</div>
                </div>
                <div className="text-[9px] text-slate-400 ml-auto whitespace-nowrap text-right">01/07/2026<br/>10:24 AM</div>
              </div>
              
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-[8px] font-bold shrink-0">JD</div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-800"><span className="font-bold">John Davis</span> updated</div>
                  <div className="text-xs font-bold text-indigo-600 cursor-pointer truncate hover:underline">Insurance Certificate 2025.pdf</div>
                </div>
                <div className="text-[9px] text-slate-400 ml-auto whitespace-nowrap text-right">28/06/2026<br/>09:12 AM</div>
              </div>
              
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[8px] font-bold shrink-0">SM</div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-800"><span className="font-bold">Sarah Mitchell</span> uploaded</div>
                  <div className="text-xs font-bold text-indigo-600 cursor-pointer truncate hover:underline">Pricing Matrix 2025.xlsx</div>
                </div>
                <div className="text-[9px] text-slate-400 ml-auto whitespace-nowrap text-right">20/05/2026<br/>11:30 AM</div>
              </div>
              
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800">View Full Activity Log</button>
            </div>
          </div>
        </div>

        {/* Quick Actions Footer Strip */}
        <div className="lg:col-span-12">
           <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
             <h3 className="font-bold text-slate-800 text-sm mb-4">Quick Actions</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <button className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left group">
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-indigo-500" />
                    <span className="text-xs font-bold text-slate-700">Request Document from Customer</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-indigo-600" />
                </button>
                <button className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left group">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-indigo-500" />
                    <span className="text-xs font-bold text-slate-700">Set Expiry Reminder</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-indigo-600" />
                </button>
                <button className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left group">
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-indigo-500" />
                    <span className="text-xs font-bold text-slate-700">Create Document Template</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-indigo-600" />
                </button>
                <button className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left group">
                  <div className="flex items-center gap-2">
                    <Link size={16} className="text-indigo-500" />
                    <span className="text-xs font-bold text-slate-700">Share Document Link</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 group-hover:text-indigo-600" />
                </button>
             </div>
           </div>
        </div>

      </div>

      {/* Upload Modal */}
      <SimpleModal isOpen={uploadModalOpen} onClose={() => setUploadModalOpen(false)} title="Upload New Document">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/30 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-indigo-50/60 transition-colors cursor-pointer group">
            <Upload size={32} className="text-indigo-400 mb-3 group-hover:scale-110 transition-transform" />
            <div className="text-sm font-bold text-indigo-900 mb-1">Click or drag file to upload</div>
            <div className="text-xs text-slate-500 mb-3">PDF, DOC, DOCX, XLS, XLSX up to 25MB</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-xs font-bold text-slate-700 mb-1">Document Category</label>
               <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500">
                 <option>Contracts & Agreements</option>
                 <option>Insurance Documents</option>
                 <option>Compliance Certificates</option>
               </select>
             </div>
             <div>
               <label className="block text-xs font-bold text-slate-700 mb-1">Document Type</label>
               <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500">
                 <option>Agreement</option>
                 <option>Policy</option>
                 <option>Certificate</option>
               </select>
             </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Expiry Date (Optional)</label>
            <input type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 mt-4">
            <button onClick={() => setUploadModalOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer">Cancel</button>
            <button onClick={() => { alert('Document uploaded successfully!'); setUploadModalOpen(false); }} className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm cursor-pointer">Upload</button>
          </div>
        </div>
      </SimpleModal>

    </div>
  );
};

export default CustomerDocumentsTab;
