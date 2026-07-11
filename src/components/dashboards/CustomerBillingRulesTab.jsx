import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { FileText, DollarSign, Settings, Plus, Edit, Trash2, Mail, Link, Eye, Check, XCircle, Info, ChevronRight, Copy, RefreshCw, Download, FileType, CheckCircle, Shield, Briefcase, Navigation, Calculator, Star, Phone, Lock } from 'lucide-react';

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

const CustomerBillingRulesTab = () => {
  const [modalState, setModalState] = useState({ type: null, data: null });
  const openModal = (type, data = null) => setModalState({ type, data });
  const closeModal = () => setModalState({ type: null, data: null });

  // State
  const [pricingRules, setPricingRules] = useState([
    { id: 1, desc: 'Base Rate - Car Carrying', rate: '$2.20', unit: 'Per KM', applies: 'All Car Carrying Loads', status: 'Active' },
    { id: 2, desc: 'Per Car Rate', rate: '$105.00', unit: 'Per Car', applies: 'Car Carrying Loads', status: 'Active' },
    { id: 3, desc: 'Loading / Unloading', rate: '$65.00', unit: 'Per Stop', applies: 'All Stops', status: 'Active' },
    { id: 4, desc: 'Wait Time', rate: '$95.00', unit: 'Per Hour', applies: 'After 30 mins', status: 'Active' },
  ]);

  const [surcharges, setSurcharges] = useState([
    { id: 1, desc: 'Fuel Levy', calc: '% of Base Rate', rate: '13.30%', applies: 'All Loads', status: 'Active' },
    { id: 2, desc: 'Security Surcharge', calc: 'Flat Rate', rate: '$45.00', applies: 'All Loads', status: 'Active' },
    { id: 3, desc: 'Weekend Surcharge', calc: '% of Base Rate', rate: '15.00%', applies: 'Sat - Sun', status: 'Active' },
    { id: 4, desc: 'After Hours Surcharge', calc: 'Flat Rate', rate: '$85.00', applies: 'After 6:00 PM', status: 'Active' },
  ]);

  const [billingConditions, setBillingConditions] = useState({
    'Invoice per Load': true,
    'Combine Loads': false,
    'Include POD': true,
    'Time Charges': true,
    'Tolls & Parking': true,
    'Damage Recovery': true,
    'Credit Notes': true,
    'Price Override': true,
  });

  const conditionDesc = {
    'Invoice per Load': 'One invoice will be generated for each load.',
    'Combine Loads': 'Loads within the same period will be combined per invoice.',
    'Include POD': 'POD must be submitted before invoice is generated.',
    'Time Charges': 'Wait time charges apply after 30 minutes.',
    'Tolls & Parking': 'Billed at cost + 10% admin fee.',
    'Damage Recovery': 'Billed at actual cost with supporting documents.',
    'Credit Notes': 'Only Accounts can create credit notes.',
    'Price Override': 'Dispatch can override rates with approval.'
  };

  const [invoicePrefs, setInvoicePrefs] = useState({
    'Email': true,
    'Portal': false,
    'Mail': false,
    'PDF Attachment': true
  });

  const invoicePrefsDesc = {
    'Email': 'Send invoices to accounts email',
    'Portal': 'Available in customer portal',
    'Mail': 'Post invoices to billing address',
    'PDF Attachment': 'Attach PDF invoice to email'
  };

  const [paymentTerms, setPaymentTerms] = useState({
    terms: '30 Days End of Month',
    freq: 'Fortnightly',
    day: 'Monday',
    rounding: 'Nearest $0.05',
    minAmt: '$150.00',
    autoGen: true
  });

  const toggleCondition = (key) => setBillingConditions(prev => ({ ...prev, [key]: !prev[key] }));
  const togglePref = (key) => setInvoicePrefs(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-6 pb-12 text-slate-800">
      
      {/* Top action bar if needed (often handled by parent) */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">Configure how this customer is billed. These rules are used automatically when creating invoices.</p>
        <button className="text-indigo-600 font-bold text-xs flex items-center gap-1 hover:text-indigo-800 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm">
          <Eye size={14} /> Preview Invoice Example
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Main Content */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Row 1: Pricing & Fuel Levy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Pricing & Rate Structure */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <FileText size={16} className="text-indigo-600" /> 1. Pricing & Rate Structure
                </h3>
              </div>
              <div className="flex-1 overflow-x-auto">
                <table className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      <th className="px-4 py-3">Description</th>
                      <th className="px-4 py-3">Rate (Ex. GST)</th>
                      <th className="px-4 py-3">Unit</th>
                      <th className="px-4 py-3">Applies To</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[11px]">
                    {pricingRules.map((r, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 font-bold text-slate-800">{r.desc}</td>
                        <td className="px-4 py-2.5 font-bold text-slate-700">{r.rate}</td>
                        <td className="px-4 py-2.5 text-slate-600">{r.unit}</td>
                        <td className="px-4 py-2.5 text-slate-600">{r.applies}</td>
                        <td className="px-4 py-2.5">
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{r.status}</span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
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
              <div className="p-3 border-t border-slate-100">
                <button onClick={() => openModal('addRule')} className="text-indigo-600 font-bold text-[11px] flex items-center gap-1 hover:text-indigo-800">
                  <Plus size={12} /> Add Pricing Rule
                </button>
              </div>
            </div>

            {/* Fuel Levy & Surcharges */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <Calculator size={16} className="text-indigo-600" /> 2. Fuel Levy & Surcharges
                </h3>
              </div>
              <div className="flex-1 overflow-x-auto">
                <table className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      <th className="px-4 py-3">Description</th>
                      <th className="px-4 py-3">Calculation</th>
                      <th className="px-4 py-3">Rate / %</th>
                      <th className="px-4 py-3">Applies To</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[11px]">
                    {surcharges.map((s, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 font-bold text-slate-800">{s.desc}</td>
                        <td className="px-4 py-2.5 text-slate-600">{s.calc}</td>
                        <td className="px-4 py-2.5 font-bold text-slate-700">{s.rate}</td>
                        <td className="px-4 py-2.5 text-slate-600">{s.applies}</td>
                        <td className="px-4 py-2.5">
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{s.status}</span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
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
              <div className="p-3 border-t border-slate-100">
                <button onClick={() => openModal('addSurcharge')} className="text-indigo-600 font-bold text-[11px] flex items-center gap-1 hover:text-indigo-800">
                  <Plus size={12} /> Add Surcharge
                </button>
              </div>
            </div>

          </div>

          {/* Row 2: 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 3. Payment Terms & Invoicing */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
              <div className="p-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <DollarSign size={16} className="text-indigo-600" /> 3. Payment Terms & Invoicing
                </h3>
              </div>
              <div className="p-4 space-y-3 flex-1 text-xs">
                <div className="flex items-center justify-between"><span className="text-slate-600 flex items-center gap-2"><Briefcase size={14}/> Payment Terms</span><span className="font-bold">{paymentTerms.terms}</span></div>
                <div className="flex items-center justify-between"><span className="text-slate-600 flex items-center gap-2"><RefreshCw size={14}/> Invoice Frequency</span><span className="font-bold">{paymentTerms.freq}</span></div>
                <div className="flex items-center justify-between"><span className="text-slate-600 flex items-center gap-2"><ChevronRight size={14}/> Invoice Day</span><span className="font-bold">{paymentTerms.day}</span></div>
                <div className="flex items-center justify-between"><span className="text-slate-600 flex items-center gap-2"><Calculator size={14}/> Rounding</span><span className="font-bold">{paymentTerms.rounding}</span></div>
                <div className="flex items-center justify-between"><span className="text-slate-600 flex items-center gap-2"><FileText size={14}/> Minimum Invoice Amount</span><span className="font-bold">{paymentTerms.minAmt}</span></div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100"><span className="text-slate-600 flex items-center gap-2 font-bold"><Lock size={14}/> Auto Invoice Generation</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[10px] uppercase text-indigo-600">{paymentTerms.autoGen ? 'Enabled' : 'Disabled'}</span>
                    <div className={`w-8 h-4 rounded-full flex items-center p-0.5 cursor-pointer ${paymentTerms.autoGen ? 'bg-indigo-500 justify-end' : 'bg-slate-200 justify-start'}`} onClick={() => setPaymentTerms(p => ({...p, autoGen: !p.autoGen}))}><div className="w-3 h-3 bg-white rounded-full shadow-sm"></div></div>
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-slate-100">
                <button onClick={() => openModal('editTerms')} className="text-indigo-600 font-bold text-[11px] flex items-center gap-1 hover:text-indigo-800">
                  <Edit size={12} /> Edit Payment Terms
                </button>
              </div>
            </div>

            {/* 4. Billing Rules & Conditions */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
              <div className="p-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <Shield size={16} className="text-indigo-600" /> 4. Billing Rules & Conditions
                </h3>
              </div>
              <div className="p-4 space-y-2 flex-1 text-xs">
                {Object.keys(billingConditions).map(key => (
                  <div key={key} className="flex items-start gap-3">
                    <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center text-white shrink-0 cursor-pointer ${billingConditions[key] ? 'bg-indigo-600' : 'border border-slate-300'}`} onClick={() => toggleCondition(key)}>
                      {billingConditions[key] && <Check size={10} strokeWidth={4}/>}
                    </div>
                    <div>
                      <div className="font-bold text-slate-800 cursor-pointer" onClick={() => toggleCondition(key)}>{key}</div>
                      <div className="text-[10px] text-slate-500">{conditionDesc[key]}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-slate-100">
                <button onClick={() => openModal('editConditions')} className="text-indigo-600 font-bold text-[11px] flex items-center gap-1 hover:text-indigo-800">
                  <Edit size={12} /> Edit Conditions
                </button>
              </div>
            </div>

            {/* 5. Invoicing Contacts */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
              <div className="p-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <Mail size={16} className="text-indigo-600" /> 5. Invoicing Contacts
                </h3>
              </div>
              <div className="p-4 space-y-4 flex-1 text-xs">
                <div>
                  <h4 className="font-bold text-[10px] uppercase tracking-wider text-slate-500 mb-2">Primary Accounts Contact</h4>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 bg-blue-100 text-blue-700">MK</div>
                    <div className="flex-1">
                      <div className="font-bold text-slate-900 text-sm">Michael King</div>
                      <div className="text-slate-500 text-[10px]">Accounts Manager</div>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center gap-2 text-slate-600 text-[11px]"><Mail size={12} className="text-slate-400"/> michael.king@abcmotors.com.au</div>
                    <div className="flex items-center gap-2 text-slate-600 text-[11px]"><Phone size={12} className="text-slate-400"/> 0412 345 678</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <h4 className="font-bold text-[10px] uppercase tracking-wider text-slate-500 mb-2">Invoice Delivery Preference</h4>
                  <div className="space-y-2">
                    {Object.keys(invoicePrefs).map(key => (
                      <div key={key} className="flex items-start gap-3">
                        <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center text-white shrink-0 cursor-pointer ${invoicePrefs[key] ? 'bg-indigo-600' : 'border border-slate-300'}`} onClick={() => togglePref(key)}>
                          {invoicePrefs[key] && <Check size={10} strokeWidth={4}/>}
                        </div>
                        <div>
                          <div className="font-bold text-slate-800 cursor-pointer" onClick={() => togglePref(key)}>{key}</div>
                          <div className="text-[10px] text-slate-500">{invoicePrefsDesc[key]}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-slate-100">
                <button onClick={() => openModal('editContacts')} className="text-indigo-600 font-bold text-[11px] flex items-center gap-1 hover:text-indigo-800">
                  <Edit size={12} /> Edit Contacts
                </button>
              </div>
            </div>

          </div>

          {/* Important Notes */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex gap-3 text-xs">
            <Info size={18} className="text-indigo-600 shrink-0 mt-0.5" />
            <div className="w-full">
              <h4 className="font-bold text-indigo-900 mb-2">Important Notes</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-indigo-800">
                <ul className="list-disc pl-4 space-y-1">
                  <li>These billing rules will be applied automatically when invoicing this customer.</li>
                  <li>Changes to billing rules will only affect new invoices, not existing ones.</li>
                </ul>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Dispatch can override rates at load level if permission is existing ones.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Billing Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-slate-800 text-sm">Billing Summary</h3>
            </div>
            <div className="p-4 space-y-3 text-xs">
              <div className="flex justify-between items-center"><span className="text-slate-500">Pricing Rules</span><span className="font-bold">4 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Surcharges</span><span className="font-bold">4 Active</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Payment Terms</span><span className="font-bold">30 Days EOM</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Invoice Frequency</span><span className="font-bold">Fortnightly</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Rounding</span><span className="font-bold">Nearest $0.05</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Minimum Invoice</span><span className="font-bold">$150.00</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Tax</span><span className="font-bold">GST 10%</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Currency</span><span className="font-bold">AUD</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Price Override</span><span className="font-bold">Allowed (By Dispatch)</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Auto Invoice</span><span className="font-bold">Enabled</span></div>
              
              <div className="pt-4 mt-2 border-t border-slate-100">
                <button className="w-full text-indigo-600 font-bold text-xs flex justify-center items-center gap-2 py-2 rounded border border-indigo-100 bg-indigo-50 hover:bg-indigo-100 transition-colors">
                  <Eye size={14} /> View Invoice Example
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
              <button onClick={() => openModal('addRule')} className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Pricing Rule</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button onClick={() => openModal('addSurcharge')} className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Surcharge</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button onClick={() => openModal('editTerms')} className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Edit size={14} className="text-indigo-600"/> Edit Payment Terms</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Eye size={14} className="text-indigo-600"/> Preview Invoice Example</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Download size={14} className="text-indigo-600"/> Export Billing Rules</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><Copy size={14} className="text-indigo-600"/> Copy Rules to Another Customer</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                <span className="flex items-center gap-2"><RefreshCw size={14} className="text-indigo-600"/> Reset to Default Template</span>
                <ChevronRight size={14} className="text-slate-400" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Modals placeholders */}
      <DetailModal isOpen={modalState.type === 'addRule'} onClose={closeModal} title="Add Pricing Rule">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 space-y-4">
            <div><label className="block text-xs font-bold mb-1">Description</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Storage Fee" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Rate</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. $50.00" /></div>
              <div><label className="block text-xs font-bold mb-1">Unit</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Per Day</option><option>Per Pallet</option></select></div>
            </div>
            <div><label className="block text-xs font-bold mb-1">Applies To</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>All Loads</option><option>Specific Loads</option></select></div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Add Rule</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'addSurcharge'} onClose={closeModal} title="Add Surcharge">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 space-y-4">
            <div><label className="block text-xs font-bold mb-1">Surcharge Name</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Toll Recovery" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Calculation Type</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Flat Rate</option><option>% of Base</option></select></div>
              <div><label className="block text-xs font-bold mb-1">Rate / %</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. $10.00" /></div>
            </div>
            <div><label className="block text-xs font-bold mb-1">Applies To</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>All Loads</option><option>Toll Routes Only</option></select></div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Add Surcharge</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editTerms'} onClose={closeModal} title="Edit Payment Terms">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 space-y-4">
            <div><label className="block text-xs font-bold mb-1">Payment Terms</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>30 Days End of Month</option><option>14 Days</option><option>7 Days</option></select></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Invoice Frequency</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Fortnightly</option><option>Weekly</option><option>Monthly</option></select></div>
              <div><label className="block text-xs font-bold mb-1">Invoice Day</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Monday</option><option>Friday</option><option>1st of Month</option></select></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Rounding</label><select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Nearest $0.05</option><option>No Rounding</option></select></div>
              <div><label className="block text-xs font-bold mb-1">Minimum Invoice Amount</label><input type="text" defaultValue="$150.00" className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save Changes</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editConditions'} onClose={closeModal} title="Edit Billing Conditions">
        <div className="p-4 text-sm text-slate-600">Conditions are configured directly on the page using the toggles.</div>
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
          <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Close</button>
        </div>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editContacts'} onClose={closeModal} title="Edit Invoicing Contacts">
        <div className="p-4 text-sm text-slate-600">Delivery preferences are configured directly on the page using the checkboxes. To change the primary account contact, go to the Contacts tab.</div>
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
          <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Close</button>
        </div>
      </DetailModal>

    </div>
  );
};

export default CustomerBillingRulesTab;
