import { createPortal } from 'react-dom';
import ContactsTabView from './ContactsTabView';
import CustomerBillingRulesTab from './CustomerBillingRulesTab';
import CustomerPricingTab from './CustomerPricingTab';
import CustomerDocumentsTab from './CustomerDocumentsTab';
import CustomerActivityTab from './CustomerActivityTab';
import React, { useState } from 'react';
import { 
  ArrowLeft, Star, Edit, Plus, MessageSquare, MoreHorizontal, LayoutGrid, 
  Users, DollarSign, Truck, FileText, File, Activity, PieChart, 
  Eye, Upload, UserPlus, CheckCircle, AlertCircle, Award, Box, Car, 
  Phone, Mail, Globe, MapPin, Download, Check
} from 'lucide-react';


const DetailModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        <div className="p-4 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save</button>
        </div>
      </div>
    </div>
  , document.body);
};

export default function CustomerDetailsView({ customer, onBack }) {
  const [activeTab, setActiveTab] = useState('Overview');
  
  
  const [modalState, setModalState] = useState({ type: null, data: null });
  const openModal = (type, data = null) => setModalState({ type, data });
  const closeModal = () => setModalState({ type: null, data: null });

  const tabs = [
    { id: 'Overview', icon: LayoutGrid },
    { id: 'Contacts', icon: Users },
    { id: 'Billing Rules', icon: FileText },
    { id: 'Pricing', icon: DollarSign },
    { id: 'Transport Modules', icon: Truck },
    { id: 'Instructions', icon: FileText },
    { id: 'Documents', icon: File },
    { id: 'Activity', icon: Activity },
    { id: 'Financials', icon: PieChart }
  ];

  return (
    <div className="bg-slate-50/50 min-h-screen text-slate-800">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-white">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="text-[15px] font-bold text-slate-900">{activeTab === 'Contacts' ? '6.3 - Customer Contacts' : activeTab === 'Billing Rules' ? '6.4 - Customer Billing Rules' : activeTab === 'Pricing' ? '6.5 - Customer Pricing' : activeTab === 'Documents' ? '6.6 - Customer Documents' : activeTab === 'Activity' ? '6.7 - Customer Activity' : '6.2 - Customer Details'}</h1>
              {activeTab !== 'Contacts' && (
                <>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">Active Customer</span>
                  <span className="text-xs text-slate-500 ml-2">Customer since: 12 Feb 2022</span>
                </>
              )}
            </div>
            {activeTab === 'Contacts' && (
              <div className="text-[10px] text-slate-500 mt-0.5">Customers / ABC Motors Pty Ltd / Customer Contacts</div>
            )}
            {activeTab === 'Billing Rules' && (
              <div className="text-[10px] text-slate-500 mt-0.5">Customers / ABC Motors Pty Ltd / Customer Billing Rules</div>
            )}
            {activeTab === 'Documents' && (
              <div className="text-[10px] text-slate-500 mt-0.5">Customers / ABC Motors Pty Ltd / Customer Documents</div>
            )}
            {activeTab === 'Activity' && (
              <div className="text-[10px] text-slate-500 mt-0.5">Customers / ABC Motors Pty Ltd / Customer Activity</div>
            )}
            {activeTab === 'Pricing' && (
              <div className="text-[10px] text-slate-500 mt-0.5">Customers / ABC Motors Pty Ltd / Customer Pricing</div>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={() => openModal('createLoad')} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1.5 px-4 rounded-md flex items-center gap-1.5 text-xs shadow-sm transition-colors">
            <Plus size={14} /> Create Load
          </button>
          <button onClick={() => openModal('message')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-1.5 text-xs shadow-sm transition-colors">
            <MessageSquare size={14} /> Message
          </button>
          <button onClick={() => openModal('editCustomer')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-1.5 text-xs shadow-sm transition-colors">
            <Edit size={14} /> Edit Customer
          </button>
          <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-1.5 text-xs shadow-sm transition-colors">
            More Actions <MoreHorizontal size={14} />
          </button>
        </div>
      </div>
      
      {/* Breadcrumb & Back */}
      <div className="flex items-center justify-end px-6 py-2 text-xs font-medium text-slate-500 bg-white">
        <button onClick={onBack} className="flex items-center gap-1 text-indigo-700 hover:text-indigo-900 font-bold">
          <ArrowLeft size={14} /> Back to Customers
        </button>
      </div>

      <div className="p-6 max-w-[1600px] mx-auto space-y-6">
        
        {/* Header Widget */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between gap-4 overflow-x-auto whitespace-nowrap">
          <div className="flex items-center gap-4 min-w-max">
            <div className="w-16 h-16 rounded-lg border border-slate-100 flex items-center justify-center text-indigo-600 text-2xl font-bold bg-white shadow-sm shrink-0">
              {customer?.icon || 'ABC'}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-extrabold text-slate-900">{customer?.name || 'ABC Motors Pty Ltd'}</h2>
                <Star size={16} className="text-slate-300 fill-transparent" />
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100/50 text-emerald-700 border border-emerald-100">Active</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mb-1.5">
                <span>ABN: {customer?.abn || '12 345 678 901'}</span>
                <span className="text-slate-300">|</span>
                <span>ACN: 123 456 789</span>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700">Strategic Account</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6 min-w-max text-sm">
            
            <div className="pl-6 border-l border-slate-100">
              <div className="text-[11px] text-indigo-900/70 font-bold mb-1.5">Account Manager</div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-slate-200 overflow-hidden">
                  <img src="https://ui-avatars.com/api/?name=Sarah+Mitchell&background=e0e7ff&color=4f46e5" alt="Manager" />
                </div>
                <div>
                  <div className="font-bold text-slate-800 text-xs">{customer?.manager || 'Sarah Mitchell'}</div>
                  <div className="text-[10px] text-slate-500">sarah.m@herologistics.com</div>
                </div>
              </div>
            </div>
            
            <div className="pl-6 border-l border-slate-100">
              <div className="text-[11px] text-indigo-900/70 font-bold mb-1.5">Billing Terms</div>
              <div className="font-bold text-slate-900 text-sm">{customer?.terms || '30 Days EOM'}</div>
            </div>
            
            <div className="pl-6 border-l border-slate-100">
              <div className="text-[11px] text-indigo-900/70 font-bold mb-1.5">Credit Limit</div>
              <div className="font-bold text-slate-900 text-sm">$250,000.00</div>
            </div>
            
            <div className="pl-6 border-l border-slate-100">
              <div className="text-[11px] text-indigo-900/70 font-bold mb-1.5">Outstanding</div>
              <div className="font-bold text-rose-600 text-sm mb-0.5">$32,450.00</div>
              <div className="text-[10px] text-slate-500">Credit Available</div>
              <div className="font-bold text-emerald-600 text-[11px]">$217,550.00</div>
            </div>
            
            <div className="pl-6 border-l border-slate-100">
              <div className="text-[11px] text-indigo-900/70 font-bold mb-1.5">Total Revenue (YTD)</div>
              <div className="font-bold text-slate-900 text-sm">$2,480,650.00</div>
            </div>
            
            <div className="pl-6 border-l border-slate-100">
              <div className="text-[11px] text-indigo-900/70 font-bold mb-1.5">Total Loads</div>
              <div className="font-bold text-slate-900 text-sm">42</div>
            </div>
            
            <div className="pl-6 border-l border-slate-100">
              <div className="text-[11px] text-indigo-900/70 font-bold mb-1.5">Last Load</div>
              <div className="font-bold text-indigo-600 text-[13px] cursor-pointer hover:underline mb-0.5">PO-12546</div>
              <div className="text-[10px] text-slate-500">08/07/2025</div>
            </div>
            
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto pb-[1px]">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button 
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 transition-colors ${isActive ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
              >
                <Icon size={14} /> {t.id}
              </button>
            )
          })}
        </div>

        {activeTab === 'Contacts' && <ContactsTabView />}
        {activeTab === 'Billing Rules' && <CustomerBillingRulesTab />}
        {activeTab === 'Pricing' && <CustomerPricingTab />}
        {activeTab === 'Documents' && <CustomerDocumentsTab />}
        {activeTab === 'Activity' && <CustomerActivityTab />}

        {activeTab === 'Overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* LEFT COL (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Row 1: Company Info + Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Company Information */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                      <FileText size={16} className="text-indigo-600" /> Company Information
                    </h3>
                    <button onClick={() => openModal('editSection', 'Company Information')} onClick={() => openModal('editSection', 'Section')} className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"><Edit size={12}/> Edit</button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-xs">
                    <div><span className="text-slate-500 font-medium block mb-0.5">Trading Name</span><span className="font-bold text-slate-800">{customer?.name || 'ABC Motors Pty Ltd'}</span></div>
                    <div><span className="text-slate-500 font-medium block mb-0.5">Phone</span><span className="font-bold text-slate-800">{customer?.phone || '+61 2 9876 5432'}</span></div>
                    
                    <div><span className="text-slate-500 font-medium block mb-0.5">ABN</span><span className="font-bold text-slate-800">{customer?.abn || '12 345 678 901'}</span></div>
                    <div><span className="text-slate-500 font-medium block mb-0.5">Email</span><span className="font-bold text-slate-800 text-indigo-600 hover:underline cursor-pointer">{customer?.email || 'ops@abcmotors.com.au'}</span></div>
                    
                    <div><span className="text-slate-500 font-medium block mb-0.5">ACN</span><span className="font-bold text-slate-800">123 456 789</span></div>
                    <div><span className="text-slate-500 font-medium block mb-0.5">Website</span><span className="font-bold text-slate-800 text-indigo-600 hover:underline cursor-pointer">www.abcmotors.com.au</span></div>
                    
                    <div><span className="text-slate-500 font-medium block mb-0.5">Industry</span><span className="font-bold text-slate-800">Automotive</span></div>
                    <div><span className="text-slate-500 font-medium block mb-0.5">Customer Since</span><span className="font-bold text-slate-800">12 Feb 2022</span></div>
                    
                    <div className="col-span-1"><span className="text-slate-500 font-medium block mb-0.5">Address</span><span className="font-bold text-slate-800 leading-snug">25 Corporate Drive<br/>Epping NSW 2121<br/>Australia</span></div>
                    <div>
                      <div className="mb-3"><span className="text-slate-500 font-medium block mb-0.5">Status</span><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Active</span></div>
                      <div><span className="text-slate-500 font-medium block mb-0.5">Customer Type</span><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700">{customer?.type || 'Corporate'}</span></div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                      <Activity size={16} className="text-indigo-600" /> Quick Actions
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <button onClick={() => openModal('createLoad')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <Truck size={18} className="text-indigo-500 mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">Create Load</span>
                    </button>
                    <button onClick={() => setActiveTab('Activity')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <Eye size={18} className="text-slate-500 mb-2 group-hover:scale-110 transition-transform group-hover:text-indigo-500" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">View Loads</span>
                    </button>
                    <button onClick={() => openModal('createInvoice')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <Plus size={18} className="text-emerald-500 mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">Create Invoice</span>
                    </button>
                    
                    <button onClick={() => openModal('message')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <MessageSquare size={18} className="text-blue-500 mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">Send Message</span>
                    </button>
                    <button onClick={() => setActiveTab('Financials')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <FileText size={18} className="text-slate-500 mb-2 group-hover:scale-110 transition-transform group-hover:text-indigo-500" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">View Invoices</span>
                    </button>
                    <button onClick={() => openModal('editCustomer')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <Edit size={18} className="text-slate-500 mb-2 group-hover:scale-110 transition-transform group-hover:text-indigo-500" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">Edit Customer</span>
                    </button>
                    
                    <button onClick={() => openModal('addContact')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <UserPlus size={18} className="text-slate-500 mb-2 group-hover:scale-110 transition-transform group-hover:text-indigo-500" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">Add Contact</span>
                    </button>
                    <button onClick={() => openModal('uploadDoc')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <Upload size={18} className="text-slate-500 mb-2 group-hover:scale-110 transition-transform group-hover:text-indigo-500" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">Upload Document</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">
                      <MoreHorizontal size={18} className="text-slate-500 mb-2 group-hover:scale-110 transition-transform group-hover:text-indigo-500" />
                      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">More Actions</span>
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Row 2: Contacts + Transport Modules */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Contacts */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                      <Users size={16} className="text-indigo-600" /> Contacts
                    </h3>
                    <button onClick={() => openModal('addContact')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Add Contact</button>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Contact 1 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100 first:border-0 first:pt-0">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm shrink-0">JS</div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-sm truncate">John Smith</h4>
                          <div className="text-xs text-slate-500 truncate mt-0.5">Operations Manager</div>
                        </div>
                      </div>
                      <div className="px-4 flex justify-start sm:justify-center shrink-0">
                        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">Primary</span>
                      </div>
                      <div className="text-left sm:text-right text-xs space-y-2 shrink-0 min-w-0 ">
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Phone size={13} className="text-slate-400 shrink-0" /> <span className="truncate">0401 234 567</span></div>
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Mail size={13} className="text-slate-400 shrink-0" /> <span className="truncate">john.smith@abcmotors.com.au</span></div>
                      </div>
                    </div>
                    
                    {/* Contact 2 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">MK</div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-sm truncate">Michael King</h4>
                          <div className="text-xs text-slate-500 truncate mt-0.5">Accounts Manager</div>
                        </div>
                      </div>
                      <div className="px-4 flex justify-start sm:justify-center shrink-0">
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">Accounts</span>
                      </div>
                      <div className="text-left sm:text-right text-xs space-y-2 shrink-0 min-w-0 ">
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Phone size={13} className="text-slate-400 shrink-0" /> <span className="truncate">0412 345 678</span></div>
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Mail size={13} className="text-slate-400 shrink-0" /> <span className="truncate">michael.king@abcmotors.com.au</span></div>
                      </div>
                    </div>
                    
                    {/* Contact 3 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm shrink-0">SP</div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-sm truncate">Sarah Patel</h4>
                          <div className="text-xs text-slate-500 truncate mt-0.5">Logistics Coordinator</div>
                        </div>
                      </div>
                      <div className="px-4 flex justify-start sm:justify-center shrink-0">
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">Operations</span>
                      </div>
                      <div className="text-left sm:text-right text-xs space-y-2 shrink-0 min-w-0 ">
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Phone size={13} className="text-slate-400 shrink-0" /> <span className="truncate">0411 567 890</span></div>
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Mail size={13} className="text-slate-400 shrink-0" /> <span className="truncate">sarah.patel@abcmotors.com.au</span></div>
                      </div>
                    </div>
                    
                    {/* Contact 4 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-sm shrink-0">AH</div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-sm truncate">After Hours Contact</h4>
                          <div className="text-xs text-slate-500 truncate mt-0.5">Emergency Contact</div>
                        </div>
                      </div>
                      <div className="px-4 flex justify-start sm:justify-center shrink-0">
                        <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-100">After Hours</span>
                      </div>
                      <div className="text-left sm:text-right text-xs space-y-2 shrink-0 min-w-0 ">
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Phone size={13} className="text-slate-400 shrink-0" /> <span className="truncate">1800 123 456</span></div>
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Mail size={13} className="text-slate-400 shrink-0" /> <span className="truncate">afterhours@abcmotors.com.au</span></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <button onClick={() => setActiveTab('Contacts')} className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1">View All Contacts &rarr;</button>
                  </div>
                </div>

                {/* Transport Modules */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                      <Truck size={16} className="text-indigo-600" /> Transport Modules
                    </h3>
                    <button onClick={() => setActiveTab('Transport Modules')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">Manage Modules</button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 shrink-0"><Car size={16}/></div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-800 text-sm">Car Carrying</h4>
                            <span className="text-[10px] font-bold text-emerald-600">Enabled</span>
                          </div>
                          <p className="text-xs text-slate-500">Special requirements and rules configured</p>
                        </div>
                      </div>
                      <button className="text-xs font-bold text-indigo-600 hover:underline">View Details &rarr;</button>
                    </div>
                    
                    <div className="flex items-start justify-between pt-3 border-t border-slate-100">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 shrink-0"><Box size={16}/></div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-800 text-sm">General Freight</h4>
                            <span className="text-[10px] font-bold text-emerald-600">Enabled</span>
                          </div>
                          <p className="text-xs text-slate-500">Standard rates and rules applied</p>
                        </div>
                      </div>
                      <button className="text-xs font-bold text-indigo-600 hover:underline">View Details &rarr;</button>
                    </div>
                    
                    <div className="flex items-start justify-between pt-3 border-t border-slate-100">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500 shrink-0"><AlertCircle size={16}/></div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-800 text-sm">Dangerous Goods</h4>
                            <span className="text-[10px] font-bold text-slate-400">Disabled</span>
                          </div>
                          <p className="text-xs text-slate-500">Module not enabled for this customer</p>
                        </div>
                      </div>
                      <button onClick={() => openModal('enableModule')} className="text-xs font-bold text-indigo-600 hover:underline">Enable Module</button>
                    </div>
                    
                    <div className="flex items-start justify-between pt-3 border-t border-slate-100">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 shrink-0"><LayoutGrid size={16}/></div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-800 text-sm">Warehousing</h4>
                            <span className="text-[10px] font-bold text-emerald-600">Enabled</span>
                          </div>
                          <p className="text-xs text-slate-500">Storage and handling configured</p>
                        </div>
                      </div>
                      <button className="text-xs font-bold text-indigo-600 hover:underline">View Details &rarr;</button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Row 3: Recent Loads */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <h3 className="font-bold text-slate-900 text-sm">Recent Loads</h3>
                  <button onClick={() => setActiveTab('Activity')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All Loads &rarr;</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-white">
                        <th className="py-3 px-4">Load Ref</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Type</th>
                        <th className="py-3 px-4">Pickup</th>
                        <th className="py-3 px-4">Delivery</th>
                        <th className="py-3 px-4">Driver</th>
                        <th className="py-3 px-4">Pickup Date</th>
                        <th className="py-3 px-4">Delivery Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 text-xs">
                      <tr className="hover:bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-indigo-600 cursor-pointer">PO-12546</td>
                        <td className="py-3 px-4"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded">Active</span></td>
                        <td className="py-3 px-4 text-slate-600">Car Carrying</td>
                        <td className="py-3 px-4 font-medium text-slate-800">Melbourne</td>
                        <td className="py-3 px-4 font-medium text-slate-800">Brisbane</td>
                        <td className="py-3 px-4 text-slate-600">Mike Thompson</td>
                        <td className="py-3 px-4 text-slate-600">08/07/2025</td>
                        <td className="py-3 px-4 text-slate-600">09/07/2025</td>
                      </tr>
                      <tr className="hover:bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-indigo-600 cursor-pointer">PO-12540</td>
                        <td className="py-3 px-4"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded">Completed</span></td>
                        <td className="py-3 px-4 text-slate-600">Car Carrying</td>
                        <td className="py-3 px-4 font-medium text-slate-800">Sydney</td>
                        <td className="py-3 px-4 font-medium text-slate-800">Adelaide</td>
                        <td className="py-3 px-4 text-slate-600">David Wilson</td>
                        <td className="py-3 px-4 text-slate-600">02/07/2025</td>
                        <td className="py-3 px-4 text-slate-600">03/07/2025</td>
                      </tr>
                      <tr className="hover:bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-indigo-600 cursor-pointer">PO-12530</td>
                        <td className="py-3 px-4"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded">Completed</span></td>
                        <td className="py-3 px-4 text-slate-600">General Freight</td>
                        <td className="py-3 px-4 font-medium text-slate-800">Brisbane</td>
                        <td className="py-3 px-4 font-medium text-slate-800">Melbourne</td>
                        <td className="py-3 px-4 text-slate-600">Chris Lee</td>
                        <td className="py-3 px-4 text-slate-600">24/06/2025</td>
                        <td className="py-3 px-4 text-slate-600">25/06/2025</td>
                      </tr>
                      <tr className="hover:bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-indigo-600 cursor-pointer">PO-12515</td>
                        <td className="py-3 px-4"><span className="px-2 py-0.5 bg-rose-50 text-rose-700 font-bold rounded">Cancelled</span></td>
                        <td className="py-3 px-4 text-slate-600">Car Carrying</td>
                        <td className="py-3 px-4 font-medium text-slate-800">Sydney</td>
                        <td className="py-3 px-4 font-medium text-slate-800">Perth</td>
                        <td className="py-3 px-4 text-slate-400 italic">Not Assigned</td>
                        <td className="py-3 px-4 text-slate-600">12/06/2025</td>
                        <td className="py-3 px-4 text-slate-400">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
            
            {/* RIGHT COL (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Notes & Tags */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Star size={16} className="text-indigo-600" /> Notes & Tags
                  </h3>
                  <button onClick={() => openModal('editSection', 'Section')} className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"><Edit size={12}/> Edit</button>
                </div>
                
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-slate-500 mb-2">Internal Notes</h4>
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                    Priority customer. Regular car carrier runs. <br/><br/>
                    Weekly exports to Brisbane port.<br/><br/>
                    Requires advance booking for all pickups.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-xs font-bold text-slate-500 mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md">Car Carrying</span>
                    <span className="px-2.5 py-1 text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-100 rounded-md">VIP</span>
                    <span className="px-2.5 py-1 text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md">Regular</span>
                    <span className="px-2.5 py-1 text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200 rounded-md">Export</span>
                  </div>
                </div>
              </div>

              {/* Financial Summary */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <DollarSign size={16} className="text-indigo-600" /> Financial Summary
                  </h3>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                    <span className="text-slate-600">Outstanding (Overdue)</span>
                    <span className="font-bold text-rose-600">$12,450.00</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                    <span className="text-slate-600">Outstanding (Current)</span>
                    <span className="font-bold text-slate-900">$20,000.00</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-bold text-slate-900">Total Outstanding</span>
                    <span className="font-extrabold text-slate-900">$32,450.00</span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-slate-600">Credit Limit</span>
                    <span className="font-bold text-slate-900">$250,000.00</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-slate-600">Credit Available</span>
                    <span className="font-bold text-emerald-600">$217,550.00</span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-slate-600">Revenue (This Month)</span>
                    <span className="font-bold text-slate-900">$320,400.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Revenue (YTD)</span>
                    <span className="font-bold text-slate-900">$2,480,650.00</span>
                  </div>
                </div>
                
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button onClick={() => setActiveTab('Financials')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">View Financial Details &rarr;</button>
                </div>
              </div>

              {/* Special Instructions */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <FileText size={16} className="text-indigo-600" /> Special Instructions
                  </h3>
                  <button onClick={() => openModal('editSection', 'Section')} className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"><Edit size={12}/> Edit</button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                      <Truck size={14} className="text-indigo-500" /> Delivery Instructions
                    </h4>
                    <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                      Report to receiving office before unloading.<br/>Photo POD required for all deliveries.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                      <MapPin size={14} className="text-indigo-500" /> Site Requirements
                    </h4>
                    <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                      High visibility vest must be worn on site.<br/>Speed limit 10km/h within yard.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                      <CheckCircle size={14} className="text-indigo-500" /> Booking Requirements
                    </h4>
                    <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                      All deliveries must be booked 24hrs in advance.<br/>Contact operations for scheduling.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                      <Globe size={14} className="text-indigo-500" /> Access Information
                    </h4>
                    <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                      Main gate code: 2580#<br/>Please sign in at security.
                    </p>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-100 text-right">
                  <button onClick={() => setActiveTab('Instructions')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1">View All Instructions &rarr;</button>
                </div>
              </div>

            </div>
          </div>
        )}
        
        {/* Row 4: Recent Invoices & Documents & Activity (Bottom sections for Overview) */}
        {activeTab === 'Overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
            
            {/* Recent Invoices */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="font-bold text-slate-900 text-sm">Recent Invoices</h3>
                <button onClick={() => setActiveTab('Financials')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All Invoices &rarr;</button>
              </div>
              <div className="p-4">
                <table className="w-full text-left whitespace-nowrap">
                  <thead>
                    <tr className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="pb-3 px-2">Invoice #</th>
                      <th className="pb-3 px-2">Date</th>
                      <th className="pb-3 px-2 text-right">Amount</th>
                      <th className="pb-3 px-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-xs">
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-2 font-bold text-indigo-600 cursor-pointer">INV-2487</td>
                      <td className="py-2.5 px-2 text-slate-600">07/07/2025</td>
                      <td className="py-2.5 px-2 text-slate-800 font-bold text-right">$18,500.00</td>
                      <td className="py-2.5 px-2 text-right"><span className="px-2 py-0.5 bg-rose-50 text-rose-700 font-bold rounded">Unpaid</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-2 font-bold text-indigo-600 cursor-pointer">INV-2456</td>
                      <td className="py-2.5 px-2 text-slate-600">23/06/2025</td>
                      <td className="py-2.5 px-2 text-slate-800 font-bold text-right">$15,750.00</td>
                      <td className="py-2.5 px-2 text-right"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded">Paid</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-2 font-bold text-indigo-600 cursor-pointer">INV-2419</td>
                      <td className="py-2.5 px-2 text-slate-600">09/06/2025</td>
                      <td className="py-2.5 px-2 text-slate-800 font-bold text-right">$14,200.00</td>
                      <td className="py-2.5 px-2 text-right"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded">Paid</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-2 font-bold text-indigo-600 cursor-pointer">INV-2380</td>
                      <td className="py-2.5 px-2 text-slate-600">26/05/2025</td>
                      <td className="py-2.5 px-2 text-slate-800 font-bold text-right">$21,800.00</td>
                      <td className="py-2.5 px-2 text-right"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded">Paid</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Recent Activity */}
            <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Activity size={16} className="text-indigo-600" /> Recent Activity
                </h3>
                <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All</button>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex gap-3 relative">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 z-10"><CheckCircle size={14}/></div>
                  <div className="absolute left-4 top-8 bottom-[-16px] w-px bg-slate-100"></div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">Load PO-12546 completed</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">08/07/2025 09:15 AM</div>
                  </div>
                </div>
                <div className="flex gap-3 relative">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 z-10"><FileText size={14}/></div>
                  <div className="absolute left-4 top-8 bottom-[-16px] w-px bg-slate-100"></div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">Invoice INV-2487 created</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">07/07/2025 03:20 PM</div>
                  </div>
                </div>
                <div className="flex gap-3 relative">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 z-10"><DollarSign size={14}/></div>
                  <div className="absolute left-4 top-8 bottom-[-16px] w-px bg-slate-100"></div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">Payment received $18,500.00</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">05/07/2025 11:44 AM</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 z-10"><UserPlus size={14}/></div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">New contact Michael King added</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">02/07/2025 02:10 PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <File size={16} className="text-indigo-600" /> Documents
                </h3>
                <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All</button>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between p-2.5 border border-slate-100 rounded-lg hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-rose-500" />
                    <div>
                      <div className="text-xs font-bold text-slate-800">Master Service Agreement</div>
                      <div className="text-[10px] text-slate-500">PDF • 1.2 MB • 12/02/2022</div>
                    </div>
                  </div>
                  <button onClick={() => alert("Downloading document...")} className="text-slate-400 hover:text-indigo-600"><Download size={14} /></button>
                </div>
                <div className="flex items-center justify-between p-2.5 border border-slate-100 rounded-lg hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-rose-500" />
                    <div>
                      <div className="text-xs font-bold text-slate-800">Rate Card 2025</div>
                      <div className="text-[10px] text-slate-500">PDF • 420 KB • 01/01/2025</div>
                    </div>
                  </div>
                  <button onClick={() => alert("Downloading document...")} className="text-slate-400 hover:text-indigo-600"><Download size={14} /></button>
                </div>
                <div className="flex items-center justify-between p-2.5 border border-slate-100 rounded-lg hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-rose-500" />
                    <div>
                      <div className="text-xs font-bold text-slate-800">Insurance Certificate</div>
                      <div className="text-[10px] text-slate-500">PDF • 680 KB • 12/01/2025</div>
                    </div>
                  </div>
                  <button onClick={() => alert("Downloading document...")} className="text-slate-400 hover:text-indigo-600"><Download size={14} /></button>
                </div>
                <div className="flex items-center justify-between p-2.5 border border-slate-100 rounded-lg hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-rose-500" />
                    <div>
                      <div className="text-xs font-bold text-slate-800">Safety Requirements</div>
                      <div className="text-[10px] text-slate-500">PDF • 950 KB • 05/02/2025</div>
                    </div>
                  </div>
                  <button onClick={() => alert("Downloading document...")} className="text-slate-400 hover:text-indigo-600"><Download size={14} /></button>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    
            {/* Modals */}
      {/* Create Load Modal */}
      <DetailModal isOpen={modalState.type === 'createLoad'} onClose={closeModal} title="Create New Load">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <p className="text-xs text-slate-500 mb-2">New loads will be created in the Draft queue.</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Origin *</label>
              <input required placeholder="e.g. Sydney Depot" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Destination *</label>
              <input required placeholder="e.g. Canberra Branch" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Cargo Type *</label>
            <input required placeholder="e.g. Beverages, Electronics, Dry Goods" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Weight</label>
              <input placeholder="e.g. 6.2t" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Priority</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Assign Driver</label>
            <input placeholder="Driver name (optional)" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Notes</label>
            <textarea placeholder="Additional notes..." rows="2" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
          </div>
        </form>
      </DetailModal>

      {/* Message Modal */}
      <DetailModal isOpen={modalState.type === 'message'} onClose={closeModal} title="Send Message">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">To</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Sarah Mitchell (Account Manager)</option>
              <option>John Smith (Operations Manager)</option>
              <option>Primary Customer Contact</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Message</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="4" placeholder="Type your message here..."></textarea>
          </div>
        </form>
      </DetailModal>

      {/* Edit Customer Modal */}
      <DetailModal isOpen={modalState.type === 'editCustomer'} onClose={closeModal} title="Edit Customer Details">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Company Name</label>
            <input defaultValue={customer?.name || 'ABC Motors Pty Ltd'} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">ABN</label>
              <input defaultValue={customer?.abn || '12 345 678 901'} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">ACN</label>
              <input defaultValue="123 456 789" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Account Category</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option value="Strategic">Strategic Account</option>
              <option value="Standard">Standard Account</option>
              <option value="Enterprise">Enterprise</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Billing Terms</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                <option value="30">30 Days EOM</option>
                <option value="14">14 Days EOM</option>
                <option value="7">7 Days EOM</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Credit Limit ($)</label>
              <input type="number" defaultValue="250000" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
        </form>
      </DetailModal>

      {/* Edit Section Modal */}
      <DetailModal isOpen={modalState.type === 'editSection'} onClose={closeModal} title={`Edit ${modalState.data || 'Section'}`}>
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <p className="text-sm text-slate-600 mb-4">Make changes to the {modalState.data} section.</p>
          <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="5" defaultValue="Existing content..." />
        </form>
      </DetailModal>

      {/* Add Contact Modal */}
      <DetailModal isOpen={modalState.type === 'addContact'} onClose={closeModal} title="Add New Contact">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">First Name</label>
              <input required placeholder="First Name" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Last Name</label>
              <input required placeholder="Last Name" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Role / Job Title</label>
            <input required placeholder="e.g. Accounts Manager" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
            <input required type="email" placeholder="email@company.com" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone Number</label>
            <input required type="tel" placeholder="0400 000 000" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input type="checkbox" id="isPrimary" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
            <label htmlFor="isPrimary" className="text-xs text-slate-700 font-medium">Set as Primary Contact</label>
          </div>
        </form>
      </DetailModal>

      {/* Add Note Modal */}
      <DetailModal isOpen={modalState.type === 'addNote'} onClose={closeModal} title="Add Note">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Note Content</label>
            <textarea required className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="4" placeholder="Enter note..."></textarea>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Tag</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Account Update</option>
              <option>Issue Log</option>
              <option>Meeting</option>
            </select>
          </div>
        </form>
      </DetailModal>

      {/* Enable Module Modal */}
      <DetailModal isOpen={modalState.type === 'enableModule'} onClose={closeModal} title="Enable Module">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <p className="text-sm text-slate-600 mb-4">Select a new transport module to enable for this customer.</p>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Module Type</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Refrigerated Freight</option>
              <option>Car Carrying</option>
              <option>Heavy Haulage</option>
              <option>Livestock</option>
            </select>
          </div>
        </form>
      </DetailModal>

      {/* Upload Document Modal */}
      <DetailModal isOpen={modalState.type === 'uploadDoc'} onClose={closeModal} title="Upload Document">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/50 rounded-xl p-8 flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:bg-indigo-50 transition-colors">
            <Upload size={32} className="mb-3 text-indigo-400" />
            <p className="text-sm font-bold text-slate-700 mb-1">Click to browse or drag file here</p>
            <p className="text-xs text-slate-500">Supports PDF, JPG, PNG up to 10MB</p>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Document Type</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Contract</option>
              <option>Insurance</option>
              <option>Compliance</option>
              <option>Other</option>
            </select>
          </div>
        </form>
      </DetailModal>

      {/* Create Invoice Modal (For Quick Actions) */}
      <DetailModal isOpen={modalState.type === 'createInvoice'} onClose={closeModal} title="Create Invoice">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <p className="text-sm text-slate-600 mb-2">Generate a new invoice for outstanding loads.</p>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Invoice Date</label>
            <input type="date" required className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Due Date</label>
            <input type="date" required className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </form>
      </DetailModal>
</div>
  );
}
