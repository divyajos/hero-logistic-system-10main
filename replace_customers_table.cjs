const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const startTag = '{/* 4 Customers Table */}';
const endTag = '{/* 5 Right Sidebar Widgets */}';

const startIndex = content.indexOf(startTag);
const endIndex = content.indexOf(endTag);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find start or end tags for table');
  process.exit(1);
}

const replacement = `{/* 4 Customers Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-700">156 customers found</h2>
              <div className="flex items-center gap-3 relative">
                <button onClick={() => toggleDropdown('columns')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-xs shadow-sm transition-colors">
                  <Columns size={12} /> Columns
                </button>
                {activeDropdown === 'columns' && (
                  <div className="absolute top-8 left-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
                    <div className="px-4 py-2 text-[10px] font-bold text-slate-400">TOGGLE COLUMNS</div>
                    <label className="flex items-center px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> ABN</label>
                    <label className="flex items-center px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> Email</label>
                    <label className="flex items-center px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> Phone</label>
                  </div>
                )}
                
                <button onClick={() => toggleDropdown('groupby')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-xs shadow-sm transition-colors">
                  <List size={12} /> Group By
                </button>
                {activeDropdown === 'groupby' && (
                  <div className="absolute top-8 left-24 w-40 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
                    <button className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Customer Type</button>
                    <button className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">State</button>
                    <button className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Account Manager</button>
                  </div>
                )}
                
                <button onClick={() => alert('Sorting by Created Date...')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-xs shadow-sm transition-colors">
                  <ArrowUpDown size={12} /> Sort by: Created Date (Newest)
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap min-h-[150px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-[10px] font-bold text-slate-500">
                    <th className="py-3 px-4 w-10"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /></th>
                    <th className="py-3 px-4">Customer <ArrowUpDown size={10} className="inline ml-1" /></th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">Transport Modules</th>
                    <th className="py-3 px-4">Billing Terms</th>
                    <th className="py-3 px-4">Account Manager</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Total Loads</th>
                    <th className="py-3 px-4 text-right">YTD Revenue</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { id: 1, name: 'ABC Motors Pty Ltd', abn: '12 345 678 901', type: 'Corporate', typeColor: 'indigo', contactName: 'John Smith', email: 'john.smith@abcmotors.com.au', phone: '0401 234 567', modules: [<Car size={14} />, <Truck size={14} />, <ArrowDownRight size={14} />], moduleExtra: '+1', terms: '30 Days', termsExtra: 'EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '42', rev: '$2,480,650', icon: 'MC' },
                    { id: 2, name: 'Global Retail Group', abn: '98 765 432 109', type: 'Corporate', typeColor: 'indigo', contactName: 'Michael Chen', email: 'michael.chen@globalretail.com', phone: '0412 345 678', modules: [<Truck size={14} />, <ArrowDownRight size={14} />], moduleExtra: '+2', terms: '14 Days', termsExtra: 'EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '35', rev: '$1,560,200', icon: <Globe size={14} /> },
                    { id: 3, name: 'Luxury Auto Imports', abn: '11 222 333 444', type: 'Business', typeColor: 'blue', contactName: 'Emma Davis', email: 'emma@luxuryauto.com.au', phone: '0403 456 789', modules: [<Car size={14} />], moduleExtra: '', terms: '30 Days', termsExtra: 'EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '28', rev: '$980,500', icon: <Car size={14} /> },
                    { id: 4, name: 'BuildCo Supplies', abn: '67 890 123 456', type: 'Corporate', typeColor: 'indigo', contactName: 'Robert Brown', email: 'robert.brown@buildco.com.au', phone: '0415 567 890', modules: [<Car size={14} />, <Truck size={14} />, <ArrowDownRight size={14} />], moduleExtra: '+1', terms: '30 Days', termsExtra: 'EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '24', rev: '$875,430', icon: <Box size={14} /> },
                    { id: 5, name: 'ChemSafe Solutions', abn: '55 666 777 888', type: 'Business', typeColor: 'blue', contactName: 'Linda White', email: 'linda@chemsafe.com.au', phone: '0416 678 901', modules: [<AlertTriangle size={14} />], moduleExtra: '', terms: '7 Days', termsExtra: 'EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '18', rev: '$630,120', icon: <AlertTriangle size={14} /> },
                    { id: 6, name: 'Premium Motors', abn: '44 555 666 777', type: 'Business', typeColor: 'blue', contactName: 'James Wilson', email: 'james@premiummotors.com.au', phone: '0402 789 012', modules: [<Car size={14} />, <Truck size={14} />, <ArrowDownRight size={14} />], moduleExtra: '', terms: '30 Days', termsExtra: 'EOM', manager: 'Mike Thompson', status: 'Inactive', statusColor: 'rose', loads: '6', rev: '$210,300', icon: <AlertCircle size={14} /> },
                    { id: 7, name: 'National Foods', abn: '33 222 111 000', type: 'Corporate', typeColor: 'indigo', contactName: 'Daniel Lee', email: 'daniel.lee@nationalfoods.com', phone: '0417 890 123', modules: [<Car size={14} />, <Truck size={14} />, <ArrowDownRight size={14} />], moduleExtra: '+1', terms: '14 Days', termsExtra: 'EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '16', rev: '$525,800', icon: <Box size={14} /> },
                    { id: 8, name: 'Sunshine Car Rentals', abn: '29 888 777 666', type: 'Business', typeColor: 'blue', contactName: 'Olivia Green', email: 'olivia@sunshinecars.com.au', phone: '0418 901 234', modules: [<Car size={14} />], moduleExtra: '', terms: '30 Days', termsExtra: 'EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '14', rev: '$410,600', icon: <Car size={14} /> },
                  ].map((cust, i) => (
                  <tr key={cust.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /></td>
                    <td className="py-3 px-4 flex items-center gap-3 cursor-pointer" onClick={() => alert(\`Opening customer details for \${cust.name}...\`)}>
                      <div className="w-8 h-8 rounded-full border border-slate-200 text-indigo-600 flex items-center justify-center font-bold text-[10px] shrink-0 bg-white shadow-sm">
                        {typeof cust.icon === 'string' ? cust.icon : cust.icon}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-[11px] hover:text-indigo-600 transition-colors">{cust.name}</div>
                        <div className="text-[10px] text-slate-500 font-medium">ABN: {cust.abn}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4"><span className={\`px-2 py-0.5 rounded text-[10px] font-bold bg-\${cust.typeColor}-50 text-\${cust.typeColor}-600\`}>{cust.type}</span></td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800 text-[11px]">{cust.contactName}</div>
                      <div className="text-[10px] text-slate-500 font-medium">{cust.email}</div>
                      <div className="text-[10px] text-slate-500 font-medium">{cust.phone}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 text-slate-600">
                        {cust.modules.map((mod, j) => <span key={j}>{mod}</span>)}
                        {cust.moduleExtra && <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1 rounded">{cust.moduleExtra}</span>}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800 text-[11px]">{cust.terms}</div>
                      <div className="text-[10px] text-slate-500 font-medium">{cust.termsExtra}</div>
                    </td>
                    <td className="py-3 px-4 text-[11px] font-bold text-slate-700">{cust.manager}</td>
                    <td className="py-3 px-4"><span className={\`text-\${cust.statusColor}-600 bg-\${cust.statusColor}-50 px-2 py-0.5 rounded font-bold text-[10px]\`}>{cust.status}</span></td>
                    <td className="py-3 px-4 text-right font-bold text-slate-700 text-[11px]">{cust.loads}</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-700 text-[11px]">{cust.rev}</td>
                    <td className="py-3 px-4 text-center relative">
                      <button onClick={() => toggleDropdown(\`row-\${cust.id}\`)} className="text-slate-400 hover:text-slate-600 cursor-pointer p-1 rounded hover:bg-slate-100">
                        <MoreVertical size={16} className="mx-auto" />
                      </button>
                      {activeDropdown === \`row-\${cust.id}\` && (
                        <div className="absolute right-8 top-0 w-40 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1 text-left">
                          <button className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><Eye size={14} /> View Details</button>
                          <button className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><Edit size={14} /> Edit Customer</button>
                          <button className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><UserPlus size={14} /> Assign Manager</button>
                          <div className="h-px bg-slate-100 my-1"></div>
                          <button className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2"><Trash2 size={14} /> Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* 6 Bottom Actions & Pagination */}
            <div className="p-4 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-slate-500 font-medium">Showing 1 to 20 of 156 customers</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50">&laquo;</button>
                <button className="w-7 h-7 rounded bg-indigo-700 text-white font-bold text-[11px]">1</button>
                <button className="w-7 h-7 rounded hover:bg-slate-50 text-slate-600 font-bold text-[11px]">2</button>
                <button className="w-7 h-7 rounded hover:bg-slate-50 text-slate-600 font-bold text-[11px]">3</button>
                <button className="w-7 h-7 rounded hover:bg-slate-50 text-slate-600 font-bold text-[11px]">4</button>
                <button className="w-7 h-7 rounded hover:bg-slate-50 text-slate-600 font-bold text-[11px]">5</button>
                <span className="text-slate-400">...</span>
                <button className="w-7 h-7 rounded hover:bg-slate-50 text-slate-600 font-bold text-[11px]">8</button>
                <button className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50">&raquo;</button>
                <select className="ml-2 py-1 pl-2 pr-6 border border-slate-200 rounded text-[11px] text-slate-700 focus:outline-none appearance-none bg-white">
                  <option>20 per page</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        `;

const newContent = content.substring(0, startIndex) + replacement + content.substring(endIndex);
fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Successfully replaced table');
