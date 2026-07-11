import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { DollarSign, Settings, Plus, Edit, Trash2, Check, XCircle, Info, ChevronRight, Copy, Download, Upload, Calendar, Search, MapPin, Truck, Shield, Activity, FileText, CheckCircle, Lock, Eye, RefreshCw, X } from 'lucide-react';

const DetailModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">{title}</h2>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        {children}
      </div>
    </div>
  , document.body);
};


const SimpleModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 animate-fade-in">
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
    </div>
  );
};

const CustomerPricingTab = () => {
  const [modalState, setModalState] = useState({ type: null, data: null });
  const openModal = (type, data = null) => setModalState({ type, data });
  const closeModal = () => setModalState({ type: null, data: null });

  const [activeSubTab, setActiveSubTab] = useState('Lane Pricing');

  const [applyTemplateOpen, setApplyTemplateOpen] = useState(false);
  const [importPricingOpen, setImportPricingOpen] = useState(false);
  const [addRuleOpen, setAddRuleOpen] = useState(false);


  const lanePricing = [
    { id: 1, from: 'Sydney (NSW)', to: 'Melbourne (VIC)', type: 'Interstate', dist: '877 KM', base: '$450.00', gst: '10%', min: '$450.00', effFrom: '01/07/2025', effTo: '30/06/2026', status: 'Active' },
    { id: 2, from: 'Sydney (NSW)', to: 'Brisbane (QLD)', type: 'Interstate', dist: '925 KM', base: '$620.00', gst: '10%', min: '$620.00', effFrom: '01/07/2025', effTo: '30/06/2026', status: 'Active' },
    { id: 3, from: 'Melbourne (VIC)', to: 'Adelaide (SA)', type: 'Interstate', dist: '726 KM', base: '$480.00', gst: '10%', min: '$480.00', effFrom: '01/07/2025', effTo: '30/06/2026', status: 'Active' },
    { id: 4, from: 'Sydney (NSW)', to: 'Perth (WA)', type: 'Interstate', dist: '3,931 KM', base: '$1,850.00', gst: '10%', min: '$1,850.00', effFrom: '01/07/2025', effTo: '30/06/2026', status: 'Active' },
  ];

  const vehiclePricing = [
    { id: 1, type: 'Sedan / Hatchback', base: '$450.00', surPercent: '0%', surAmt: '$0.00', final: '$450.00', min: '$450.00', status: 'Active' },
    { id: 2, type: 'SUV', base: '$500.00', surPercent: '11.11%', surAmt: '$50.00', final: '$500.00', min: '$500.00', status: 'Active' },
    { id: 3, type: '4WD / Ute', base: '$580.00', surPercent: '28.89%', surAmt: '$130.00', final: '$580.00', min: '$580.00', status: 'Active' },
    { id: 4, type: 'Van / People Mover', base: '$560.00', surPercent: '24.44%', surAmt: '$110.00', final: '$560.00', min: '$560.00', status: 'Active' },
    { id: 5, type: 'Luxury / Performance', base: '$680.00', surPercent: '51.11%', surAmt: '$230.00', final: '$680.00', min: '$680.00', status: 'Active' },
  ];

  const rateCards = [
    { id: 1, name: 'Waiting Time', unit: 'Per 15 Min', rate: '$25.00', gst: '10%', applies: 'All Loads', status: 'Active' },
    { id: 2, name: 'Loading / Unloading', unit: 'Per Stop', rate: '$65.00', gst: '10%', applies: 'All Stops', status: 'Active' },
    { id: 3, name: 'Wash / Clean', unit: 'Per Vehicle', rate: '$80.00', gst: '10%', applies: 'All Loads', status: 'Active' },
    { id: 4, name: 'Re-delivery Fee', unit: 'Per Delivery', rate: '$95.00', gst: '10%', applies: 'All Loads', status: 'Active' },
    { id: 5, name: 'Inspection Fee', unit: 'Per Vehicle', rate: '$35.00', gst: '10%', applies: 'All Loads', status: 'Active' },
  ];

  const subTabs = ['Lane Pricing', 'Vehicle Type Pricing', 'Rate Cards & Charges', 'Surcharges', 'Accessorial Charges', 'Discounts & Rebates', 'Minimum Charges', 'Pricing History'];

  return (
    <div className="space-y-6 pb-12 text-slate-800">
      
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">Configure all rates, price lists and chargeable items for ABC Motors Pty Ltd. Prices are used when creating loads and generating invoices.</p>
        <button className="text-indigo-600 font-bold text-xs flex items-center gap-1 hover:text-indigo-800 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm">
          <Eye size={14} /> Preview Pricing Matrix
        </button>
      </div>

      {/* Top Filters & Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Niche / Business Type</label>
            <select className="w-full sm:w-48 px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-800 bg-slate-50 focus:bg-white outline-none focus:border-indigo-500 transition-colors">
              <option>Car Carrying</option>
              <option>General Freight</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Pricing Template</label>
            <div className="flex items-center gap-2">
              <select className="w-full sm:w-56 px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-800 bg-slate-50 focus:bg-white outline-none focus:border-indigo-500 transition-colors">
                <option>Standard National Template</option>
                <option>Custom Template</option>
              </select>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700">Applied <Check size={10} className="inline ml-0.5"/></span>
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Effective Date Range</label>
            <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-800 bg-white">
              <span className="text-slate-400">01/07/2025 - 30/06/2026</span>
              <Calendar size={14} className="text-slate-400" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center gap-2 hover:bg-indigo-100 transition-colors">
            <RefreshCw size={14} /> Apply Template
          </button>
          <button className="px-4 py-2 text-sm font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center gap-2 hover:bg-indigo-100 transition-colors">
            <Upload size={14} /> Import Pricing
          </button>
          <button className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg flex items-center gap-2 hover:bg-indigo-700 shadow-sm transition-colors">
            <Plus size={14} /> Add Pricing Rule
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Sub Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="flex items-center border-b border-slate-100 overflow-x-auto hide-scrollbar">
              {subTabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveSubTab(tab)}
                  className={`px-5 py-3 text-sm font-bold whitespace-nowrap shrink-0 transition-colors border-b-2 ${activeSubTab === tab ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:text-slate-800'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Lane Pricing Table */}
            <div className="p-0 border-b border-slate-100">
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Lane Pricing ({lanePricing.length})</h3>
                  <p className="text-[11px] text-slate-500">Set rates for common lanes and routes.</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="bg-slate-50 border-y border-slate-100 text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      <th className="px-4 py-2">From</th>
                      <th className="px-4 py-2">To</th>
                      <th className="px-4 py-2">Route Type</th>
                      <th className="px-4 py-2 text-right">Distance (KM)</th>
                      <th className="px-4 py-2 text-right">Base Rate (ex GST)</th>
                      <th className="px-4 py-2 text-right">GST</th>
                      <th className="px-4 py-2 text-right">Min Charge</th>
                      <th className="px-4 py-2">Effective From</th>
                      <th className="px-4 py-2">Effective To</th>
                      <th className="px-4 py-2">Status</th>
                      <th className="px-4 py-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[11px]">
                    {lanePricing.map((l, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 font-bold text-slate-800 flex items-center gap-1.5"><MapPin size={12} className="text-indigo-600"/> {l.from}</td>
                        <td className="px-4 py-2.5 font-bold text-slate-800"><span className="flex items-center gap-1.5"><MapPin size={12} className="text-rose-500"/> {l.to}</span></td>
                        <td className="px-4 py-2.5 text-slate-600">{l.type}</td>
                        <td className="px-4 py-2.5 text-slate-600 text-right">{l.dist}</td>
                        <td className="px-4 py-2.5 font-bold text-slate-800 text-right">{l.base}</td>
                        <td className="px-4 py-2.5 text-slate-600 text-right">{l.gst}</td>
                        <td className="px-4 py-2.5 font-bold text-slate-700 text-right">{l.min}</td>
                        <td className="px-4 py-2.5 text-slate-500">{l.effFrom}</td>
                        <td className="px-4 py-2.5 text-slate-500">{l.effTo}</td>
                        <td className="px-4 py-2.5">
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{l.status}</span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <div className="flex items-center justify-end gap-2 text-slate-400">
                            <Edit size={12} className="hover:text-indigo-600 cursor-pointer" />
                            <Copy size={12} className="hover:text-slate-600 cursor-pointer" />
                            <Trash2 size={12} className="hover:text-red-600 cursor-pointer" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-3 bg-white">
                <button onClick={() => openModal('addLane')} className="text-indigo-600 font-bold text-[11px] flex items-center gap-1 hover:text-indigo-800">
                  <Plus size={12} /> Add Lane Price
                </button>
              </div>
            </div>

            {/* Grid for Vehicle Types & Rate Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-slate-100">
              
              {/* Vehicle Type Pricing */}
              <div className="border-r border-slate-100 flex flex-col">
                <div className="p-4 flex items-center justify-between border-b border-slate-100 bg-slate-50/50">
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">Vehicle Type Pricing - Sydney <ChevronRight size={10} className="inline text-slate-400"/> Melbourne</h3>
                    <p className="text-[11px] text-slate-500">Vehicle type rates override base lane price when applied.</p>
                  </div>
                  <button onClick={() => openModal('addVehicle')} className="text-indigo-600 font-bold text-[11px] flex items-center gap-1 hover:text-indigo-800 border border-indigo-100 px-2 py-1 rounded bg-white">
                    <Plus size={10} /> Add Vehicle Type
                  </button>
                </div>
                <div className="flex-1 overflow-x-auto">
                  <table className="w-full text-left border-collapse whitespace-nowrap">
                    <thead>
                      <tr className="bg-white border-b border-slate-100 text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                        <th className="px-4 py-2">Vehicle Type</th>
                        <th className="px-4 py-2 text-right">Base Price (ex GST)</th>
                        <th className="px-4 py-2 text-right">Surcharge %</th>
                        <th className="px-4 py-2 text-right">Surcharge Amt</th>
                        <th className="px-4 py-2 text-right">Final Price (ex GST)</th>
                        <th className="px-4 py-2 text-right">Min Charge</th>
                        <th className="px-4 py-2">Status</th>
                        <th className="px-4 py-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px]">
                      {vehiclePricing.map((v, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="px-4 py-2 font-bold text-slate-800 flex items-center gap-1.5"><Truck size={12} className="text-slate-400"/> {v.type}</td>
                          <td className="px-4 py-2 text-slate-600 text-right">{v.base}</td>
                          <td className="px-4 py-2 text-slate-600 text-right">{v.surPercent}</td>
                          <td className="px-4 py-2 text-slate-600 text-right">{v.surAmt}</td>
                          <td className="px-4 py-2 font-bold text-slate-800 text-right">{v.final}</td>
                          <td className="px-4 py-2 font-bold text-slate-700 text-right">{v.min}</td>
                          <td className="px-4 py-2">
                            <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{v.status}</span>
                          </td>
                          <td className="px-4 py-2 text-right">
                            <div className="flex items-center justify-end gap-2 text-slate-400">
                              <Edit size={12} className="hover:text-indigo-600 cursor-pointer" />
                              <Trash2 size={12} className="hover:text-red-600 cursor-pointer" />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-3 bg-slate-50/50 border-t border-slate-100">
                  <button className="text-indigo-600 font-bold text-[11px] hover:text-indigo-800">
                    View All Vehicle Types (15)
                  </button>
                </div>
              </div>

              {/* Rate Cards & Charges */}
              <div className="flex flex-col">
                <div className="p-4 flex items-center justify-between border-b border-slate-100 bg-slate-50/50">
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">Rate Cards & Charges (5)</h3>
                    <p className="text-[11px] text-slate-500">Standard chargeable items and rates.</p>
                  </div>
                  <button onClick={() => openModal('addCharge')} className="text-indigo-600 font-bold text-[11px] flex items-center gap-1 hover:text-indigo-800 border border-indigo-100 px-2 py-1 rounded bg-white">
                    <Plus size={10} /> Add Charge
                  </button>
                </div>
                <div className="flex-1 overflow-x-auto">
                  <table className="w-full text-left border-collapse whitespace-nowrap">
                    <thead>
                      <tr className="bg-white border-b border-slate-100 text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                        <th className="px-4 py-2">Charge Name</th>
                        <th className="px-4 py-2">Unit</th>
                        <th className="px-4 py-2 text-right">Rate (ex GST)</th>
                        <th className="px-4 py-2 text-right">GST</th>
                        <th className="px-4 py-2">Applies To</th>
                        <th className="px-4 py-2">Status</th>
                        <th className="px-4 py-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px]">
                      {rateCards.map((r, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="px-4 py-2 font-bold text-slate-800">{r.name}</td>
                          <td className="px-4 py-2 text-slate-600">{r.unit}</td>
                          <td className="px-4 py-2 font-bold text-slate-800 text-right">{r.rate}</td>
                          <td className="px-4 py-2 text-slate-600 text-right">{r.gst}</td>
                          <td className="px-4 py-2 text-slate-600">{r.applies}</td>
                          <td className="px-4 py-2">
                            <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{r.status}</span>
                          </td>
                          <td className="px-4 py-2 text-right">
                            <div className="flex items-center justify-end gap-2 text-slate-400">
                              <Edit size={12} className="hover:text-indigo-600 cursor-pointer" />
                              <Trash2 size={12} className="hover:text-red-600 cursor-pointer" />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-3 bg-slate-50/50 border-t border-slate-100">
                  <button className="text-indigo-600 font-bold text-[11px] hover:text-indigo-800">
                    View All Rate Cards & Charges (5)
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Pricing Notes */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex gap-3 text-xs">
            <Info size={18} className="text-indigo-600 shrink-0 mt-0.5" />
            <div className="w-full">
              <h4 className="font-bold text-indigo-900 mb-2">Pricing Notes</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-indigo-800">
                <ul className="list-disc pl-4 space-y-1">
                  <li>Prices are exclusive of GST unless stated.</li>
                  <li>Vehicle type pricing overrides lane base price when applied.</li>
                </ul>
                <ul className="list-disc pl-4 space-y-1">
                  <li>All prices are validated when creating loads.</li>
                  <li>Dispatch will be warned if no pricing rule exists for a load.</li>
                </ul>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Effective dates control which prices are used on the invoice date.</li>
                  <li>Overrides entered during load creation are tracked in Activity.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Pricing Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-slate-800 text-sm">Pricing Summary</h3>
            </div>
            <div className="p-4 space-y-3 text-xs">
              <div className="flex justify-between items-center"><span className="text-slate-500">Lane Prices</span><span className="font-bold">4 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Vehicle Type Rules</span><span className="font-bold">5 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Rate Cards / Charges</span><span className="font-bold">5 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Surcharges</span><span className="font-bold">4 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Accessorial Charges</span><span className="font-bold">6 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Discounts / Rebates</span><span className="font-bold">2 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Minimum Charges</span><span className="font-bold">3 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Pricing Overrides</span><span className="font-bold">1 Active</span></div>
              <div className="pt-2 mt-2 border-t border-slate-100 space-y-2">
                <div className="flex justify-between items-center"><span className="text-slate-500">Last Updated</span><span className="font-bold text-[10px]">08/07/2025 10:24 AM</span></div>
                <div className="flex justify-between items-center"><span className="text-slate-500">Updated By</span><span className="font-bold">Sarah Mitchell</span></div>
              </div>
              <div className="pt-4 mt-2 border-t border-slate-100">
                <button className="w-full text-indigo-600 font-bold text-xs flex justify-center items-center gap-2 py-2 rounded border border-indigo-100 bg-indigo-50 hover:bg-indigo-100 transition-colors">
                  <Eye size={14} /> View Full Pricing Matrix
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-slate-800 text-sm">Quick Actions</h3>
            </div>
            <div className="p-2 space-y-1">
              <button onClick={() => openModal('addLane')} className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Lane Price</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button onClick={() => openModal('addVehicle')} className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Vehicle Type Pricing</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button onClick={() => openModal('addCharge')} className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Rate Card / Charge</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Surcharge</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Accessorial Charge</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Discount / Rebate</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Copy size={14} className="text-indigo-600"/> Copy Prices from Another Customer</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><FileText size={14} className="text-indigo-600"/> Pricing History & Audit Log</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Download size={14} className="text-indigo-600"/> Export Pricing to Excel</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Modals placeholders */}
      <DetailModal isOpen={modalState.type === 'addLane'} onClose={closeModal} title="Add Lane Price">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">From Location</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Sydney" /></div>
              <div><label className="block text-xs font-bold mb-1">To Location</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Melbourne" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Base Rate (ex GST)</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="$" /></div>
              <div><label className="block text-xs font-bold mb-1">Min Charge</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="$" /></div>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Add Lane</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'addVehicle'} onClose={closeModal} title="Add Vehicle Type Pricing">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 space-y-4">
            <div><label className="block text-xs font-bold mb-1">Vehicle Type</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Sedan / Hatchback</option><option>SUV</option><option>4WD / Ute</option></select></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Surcharge %</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="%" /></div>
              <div><label className="block text-xs font-bold mb-1">Surcharge Amt</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="$" /></div>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Add Vehicle</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'addCharge'} onClose={closeModal} title="Add Rate Card / Charge">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 space-y-4">
            <div><label className="block text-xs font-bold mb-1">Charge Name</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Wash / Clean" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Rate</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="$" /></div>
              <div><label className="block text-xs font-bold mb-1">Unit</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Per Vehicle</option><option>Per Load</option></select></div>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Add Charge</button>
          </div>
        </form>
      </DetailModal>

    </div>
  );
};

export default CustomerPricingTab;
