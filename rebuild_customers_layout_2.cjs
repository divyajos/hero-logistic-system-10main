const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const startTag = '  return (\n    <div className="p-2 sm:p-6 text-left min-h-screen bg-white"';
// In case the p-2 sm:p-6 changed in previous resize, use indexOf '  return ('
const startIdx = content.indexOf('  return (', content.indexOf('const CustomersDashboardView = () => {'));
const endTag = 'const AssetInventoryDashboardView = () => {';
const endIdx = content.indexOf(endTag);

if (startIdx !== -1 && endIdx !== -1) {
  const newLayout = `  return (
    <div className="p-4 sm:p-8 text-left min-h-screen bg-slate-50/50">
      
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

      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            Customers
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage your customers, contacts, billing rules and history.</p>
        </div>
        <div className="flex items-center gap-3 relative">
          <button onClick={() => setIsAddCustomerOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-5 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
            <Plus size={16} /> Add Customer
          </button>
          <button onClick={() => setIsImportOpen(true)} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
            Import
          </button>
          <button onClick={() => alert('Exporting customer list to CSV...')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
            Export
          </button>
          <button onClick={() => toggleDropdown('main-actions')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 font-bold py-2 px-3 rounded-lg flex items-center justify-center shadow-sm transition-colors">
            <MoreVertical size={16} />
          </button>
          {activeDropdown === 'main-actions' && (
            <div className="absolute top-12 right-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Manage Billing Rules</button>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">View Permissions</button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Main Content */}
        <div className="xl:col-span-9 space-y-6">
          
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0"><Users size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Total<br/>Customers</p>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-none mb-1">156</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">All time</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0"><CheckCircle size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Active<br/>Customers</p>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-none mb-1">128</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">81.5% of total</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600 shrink-0"><UserPlus size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Customers<br/>(This Month)</p>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-none mb-1">12</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">Newly added</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500 shrink-0"><AlertCircle size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Inactive<br/>Customers</p>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-none mb-1">28</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">17.9% of total</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0"><Award size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Top Customer<br/>(YTD)</p>
              </div>
              <h3 className="text-sm font-bold text-slate-900 leading-tight mb-1 truncate">ABC Motors Pty</h3>
              <p className="text-xs text-slate-500 font-medium mt-1">$2.48M (24.6%)</p>
            </div>
          </div>

          {/* Filters Section */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Search Customers</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="text" placeholder="Search by name, ABN..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-slate-50" />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Status</label>
                <div className="relative">
                  <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 bg-slate-50 appearance-none">
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Suspended</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Customer Type</label>
                <div className="relative">
                  <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 bg-slate-50 appearance-none">
                    <option>All Types</option>
                    <option>Corporate</option>
                    <option>Business</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Transport Modules</label>
                <div className="relative">
                  <select value={moduleFilter} onChange={e => setModuleFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 bg-slate-50 appearance-none">
                    <option>All Modules</option>
                    <option>Car Carrying</option>
                    <option>General Freight</option>
                    <option>Dangerous Goods</option>
                    <option>Warehousing</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Account Manager</label>
                <div className="relative">
                  <select value={managerFilter} onChange={e => setManagerFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 bg-slate-50 appearance-none">
                    <option>All Managers</option>
                    <option>Sarah Mitchell</option>
                    <option>David Wilson</option>
                    <option>Mike Thompson</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap items-end gap-4 border-t border-slate-100 pt-4">
              <div className="w-48">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">State</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none bg-slate-50 appearance-none">
                    <option>All States</option>
                    <option>NSW</option>
                    <option>VIC</option>
                    <option>QLD</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="w-64">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Created Date</label>
                <div className="relative flex items-center border border-slate-200 rounded-lg text-sm px-3 py-2 bg-slate-50">
                  <span className="text-slate-400 mr-2 text-xs">Start date</span>
                  <span className="text-slate-300 mx-2">&rarr;</span>
                  <span className="text-slate-400 ml-2 text-xs">End date</span>
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>
              <div className="ml-auto">
                <button onClick={() => alert('Opening advanced filters panel...')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 text-sm shadow-sm transition-colors">
                  <Filter size={16} /> More Filters
                </button>
              </div>
            </div>
          </div>

          {/* Customers Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between bg-slate-50/50">
              <h2 className="text-sm font-bold text-slate-800">{filteredCustomers.length} customers found</h2>
              <div className="flex items-center gap-3 relative mt-2 sm:mt-0">
                <button onClick={() => toggleDropdown('columns')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-sm shadow-sm transition-colors">
                  <Columns size={14} /> Columns
                </button>
                {activeDropdown === 'columns' && (
                  <div className="absolute top-10 left-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
                    <div className="px-4 py-2 text-xs font-bold text-slate-400">TOGGLE COLUMNS</div>
                    <label className="flex items-center px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> ABN</label>
                    <label className="flex items-center px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> Email</label>
                    <label className="flex items-center px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> Phone</label>
                  </div>
                )}
                
                <button onClick={() => toggleDropdown('groupby')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-sm shadow-sm transition-colors">
                  <List size={14} /> Group By
                </button>
                {activeDropdown === 'groupby' && (
                  <div className="absolute top-10 left-24 w-40 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
                    <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Customer Type</button>
                    <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">State</button>
                    <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Account Manager</button>
                  </div>
                )}
                
                <button onClick={() => alert('Sorting by Created Date...')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-sm shadow-sm transition-colors">
                  <ArrowUpDown size={14} /> Sort by: Created Date
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap min-h-[150px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    <th className="py-4 px-5 w-10"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /></th>
                    <th className="py-4 px-5">Customer <ArrowUpDown size={12} className="inline ml-1 opacity-50" /></th>
                    <th className="py-4 px-5">Type</th>
                    <th className="py-4 px-5">Contact</th>
                    <th className="py-4 px-5">Transport Modules</th>
                    <th className="py-4 px-5">Billing Terms</th>
                    <th className="py-4 px-5">Account Manager</th>
                    <th className="py-4 px-5">Status</th>
                    <th className="py-4 px-5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCustomers.length === 0 ? (
                    <tr><td colSpan="9" className="text-center py-12 text-slate-500 text-sm">No customers match your filters.</td></tr>
                  ) : filteredCustomers.map((cust, i) => (
                  <tr key={cust.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-5"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /></td>
                    <td className="py-3 px-5 flex items-center gap-3 cursor-pointer" onClick={() => alert(\`Opening customer details for \${cust.name}...\`)}>
                      <div className="w-10 h-10 rounded-full border border-slate-200 text-indigo-600 flex items-center justify-center font-bold text-xs shrink-0 bg-white shadow-sm">
                        {typeof cust.icon === 'string' ? cust.icon : cust.icon}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm hover:text-indigo-600 transition-colors">{cust.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">ABN: {cust.abn}</div>
                      </div>
                    </td>
                    <td className="py-3 px-5"><span className={\`px-2.5 py-1 rounded-md text-xs font-bold bg-\${cust.typeColor}-50 text-\${cust.typeColor}-700\`}>{cust.type}</span></td>
                    <td className="py-3 px-5">
                      <div className="font-bold text-slate-800 text-sm">{cust.contactName}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{cust.email}</div>
                      <div className="text-xs text-slate-500">{cust.phone}</div>
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2 text-slate-600">
                        {cust.modules.map((mod, j) => <span key={j} className="bg-slate-100 p-1.5 rounded-md">{mod}</span>)}
                        {cust.moduleExtra && <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{cust.moduleExtra}</span>}
                      </div>
                    </td>
                    <td className="py-3 px-5">
                      <div className="font-bold text-slate-800 text-sm">{cust.terms.replace(' EOM', '')}</div>
                      <div className="text-xs text-slate-500">{cust.terms.includes('EOM') ? 'EOM' : ''}</div>
                    </td>
                    <td className="py-3 px-5 text-sm font-bold text-slate-700">{cust.manager}</td>
                    <td className="py-3 px-5"><span className={\`text-\${cust.statusColor}-700 bg-\${cust.statusColor}-50 px-2.5 py-1 rounded-md font-bold text-xs border border-\${cust.statusColor}-100\`}>{cust.status}</span></td>
                    <td className="py-3 px-5 text-center relative">
                      <button onClick={() => toggleDropdown(\`row-\${cust.id}\`)} className="text-slate-400 hover:text-slate-700 cursor-pointer p-1.5 rounded-md hover:bg-slate-100 transition-colors">
                        <MoreVertical size={18} className="mx-auto" />
                      </button>
                      {activeDropdown === \`row-\${cust.id}\` && (
                        <div className="absolute right-10 top-0 w-44 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1.5 text-left">
                          <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"><Eye size={16} /> View Details</button>
                          <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"><Edit size={16} /> Edit Customer</button>
                          <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"><UserPlus size={16} /> Assign Manager</button>
                          <div className="h-px bg-slate-100 my-1.5"></div>
                          <button className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2"><Trash2 size={16} /> Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="p-4 border-t border-slate-200 flex flex-wrap items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-500 font-medium">Showing {filteredCustomers.length > 0 ? 1 : 0} to {Math.min(filteredCustomers.length, 20)} of {filteredCustomers.length} customers</span>
              </div>
              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <button className="w-8 h-8 rounded-md border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-white shadow-sm">&laquo;</button>
                <button className="w-8 h-8 rounded-md bg-indigo-600 text-white font-bold text-sm shadow-sm">1</button>
                <button className="w-8 h-8 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-sm shadow-sm">2</button>
                <button className="w-8 h-8 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-sm shadow-sm">3</button>
                <span className="text-slate-400 px-1">...</span>
                <button className="w-8 h-8 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-sm shadow-sm">8</button>
                <button className="w-8 h-8 rounded-md border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-white shadow-sm">&raquo;</button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Widgets */}
        <div className="xl:col-span-3 space-y-6">
          
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 text-base mb-1">Customer Overview</h3>
            <p className="text-sm text-slate-500 mb-5">Today, 15 July 2025</p>
            
            <ul className="space-y-4">
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600"><Users size={18} /></div>
                  <span className="text-slate-700 font-medium">New Customers</span>
                </div>
                <span className="text-slate-900 font-bold text-base">3</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600"><CheckCircle size={18} /></div>
                  <span className="text-slate-700 font-medium">Active Customers</span>
                </div>
                <span className="text-slate-900 font-bold text-base">128</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500"><AlertCircle size={18} /></div>
                  <span className="text-slate-700 font-medium">Inactive Customers</span>
                </div>
                <span className="text-slate-900 font-bold text-base">28</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600"><UserPlus size={18} /></div>
                  <span className="text-slate-700 font-medium">Added (This Month)</span>
                </div>
                <span className="text-slate-900 font-bold text-base">12</span>
              </li>
            </ul>
          </div>
          
          {/* Transport Modules Distribution */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 text-base mb-5">Transport Modules</h3>
            
            {/* Circle Chart Mockup */}
            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f1f5f9" strokeWidth="4"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="57.1 100"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#3b82f6" strokeWidth="4" strokeDasharray="29.5 100" strokeDashoffset="-57.1"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="9.6 100" strokeDashoffset="-86.6"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#db2777" strokeWidth="4" strokeDasharray="3.8 100" strokeDashoffset="-96.2"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-3xl font-extrabold text-slate-800 leading-none">156</span>
                <span className="text-xs text-slate-500 font-medium mt-1">Total</span>
              </div>
            </div>
            
            <ul className="space-y-3">
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-slate-700 font-medium">Car Carrying</span></div>
                <span className="text-slate-900 font-bold">89 <span className="text-slate-400 font-normal ml-1">(57%)</span></span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div><span className="text-slate-700 font-medium">General Freight</span></div>
                <span className="text-slate-900 font-bold">46 <span className="text-slate-400 font-normal ml-1">(29%)</span></span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div><span className="text-slate-700 font-medium">Dangerous Goods</span></div>
                <span className="text-slate-900 font-bold">15 <span className="text-slate-400 font-normal ml-1">(10%)</span></span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-pink-500"></div><span className="text-slate-700 font-medium">Warehousing</span></div>
                <span className="text-slate-900 font-bold">6 <span className="text-slate-400 font-normal ml-1">(4%)</span></span>
              </li>
            </ul>
          </div>
          
        </div>
      </div>
    </div>
  );
\n};\n`;

  const newContent = content.substring(0, startIdx) + newLayout + content.substring(endIdx + endTag.length);
  fs.writeFileSync(filePath, newContent.replace('};\\n', '};\n\n') + endTag, 'utf8');
  console.log('Successfully applied clean layout to CustomersDashboardView');
} else {
  console.error('Could not find tags for clean layout');
}
