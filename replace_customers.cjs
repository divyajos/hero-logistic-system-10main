const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const startTag = '// ===== OPERATIONS: CUSTOMERS DASHBOARD VIEW =====';
const endTag = 'const AssetInventoryDashboardView = () => {';

const startIndex = content.indexOf(startTag);
const endIndex = content.indexOf(endTag);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find start or end tags');
  process.exit(1);
}

const replacement = `// ===== OPERATIONS: CUSTOMERS DASHBOARD VIEW =====
const CustomersDashboardView = () => {
  const [isAddCustomerOpen, setIsAddCustomerOpen] = React.useState(false);
  const [isImportOpen, setIsImportOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState(null);

  const toggleDropdown = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  return (
    <div className="p-2 sm:p-6 text-left min-h-screen bg-white" style={{ backgroundColor: '#ffffff' }}>
      
      {/* Modals */}
      <SimpleModal isOpen={isAddCustomerOpen} onClose={() => setIsAddCustomerOpen(false)} title="Add New Customer">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Company Name *</label>
            <input type="text" className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Enter company name" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ABN / ACN</label>
              <input type="text" className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="e.g. 12 345 678 901" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Customer Type</label>
              <select className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none">
                <option>Corporate</option>
                <option>Business</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <button onClick={() => setIsAddCustomerOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200">Cancel</button>
            <button onClick={() => setIsAddCustomerOpen(false)} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700">Save Customer</button>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={isImportOpen} onClose={() => setIsImportOpen(false)} title="Import Customers">
        <div className="text-center p-6 border-2 border-dashed border-slate-300 rounded-lg">
          <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <p className="text-sm text-slate-600 mb-2">Drag and drop your CSV or Excel file here</p>
          <button className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-md hover:bg-indigo-100">Browse Files</button>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button onClick={() => setIsImportOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200">Cancel</button>
        </div>
      </SimpleModal>

      {/* 1 Header & Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            Customers
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage your customers, contacts, billing rules and history.</p>
        </div>
        <div className="flex items-center gap-2 relative">
          <button onClick={() => setIsAddCustomerOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-xs shadow-sm transition-colors">
            <Plus size={14} /> Add Customer
          </button>
          <button onClick={() => setIsImportOpen(true)} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-xs shadow-sm transition-colors">
            Import
          </button>
          <button onClick={() => alert('Exporting customer list to CSV...')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-xs shadow-sm transition-colors">
            Export
          </button>
          <button onClick={() => toggleDropdown('main-actions')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 font-bold py-2 px-2 rounded-lg flex items-center justify-center shadow-sm transition-colors">
            <MoreVertical size={14} />
          </button>
          {activeDropdown === 'main-actions' && (
            <div className="absolute top-10 right-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
              <button className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Manage Billing Rules</button>
              <button className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">View Permissions</button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-9">
          {/* 2 Stats Cards */}
          <div className="grid grid-cols-5 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-slate-100 p-3 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0"><Users size={16} /></div>
                <p className="text-[10px] text-slate-500 font-bold leading-tight">Total Customers</p>
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-none mb-1">156</h3>
              <p className="text-[9px] text-slate-400 font-medium">All time</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-100 p-3 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0"><CheckCircle size={16} /></div>
                <p className="text-[10px] text-slate-500 font-bold leading-tight">Active Customers</p>
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-none mb-1">128</h3>
              <p className="text-[9px] text-slate-400 font-medium">81.5% of total</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-100 p-3 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600 shrink-0"><UserPlus size={16} /></div>
                <p className="text-[10px] text-slate-500 font-bold leading-tight">Customers (This Month)</p>
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-none mb-1">12</h3>
              <p className="text-[9px] text-slate-400 font-medium">Newly added</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-100 p-3 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500 shrink-0"><AlertCircle size={16} /></div>
                <p className="text-[10px] text-slate-500 font-bold leading-tight">Inactive Customers</p>
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-none mb-1">28</h3>
              <p className="text-[9px] text-slate-400 font-medium">17.9% of total</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-100 p-3 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0"><Award size={16} /></div>
                <p className="text-[10px] text-slate-500 font-bold leading-tight">Top Customer (YTD)</p>
              </div>
              <h3 className="text-xs font-bold text-slate-900 leading-none mb-1 truncate">ABC Motors Pty Ltd</h3>
              <p className="text-[9px] text-slate-500 font-medium">$2.48M (24.6%)</p>
            </div>
          </div>

          {/* 3 Filters Bar */}
          <div className="mb-6">
            <div className="grid grid-cols-6 gap-4 mb-4">
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Search Customers</label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  <input type="text" placeholder="Search by name, ABN..." className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-[11px] focus:outline-none focus:border-indigo-500 bg-white" />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Status</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Suspended</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Customer Type</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All Types</option>
                    <option>Corporate</option>
                    <option>Business</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Transport Modules</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All Modules</option>
                    <option>Car Carrying</option>
                    <option>General Freight</option>
                    <option>Warehousing</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Billing Terms</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All Terms</option>
                    <option>7 Days EOM</option>
                    <option>14 Days EOM</option>
                    <option>30 Days EOM</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Account Manager</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All Managers</option>
                    <option>Sarah Mitchell</option>
                    <option>David Wilson</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-4">
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">State</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All States</option>
                    <option>NSW</option>
                    <option>VIC</option>
                    <option>QLD</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Tags</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All Tags</option>
                    <option>VIP</option>
                    <option>Key Account</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Created Date</label>
                <div className="relative flex items-center border border-slate-200 rounded-lg text-[11px] px-3 py-2 bg-white">
                  <span className="text-slate-400 mr-2">Start date</span>
                  <span className="text-slate-300 mx-2">→</span>
                  <span className="text-slate-400 ml-2">End date</span>
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                </div>
              </div>
              <div className="col-span-1 flex items-end">
                <button onClick={() => alert('Opening advanced filters panel...')} className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-2 text-[11px] shadow-sm transition-colors">
                  <Filter size={14} /> More Filters
                </button>
              </div>
            </div>
          </div>

          {/* 4 Customers Table */}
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
                    <th className="py-3 px-4 text-center">Transport Modules</th>
                    <th className="py-3 px-4">Billing Terms</th>
                    <th className="py-3 px-4">Account Manager</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Total Loads</th>
                    <th className="py-3 px-4 text-right">YTD Revenue</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {/* Row 1 */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /></td>
                    <td className="py-3 px-4 flex items-center gap-3 cursor-pointer" onClick={() => alert('Opening customer details for ABC Motors Pty Ltd...')}>
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">MK</div>
                      <div>
                        <div className="font-bold text-slate-800 text-xs hover:text-indigo-600 transition-colors">ABC Motors Pty Ltd</div>
                        <div className="text-[10px] text-slate-500 font-medium">ABN: 12 345 678 901</div>
                      </div>
                    </td>
                    <td className="py-3 px-4"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">Corporate</span></td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800 text-xs">John Smith</div>
                      <div className="text-[10px] text-slate-500 font-medium">john.smith@abcmotors.com.au</div>
                      <div className="text-[10px] text-slate-500 font-medium">0401 234 567</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5 text-slate-500" title="Car Carrying, General Freight, Dangerous Goods, Warehousing">
                        <Car size={14} /> <Truck size={14} /> <AlertTriangle size={14} /> <span className="text-[10px] font-bold bg-slate-100 px-1 rounded cursor-help" title="Warehousing">+1</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800 text-xs" title="30 Days from End of Month">30 Days EOM</div>
                    </td>
                    <td className="py-3 px-4 text-xs font-bold text-slate-700">Sarah Mitchell</td>
                    <td className="py-3 px-4"><span className="text-emerald-500 font-bold text-xs">Active</span></td>
                    <td className="py-3 px-4 text-right font-bold text-slate-700 text-xs">42</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-700 text-xs">$2,480,650</td>
                    <td className="py-3 px-4 text-center relative">
                      <button onClick={() => toggleDropdown('row-1')} className="text-slate-400 hover:text-slate-600 cursor-pointer p-1 rounded hover:bg-slate-100">
                        <MoreVertical size={16} className="mx-auto" />
                      </button>
                      {activeDropdown === 'row-1' && (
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
                  
                  {/* Row 2 */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /></td>
                    <td className="py-3 px-4 flex items-center gap-3 cursor-pointer" onClick={() => alert('Opening customer details for Global Retail Group...')}>
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0"><Globe size={14} /></div>
                      <div>
                        <div className="font-bold text-slate-800 text-xs hover:text-indigo-600 transition-colors">Global Retail Group</div>
                        <div className="text-[10px] text-slate-500 font-medium">ABN: 98 765 432 109</div>
                      </div>
                    </td>
                    <td className="py-3 px-4"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">Corporate</span></td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800 text-xs">Michael Chen</div>
                      <div className="text-[10px] text-slate-500 font-medium">michael.chen@globalretail.com</div>
                      <div className="text-[10px] text-slate-500 font-medium">0412 345 678</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5 text-slate-500">
                        <Car size={14} /> <Truck size={14} /> <span className="text-[10px] font-bold bg-slate-100 px-1 rounded cursor-help" title="Warehousing">+1</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800 text-xs" title="14 Days from End of Month">14 Days EOM</div>
                    </td>
                    <td className="py-3 px-4 text-xs font-bold text-slate-700">David Wilson</td>
                    <td className="py-3 px-4"><span className="text-emerald-500 font-bold text-xs">Active</span></td>
                    <td className="py-3 px-4 text-right font-bold text-slate-700 text-xs">35</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-700 text-xs">$1,560,200</td>
                    <td className="py-3 px-4 text-center relative">
                      <button onClick={() => toggleDropdown('row-2')} className="text-slate-400 hover:text-slate-600 cursor-pointer p-1 rounded hover:bg-slate-100">
                        <MoreVertical size={16} className="mx-auto" />
                      </button>
                      {activeDropdown === 'row-2' && (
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
                </tbody>
              </table>
            </div>
            
            {/* 6 Bottom Actions & Pagination */}
            <div className="p-4 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-500 font-medium">Showing 1 to 20 of 156 customers</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50">&laquo;</button>
                <button className="w-7 h-7 rounded bg-indigo-600 text-white font-bold text-xs">1</button>
                <button className="w-7 h-7 rounded hover:bg-slate-50 text-slate-600 font-bold text-xs">2</button>
                <span className="text-slate-400">...</span>
                <button className="w-7 h-7 rounded hover:bg-slate-50 text-slate-600 font-bold text-xs">8</button>
                <button className="w-7 h-7 rounded border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50">&raquo;</button>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Right Sidebar Widgets */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Customer Overview</h3>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">Today, 15 July 2025</p>
              </div>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-600">
                  <UserPlus size={14} className="text-indigo-500" />
                  <span className="text-xs font-medium text-slate-700">New Customers</span>
                </div>
                <span className="text-xs font-bold text-slate-900">3</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-600">
                  <Shield size={14} className="text-emerald-500" />
                  <span className="text-xs font-medium text-slate-700">Active Customers</span>
                </div>
                <span className="text-xs font-bold text-slate-900">128</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-600">
                  <AlertCircle size={14} className="text-rose-500" />
                  <span className="text-xs font-medium text-slate-700">Inactive Customers</span>
                </div>
                <span className="text-xs font-bold text-slate-900">28</span>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-600">
                  <Users size={14} className="text-indigo-500" />
                  <span className="text-xs font-medium text-slate-700">Customers (This Month)</span>
                </div>
                <span className="text-xs font-bold text-slate-900">12</span>
              </li>
              <li className="flex items-start justify-between border-t border-slate-100 pt-4 mt-2">
                <div className="flex items-start gap-2 text-slate-600">
                  <Award size={14} className="text-blue-500 mt-0.5" />
                  <div>
                    <span className="text-xs font-medium text-slate-700 block">Top Customer (YTD)</span>
                    <span className="text-[10px] font-bold text-slate-900 block mt-0.5">ABC Motors Pty Ltd</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 text-sm mb-4">Transport Modules Distribution</h3>
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f1f5f9" strokeWidth="4"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="57.1 100"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#3b82f6" strokeWidth="4" strokeDasharray="29.5 100" strokeDashoffset="-57.1"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="9.6 100" strokeDashoffset="-86.6"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#fb7185" strokeWidth="4" strokeDasharray="3.8 100" strokeDashoffset="-96.2"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-2xl font-bold text-slate-800 leading-none">156</span>
                <span className="text-[10px] text-slate-500 font-medium mt-0.5">Total</span>
              </div>
            </div>
            
            <ul className="space-y-2">
              <li className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div><span className="text-slate-600 font-medium">Car Carrying</span></div>
                <span className="text-slate-800 font-medium">89 (57.1%)</span>
              </li>
              <li className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div><span className="text-slate-600 font-medium">General Freight</span></div>
                <span className="text-slate-800 font-medium">46 (29.5%)</span>
              </li>
              <li className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500"></div><span className="text-slate-600 font-medium">Dangerous Goods</span></div>
                <span className="text-slate-800 font-medium">15 (9.6%)</span>
              </li>
              <li className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-rose-400"></div><span className="text-slate-600 font-medium">Warehousing</span></div>
                <span className="text-slate-800 font-medium">6 (3.8%)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
\n\n`;

const newContent = content.substring(0, startIndex) + replacement + content.substring(endIndex);
fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Successfully replaced CustomersDashboardView');
