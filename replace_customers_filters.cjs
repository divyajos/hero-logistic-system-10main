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

  // Filter States
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('All Status');
  const [typeFilter, setTypeFilter] = React.useState('All Types');
  const [moduleFilter, setModuleFilter] = React.useState('All Modules');
  const [termsFilter, setTermsFilter] = React.useState('All Terms');
  const [managerFilter, setManagerFilter] = React.useState('All Managers');

  const toggleDropdown = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const initialCustomersData = [
    { id: 1, name: 'ABC Motors Pty Ltd', abn: '12 345 678 901', type: 'Corporate', typeColor: 'indigo', contactName: 'John Smith', email: 'john.smith@abcmotors.com.au', phone: '0401 234 567', modules: [<Car size={14} />, <Truck size={14} />, <ArrowDownRight size={14} />], moduleList: ['Car Carrying', 'General Freight'], moduleExtra: '+1', terms: '30 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '42', rev: '$2,480,650', icon: 'MC' },
    { id: 2, name: 'Global Retail Group', abn: '98 765 432 109', type: 'Corporate', typeColor: 'indigo', contactName: 'Michael Chen', email: 'michael.chen@globalretail.com', phone: '0412 345 678', modules: [<Truck size={14} />, <ArrowDownRight size={14} />], moduleList: ['General Freight'], moduleExtra: '+2', terms: '14 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '35', rev: '$1,560,200', icon: <Globe size={14} /> },
    { id: 3, name: 'Luxury Auto Imports', abn: '11 222 333 444', type: 'Business', typeColor: 'blue', contactName: 'Emma Davis', email: 'emma@luxuryauto.com.au', phone: '0403 456 789', modules: [<Car size={14} />], moduleList: ['Car Carrying'], moduleExtra: '', terms: '30 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '28', rev: '$980,500', icon: <Car size={14} /> },
    { id: 4, name: 'BuildCo Supplies', abn: '67 890 123 456', type: 'Corporate', typeColor: 'indigo', contactName: 'Robert Brown', email: 'robert.brown@buildco.com.au', phone: '0415 567 890', modules: [<Car size={14} />, <Truck size={14} />, <ArrowDownRight size={14} />], moduleList: ['Car Carrying', 'General Freight'], moduleExtra: '+1', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '24', rev: '$875,430', icon: <Box size={14} /> },
    { id: 5, name: 'ChemSafe Solutions', abn: '55 666 777 888', type: 'Business', typeColor: 'blue', contactName: 'Linda White', email: 'linda@chemsafe.com.au', phone: '0416 678 901', modules: [<AlertTriangle size={14} />], moduleList: ['Dangerous Goods'], moduleExtra: '', terms: '7 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '18', rev: '$630,120', icon: <AlertTriangle size={14} /> },
    { id: 6, name: 'Premium Motors', abn: '44 555 666 777', type: 'Business', typeColor: 'blue', contactName: 'James Wilson', email: 'james@premiummotors.com.au', phone: '0402 789 012', modules: [<Car size={14} />, <Truck size={14} />, <ArrowDownRight size={14} />], moduleList: ['Car Carrying', 'General Freight'], moduleExtra: '', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Inactive', statusColor: 'rose', loads: '6', rev: '$210,300', icon: <AlertCircle size={14} /> },
    { id: 7, name: 'National Foods', abn: '33 222 111 000', type: 'Corporate', typeColor: 'indigo', contactName: 'Daniel Lee', email: 'daniel.lee@nationalfoods.com', phone: '0417 890 123', modules: [<Car size={14} />, <Truck size={14} />, <ArrowDownRight size={14} />], moduleList: ['Car Carrying', 'General Freight'], moduleExtra: '+1', terms: '14 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '16', rev: '$525,800', icon: <Box size={14} /> },
    { id: 8, name: 'Sunshine Car Rentals', abn: '29 888 777 666', type: 'Business', typeColor: 'blue', contactName: 'Olivia Green', email: 'olivia@sunshinecars.com.au', phone: '0418 901 234', modules: [<Car size={14} />], moduleList: ['Car Carrying'], moduleExtra: '', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '14', rev: '$410,600', icon: <Car size={14} /> },
  ];

  const filteredCustomers = initialCustomersData.filter(cust => {
    let match = true;
    if (searchQuery) {
      match = match && (cust.name.toLowerCase().includes(searchQuery.toLowerCase()) || cust.abn.includes(searchQuery));
    }
    if (statusFilter !== 'All Status') {
      match = match && cust.status === statusFilter;
    }
    if (typeFilter !== 'All Types') {
      match = match && cust.type === typeFilter;
    }
    if (moduleFilter !== 'All Modules') {
      match = match && cust.moduleList.includes(moduleFilter);
    }
    if (termsFilter !== 'All Terms') {
      match = match && cust.terms === termsFilter;
    }
    if (managerFilter !== 'All Managers') {
      match = match && cust.manager === managerFilter;
    }
    return match;
  });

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
                  <input type="text" placeholder="Search by name, ABN..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-[11px] focus:outline-none focus:border-indigo-500 bg-white" />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Status</label>
                <div className="relative">
                  <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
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
                  <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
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
                  <select value={moduleFilter} onChange={e => setModuleFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All Modules</option>
                    <option>Car Carrying</option>
                    <option>General Freight</option>
                    <option>Dangerous Goods</option>
                    <option>Warehousing</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-700 mb-1.5">Billing Terms</label>
                <div className="relative">
                  <select value={termsFilter} onChange={e => setTermsFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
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
                  <select value={managerFilter} onChange={e => setManagerFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 focus:outline-none appearance-none bg-white">
                    <option>All Managers</option>
                    <option>Sarah Mitchell</option>
                    <option>David Wilson</option>
                    <option>Mike Thompson</option>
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
              <h2 className="text-xs font-bold text-slate-700">{filteredCustomers.length} customers found</h2>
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
                  {filteredCustomers.length === 0 ? (
                    <tr><td colSpan="11" className="text-center py-8 text-slate-500 text-xs">No customers match your filters.</td></tr>
                  ) : filteredCustomers.map((cust, i) => (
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
                      <div className="font-bold text-slate-800 text-[11px]">{cust.terms.replace(' EOM', '')}</div>
                      <div className="text-[10px] text-slate-500 font-medium">{cust.terms.includes('EOM') ? 'EOM' : ''}</div>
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
                <span className="text-[11px] text-slate-500 font-medium">Showing {filteredCustomers.length > 0 ? 1 : 0} to {Math.min(filteredCustomers.length, 20)} of {filteredCustomers.length} customers</span>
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

        {/* 5 Right Sidebar Widgets */}`;

const newContent = content.substring(0, startIndex) + replacement + content.substring(endIndex);
fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Successfully replaced table with filters');
