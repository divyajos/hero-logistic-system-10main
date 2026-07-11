const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const startIdx = content.indexOf('{/* Contacts */}');
const endIdx = content.indexOf('{/* Transport Modules */}');

if (startIdx === -1 || endIdx === -1) {
  console.error("Could not find boundaries.");
  process.exit(1);
}

const replacement = `{/* Contacts */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                      <Users size={16} className="text-indigo-600" /> Contacts
                    </h3>
                    <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Add Contact</button>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Contact 1 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100 first:border-0 first:pt-0">
                      <div className="flex items-center gap-3 min-w-0 sm:w-1/3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm shrink-0">JS</div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-sm truncate">John Smith</h4>
                          <div className="text-xs text-slate-500 truncate mt-0.5">Operations Manager</div>
                        </div>
                      </div>
                      <div className="sm:w-1/4 flex justify-start sm:justify-center shrink-0">
                        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">Primary</span>
                      </div>
                      <div className="text-left sm:text-right text-xs space-y-2 shrink-0 min-w-0 sm:w-5/12">
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Phone size={13} className="text-slate-400 shrink-0" /> <span className="truncate">0401 234 567</span></div>
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Mail size={13} className="text-slate-400 shrink-0" /> <span className="truncate">john.smith@abcmotors.com.au</span></div>
                      </div>
                    </div>
                    
                    {/* Contact 2 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-3 min-w-0 sm:w-1/3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">MK</div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-sm truncate">Michael King</h4>
                          <div className="text-xs text-slate-500 truncate mt-0.5">Accounts Manager</div>
                        </div>
                      </div>
                      <div className="sm:w-1/4 flex justify-start sm:justify-center shrink-0">
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">Accounts</span>
                      </div>
                      <div className="text-left sm:text-right text-xs space-y-2 shrink-0 min-w-0 sm:w-5/12">
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Phone size={13} className="text-slate-400 shrink-0" /> <span className="truncate">0412 345 678</span></div>
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Mail size={13} className="text-slate-400 shrink-0" /> <span className="truncate">michael.king@abcmotors.com.au</span></div>
                      </div>
                    </div>
                    
                    {/* Contact 3 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-3 min-w-0 sm:w-1/3">
                        <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm shrink-0">SP</div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-sm truncate">Sarah Patel</h4>
                          <div className="text-xs text-slate-500 truncate mt-0.5">Logistics Coordinator</div>
                        </div>
                      </div>
                      <div className="sm:w-1/4 flex justify-start sm:justify-center shrink-0">
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">Operations</span>
                      </div>
                      <div className="text-left sm:text-right text-xs space-y-2 shrink-0 min-w-0 sm:w-5/12">
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Phone size={13} className="text-slate-400 shrink-0" /> <span className="truncate">0411 567 890</span></div>
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Mail size={13} className="text-slate-400 shrink-0" /> <span className="truncate">sarah.patel@abcmotors.com.au</span></div>
                      </div>
                    </div>
                    
                    {/* Contact 4 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-3 min-w-0 sm:w-1/3">
                        <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-sm shrink-0">AH</div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-sm truncate">After Hours Contact</h4>
                          <div className="text-xs text-slate-500 truncate mt-0.5">Emergency Contact</div>
                        </div>
                      </div>
                      <div className="sm:w-1/4 flex justify-start sm:justify-center shrink-0">
                        <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-100">After Hours</span>
                      </div>
                      <div className="text-left sm:text-right text-xs space-y-2 shrink-0 min-w-0 sm:w-5/12">
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Phone size={13} className="text-slate-400 shrink-0" /> <span className="truncate">1800 123 456</span></div>
                        <div className="flex items-center gap-2 justify-start sm:justify-end text-slate-600"><Mail size={13} className="text-slate-400 shrink-0" /> <span className="truncate">afterhours@abcmotors.com.au</span></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <button className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1">View All Contacts &rarr;</button>
                  </div>
                </div>

                `;

content = content.substring(0, startIdx) + replacement + content.substring(endIdx);
fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed Contacts widget layout successfully.');
