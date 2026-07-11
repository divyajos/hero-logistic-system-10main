import React, { useState } from 'react';
import { 
  ChevronLeft, HelpCircle, Bell, User as UserIcon, Upload, Search, Filter, RefreshCw, CheckCircle2, AlertCircle, AlertTriangle, XCircle, Info, Lock, ArrowRight,
  Mail, Globe, Box, FileText, Repeat, Link as LinkIcon, Check, Mail as MailIcon, Database
} from 'lucide-react';

const AILoadBuilder = ({ onBack }) => {
  const [selectedSource, setSelectedSource] = useState('email');
  const [selectedEmail, setSelectedEmail] = useState(1);

  return (
    <div className="text-left w-full h-full text-slate-800 relative bg-[#F8FAFC] min-h-screen">
      
      {/* Top Breadcrumb & Header section */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2">
            <span className="hover:text-slate-700 cursor-pointer" onClick={onBack}>Home</span>
            <span>&gt;</span>
            <span className="hover:text-slate-700 cursor-pointer" onClick={onBack}>Loads</span>
            <span>&gt;</span>
            <span className="text-slate-800">AI Load Builder</span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">AI Load Builder (2.2A)</h1>
            <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Beta</span>
          </div>
          <p className="text-slate-500 text-sm mt-1">Extract load details from emails, portals, files or stock using AI.</p>
        </div>
        <div>
          <button onClick={onBack} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
            <ChevronLeft size={16} />
            Back to Create Load
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Sidebar */}
        <div className="lg:col-span-3 xl:col-span-2 space-y-6">
          
          {/* Step Progress */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[15px] top-[15px] bottom-[15px] w-0.5 bg-slate-200"></div>
              
              <div className="space-y-6">
                <div className="relative flex items-start gap-4">
                  <div className="relative z-10 bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                    1
                  </div>
                  <div className="pt-1.5">
                    <span className="font-bold text-indigo-700 text-[13px] block">Choose Source</span>
                    <p className="text-[11px] text-slate-500 leading-tight mt-0.5">Select where to extract data from</p>
                  </div>
                </div>
                
                <div className="relative flex items-start gap-4">
                  <div className="relative z-10 bg-white border-2 border-slate-300 text-slate-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                    2
                  </div>
                  <div className="pt-1.5 opacity-70">
                    <span className="font-bold text-slate-700 text-[13px] block">AI Extraction</span>
                    <p className="text-[11px] text-slate-500 leading-tight mt-0.5">AI is reading and extracting data</p>
                  </div>
                </div>

                <div className="relative flex items-start gap-4">
                  <div className="relative z-10 bg-white border-2 border-slate-300 text-slate-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                    3
                  </div>
                  <div className="pt-1.5 opacity-70">
                    <span className="font-bold text-slate-700 text-[13px] block">Review & Edit</span>
                    <p className="text-[11px] text-slate-500 leading-tight mt-0.5">Review extracted information</p>
                  </div>
                </div>

                <div className="relative flex items-start gap-4">
                  <div className="relative z-10 bg-white border-2 border-slate-300 text-slate-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                    4
                  </div>
                  <div className="pt-1.5 opacity-70">
                    <span className="font-bold text-slate-700 text-[13px] block">Create Draft</span>
                    <p className="text-[11px] text-slate-500 leading-tight mt-0.5">Save as draft load</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* How it works */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-4">How it works</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5"><Mail className="w-3 h-3 text-indigo-600" /></div>
                <span className="text-xs font-medium text-slate-600 leading-tight">AI reads your source</span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5"><Database className="w-3 h-3 text-indigo-600" /></div>
                <span className="text-xs font-medium text-slate-600 leading-tight">Extracts key information</span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5"><CheckCircle2 className="w-3 h-3 text-indigo-600" /></div>
                <span className="text-xs font-medium text-slate-600 leading-tight">You review and edit</span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5"><FileText className="w-3 h-3 text-indigo-600" /></div>
                <span className="text-xs font-medium text-slate-600 leading-tight">Create draft load</span>
              </li>
            </ul>
            <p className="text-[10px] text-slate-400 mt-4 font-medium italic">You're always in control.</p>
          </div>

          {/* AI Confidence Guide */}
          <div className="bg-indigo-50/50 rounded-xl border border-indigo-100 p-5 shadow-sm">
            <h3 className="font-bold text-indigo-900 text-sm mb-4">AI Confidence Guide</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 mt-1 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block leading-tight">High (80-100%)</span>
                  <span className="text-[10px] text-slate-500 font-medium">Very confident</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0 mt-1 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block leading-tight">Medium (50-79%)</span>
                  <span className="text-[10px] text-slate-500 font-medium">Review recommended</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0 mt-1 shadow-[0_0_8px_rgba(244,63,98,0.5)]"></div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block leading-tight">Low (0-49%)</span>
                  <span className="text-[10px] text-slate-500 font-medium">Needs attention</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Content */}
        <div className="lg:col-span-6 xl:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          
          <div className="flex items-center gap-3 mb-2">
            <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">1</div>
            <h2 className="text-lg font-bold text-slate-800">Choose Source</h2>
          </div>
          <p className="text-sm text-slate-500 mb-6 font-medium">Select where you want AI to extract the load details from.</p>
          
          {/* Option Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div 
              onClick={() => setSelectedSource('email')}
              className={`border-2 rounded-xl p-4 cursor-pointer flex items-start gap-4 transition-all relative ${selectedSource === 'email' ? 'border-indigo-500 bg-indigo-50/30 shadow-sm' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}`}
            >
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-indigo-600">
                <MailIcon size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Email</h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Extract from booking emails</p>
              </div>
              {selectedSource === 'email' && (
                <div className="absolute top-3 right-3 w-5 h-5 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Check size={12} className="text-indigo-600 font-bold" />
                </div>
              )}
            </div>

            <div 
              onClick={() => setSelectedSource('portal')}
              className={`border-2 rounded-xl p-4 cursor-pointer flex items-start gap-4 transition-all relative ${selectedSource === 'portal' ? 'border-indigo-500 bg-indigo-50/30 shadow-sm' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}`}
            >
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-sky-500">
                <Globe size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Customer Portal</h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Extract from customer bookings</p>
              </div>
            </div>

            <div 
              onClick={() => setSelectedSource('stock')}
              className={`border-2 rounded-xl p-4 cursor-pointer flex items-start gap-4 transition-all relative ${selectedSource === 'stock' ? 'border-indigo-500 bg-indigo-50/30 shadow-sm' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}`}
            >
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-amber-500">
                <Box size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Warehouse Stock</h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Extract from available stock</p>
              </div>
            </div>

            <div 
              onClick={() => setSelectedSource('file')}
              className={`border-2 rounded-xl p-4 cursor-pointer flex items-start gap-4 transition-all relative ${selectedSource === 'file' ? 'border-indigo-500 bg-indigo-50/30 shadow-sm' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}`}
            >
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-purple-500">
                <FileText size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Upload File</h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">PDF, Excel, Image files</p>
              </div>
            </div>

            <div 
              onClick={() => setSelectedSource('template')}
              className={`border-2 rounded-xl p-4 cursor-pointer flex items-start gap-4 transition-all relative ${selectedSource === 'template' ? 'border-indigo-500 bg-indigo-50/30 shadow-sm' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}`}
            >
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-blue-500">
                <Repeat size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Recurring Template</h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Use a saved template</p>
              </div>
            </div>

            <div 
              onClick={() => setSelectedSource('api')}
              className={`border-2 rounded-xl p-4 cursor-pointer flex items-start gap-4 transition-all relative ${selectedSource === 'api' ? 'border-indigo-500 bg-indigo-50/30 shadow-sm' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}`}
            >
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-emerald-500">
                <LinkIcon size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">API Integration</h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Connect external systems</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-bold text-slate-800 text-[13px] mb-1">Select Email Source</h3>
            <p className="text-xs text-slate-500 mb-3 font-medium">Connect your email account to scan for bookings.</p>
            
            <div className="flex items-center gap-3 mb-2">
              <select className="flex-1 border border-slate-300 rounded-lg py-2 px-3 text-sm font-medium text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer shadow-sm">
                <option>Outlook - dispatch@abcmotors.com.au</option>
                <option>Gmail - dispatch@fastcars.com.au</option>
              </select>
              <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap">
                Disconnect
              </button>
            </div>
            
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-500" />
                <span className="text-[11px] text-emerald-600 font-semibold">Connected successfully.</span>
                <span className="text-[11px] text-slate-400 font-medium">Last synced: Today, 9:15 AM</span>
              </div>
              <button className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
                <RefreshCw size={12} />
                Refresh
              </button>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-slate-800 text-[13px] mb-1">Search Emails</h3>
            <p className="text-xs text-slate-500 mb-3 font-medium">Find the booking email you want to extract.</p>
            
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search by subject, customer, reference..." 
                  className="w-full border border-slate-300 rounded-lg py-2 pl-9 pr-4 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm"
                />
              </div>
              <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
                <Filter size={14} />
                Filter
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-800 text-[13px] mb-3">Recent Booking Emails</h3>
            
            <div className="space-y-3">
              {/* Email 1 */}
              <div 
                onClick={() => setSelectedEmail(1)}
                className={`flex items-center gap-4 p-3 rounded-xl border-2 transition-all cursor-pointer ${selectedEmail === 1 ? 'border-indigo-200 bg-indigo-50/50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                  <MailIcon size={16} className={selectedEmail === 1 ? 'text-indigo-600' : 'text-slate-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="text-sm font-bold text-slate-800 truncate">Car Transport Booking - Sydney to Brisbane</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate font-medium">bookings@abcmotors.com.au</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">High</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700 border border-indigo-200">New</span>
                </div>
                <div className="text-[11px] font-medium text-slate-400 shrink-0 w-24 text-right">
                  Today, 9:15 AM
                </div>
                <div className="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ml-2 transition-colors">
                  {selectedEmail === 1 ? (
                    <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center"><Check size={12} strokeWidth={4} /></div>
                  ) : (
                    <div className="w-full h-full rounded-full border-slate-300"></div>
                  )}
                </div>
              </div>

              {/* Email 2 */}
              <div 
                onClick={() => setSelectedEmail(2)}
                className={`flex items-center gap-4 p-3 rounded-xl border-2 transition-all cursor-pointer ${selectedEmail === 2 ? 'border-indigo-200 bg-indigo-50/50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                  <MailIcon size={16} className={selectedEmail === 2 ? 'text-indigo-600' : 'text-slate-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="text-sm font-bold text-slate-800 truncate">Vehicle Transport Request - 3 Cars</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate font-medium">transport@fastcars.com.au</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-100">Medium</span>
                </div>
                <div className="text-[11px] font-medium text-slate-400 shrink-0 w-24 text-right">
                  Yesterday, 4:32 PM
                </div>
                <div className="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ml-2 transition-colors border-slate-300">
                  {selectedEmail === 2 && <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center"><Check size={12} strokeWidth={4} /></div>}
                </div>
              </div>

              {/* Email 3 */}
              <div 
                onClick={() => setSelectedEmail(3)}
                className={`flex items-center gap-4 p-3 rounded-xl border-2 transition-all cursor-pointer ${selectedEmail === 3 ? 'border-indigo-200 bg-indigo-50/50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                  <MailIcon size={16} className={selectedEmail === 3 ? 'text-indigo-600' : 'text-slate-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="text-sm font-bold text-slate-800 truncate">Urgent Pickup - Toyota RAV4</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate font-medium">sales@toyota.com.au</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">High</span>
                </div>
                <div className="text-[11px] font-medium text-slate-400 shrink-0 w-24 text-right">
                  Yesterday, 11:08 AM
                </div>
                <div className="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ml-2 transition-colors border-slate-300">
                  {selectedEmail === 3 && <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center"><Check size={12} strokeWidth={4} /></div>}
                </div>
              </div>

              {/* Email 4 */}
              <div 
                onClick={() => setSelectedEmail(4)}
                className={`flex items-center gap-4 p-3 rounded-xl border-2 transition-all cursor-pointer ${selectedEmail === 4 ? 'border-indigo-200 bg-indigo-50/50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                  <MailIcon size={16} className={selectedEmail === 4 ? 'text-indigo-600' : 'text-slate-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="text-sm font-bold text-slate-800 truncate">Freight Request - Machinery</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate font-medium">logistics@industrial.com.au</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-100">Medium</span>
                </div>
                <div className="text-[11px] font-medium text-slate-400 shrink-0 w-24 text-right">
                  2 days ago
                </div>
                <div className="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ml-2 transition-colors border-slate-300">
                  {selectedEmail === 4 && <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center"><Check size={12} strokeWidth={4} /></div>}
                </div>
              </div>

              {/* Email 5 */}
              <div 
                onClick={() => setSelectedEmail(5)}
                className={`flex items-center gap-4 p-3 rounded-xl border-2 transition-all cursor-pointer ${selectedEmail === 5 ? 'border-indigo-200 bg-indigo-50/50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                  <MailIcon size={16} className={selectedEmail === 5 ? 'text-indigo-600' : 'text-slate-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="text-sm font-bold text-slate-800 truncate">Enquiry - Car Transport Quote</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate font-medium">info@customer.com.au</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-100">Low</span>
                </div>
                <div className="text-[11px] font-medium text-slate-400 shrink-0 w-24 text-right">
                  3 days ago
                </div>
                <div className="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ml-2 transition-colors border-slate-300">
                  {selectedEmail === 5 && <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center"><Check size={12} strokeWidth={4} /></div>}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500">Can't find the email? Upload the file instead</p>
              <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
                <Upload size={14} />
                Upload File
              </button>
            </div>

          </div>

        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-3 xl:col-span-3 space-y-6">
          
          {/* Extraction Preview */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-2">Extraction Preview</h3>
            <p className="text-[11px] text-slate-500 mb-5 font-medium">AI will extract the following information:</p>
            
            <ul className="space-y-4">
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <UserIcon size={14} />
                  <span className="text-xs font-semibold">Customer Details</span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">ABC Motors Pty Ltd</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <div className="w-3.5 h-3.5 border border-current rounded-full flex items-center justify-center">
                    <div className="w-1 h-1 bg-current rounded-full"></div>
                  </div>
                  <span className="text-xs font-semibold">Pickup & Drop-off Stops</span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">2 Stops</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
                  <span className="text-xs font-semibold">Cars / Items</span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">3 Cars</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <FileText size={14} />
                  <span className="text-xs font-semibold">Rego, VIN, Make, Model</span>
                </div>
                <span className="text-[11px] text-slate-800 font-bold">Yes</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span className="text-xs font-semibold">Dates & Times</span>
                </div>
                <span className="text-[11px] text-slate-800 font-bold">Yes</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <AlertCircle size={14} />
                  <span className="text-xs font-semibold">Special Instructions</span>
                </div>
                <span className="text-[11px] text-slate-800 font-bold">Yes</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                  <span className="text-xs font-semibold">Pricing & Billing Info</span>
                </div>
                <span className="text-[11px] text-slate-800 font-bold">Yes</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                  <span className="text-xs font-semibold">Documents & Photos</span>
                </div>
                <span className="text-[11px] text-slate-800 font-bold">Yes</span>
              </li>
            </ul>
            
            <p className="text-[10px] text-slate-400 mt-6 pt-4 border-t border-slate-100 font-medium">AI confidence will be shown in next step.</p>
          </div>

          {/* Supported Sources */}
          <div className="bg-slate-50/50 rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-3">Supported Sources</h3>
            <ul className="space-y-2 mb-4">
              <li className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-1 h-1 rounded-full bg-slate-800"></div> Outlook / Gmail Emails
              </li>
              <li className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-1 h-1 rounded-full bg-slate-800"></div> PDF, Excel, CSV, Images
              </li>
              <li className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-1 h-1 rounded-full bg-slate-800"></div> Customer Portal Bookings
              </li>
              <li className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-1 h-1 rounded-full bg-slate-800"></div> Warehouse Stock
              </li>
              <li className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-1 h-1 rounded-full bg-slate-800"></div> Recurring Templates
              </li>
              <li className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-1 h-1 rounded-full bg-slate-800"></div> API Integrations
              </li>
            </ul>
            <button className="text-indigo-600 font-bold text-xs flex items-center gap-1 hover:text-indigo-800 transition-colors">
              View all integrations <ArrowRight size={12} />
            </button>
          </div>

          {/* Tips */}
          <div className="bg-[#F0FDF4]/50 rounded-xl border border-emerald-100 p-5 shadow-sm">
            <h3 className="font-bold text-emerald-800 text-sm mb-3 flex items-center gap-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.45.62 2.81 1.5 3.5.76.76 1.23 1.52 1.41 2.5"/></svg>
              Tips
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-xs font-medium text-slate-700 leading-tight">
                <div className="w-1 h-1 rounded-full bg-emerald-500 shrink-0 mt-1.5"></div> Use clear booking emails for best results.
              </li>
              <li className="flex items-start gap-2 text-xs font-medium text-slate-700 leading-tight">
                <div className="w-1 h-1 rounded-full bg-emerald-500 shrink-0 mt-1.5"></div> Ensure emails contain pickup, drop-off and item details.
              </li>
              <li className="flex items-start gap-2 text-xs font-medium text-slate-700 leading-tight">
                <div className="w-1 h-1 rounded-full bg-emerald-500 shrink-0 mt-1.5"></div> You can edit everything before creating the load.
              </li>
            </ul>
          </div>

          <button className="w-full bg-[#4F46E5] hover:bg-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors text-sm">
            Next: Extract Data
            <ArrowRight size={16} />
          </button>
          
          <p className="flex items-center justify-center gap-1.5 text-[10px] font-medium text-slate-500 mt-2">
            <Lock size={10} />
            Your data is secure and will not be stored without permission.
          </p>

        </div>

      </div>
    </div>
  );
};

export default AILoadBuilder;
