const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// Update imports
if (!content.includes('ArrowDownRight')) {
  content = content.replace(/import \{/g, 'import { ArrowDownRight, Eye, Edit, ');
}

// Update sidebar
const startTag = '{/* 5 Right Sidebar Widgets */}';
const endTag = '    </div>\n  );\n};'; // end of view

const startIndex = content.indexOf(startTag);
const endIndex = content.indexOf(endTag);

if (startIndex !== -1 && endIndex !== -1) {
  const replacement = `{/* 5 Right Sidebar Widgets */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 text-[13px] mb-4">Transport Modules Distribution</h3>
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f1f5f9" strokeWidth="4"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="57.1 100"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#3b82f6" strokeWidth="4" strokeDasharray="29.5 100" strokeDashoffset="-57.1"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="9.6 100" strokeDashoffset="-86.6"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#db2777" strokeWidth="4" strokeDasharray="3.8 100" strokeDashoffset="-96.2"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-2xl font-extrabold text-slate-800 leading-none">156</span>
                <span className="text-[10px] text-slate-500 font-medium mt-0.5">Total</span>
              </div>
            </div>
            
            <ul className="space-y-2">
              <li className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div><span className="text-slate-600 font-medium">Car Carrying</span></div>
                <span className="text-slate-800 font-medium">89 (57.1%)</span>
              </li>
              <li className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div><span className="text-slate-600 font-medium">General Freight</span></div>
                <span className="text-slate-800 font-medium">46 (29.5%)</span>
              </li>
              <li className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500"></div><span className="text-slate-600 font-medium">Dangerous Goods</span></div>
                <span className="text-slate-800 font-medium">15 (9.6%)</span>
              </li>
              <li className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-pink-500"></div><span className="text-slate-600 font-medium">Warehousing</span></div>
                <span className="text-slate-800 font-medium">6 (3.8%)</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-[13px]">Recent Customers</h3>
              <button className="text-indigo-600 font-bold text-[10px] hover:underline">View All</button>
            </div>
            <ul className="space-y-4 mb-4">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px] shrink-0">TtL</div>
                <div>
                  <div className="text-[11px] font-bold text-slate-800">Titan Logistics Pty Ltd</div>
                  <div className="text-[10px] text-slate-500">Added 10 Jul 2025</div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/150?img=11" alt="Avatar" className="w-8 h-8 rounded-full object-cover shrink-0" />
                <div>
                  <div className="text-[11px] font-bold text-slate-800">Metro Building Supplies</div>
                  <div className="text-[10px] text-slate-500">Added 09 Jul 2025</div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/150?img=12" alt="Avatar" className="w-8 h-8 rounded-full object-cover shrink-0" />
                <div>
                  <div className="text-[11px] font-bold text-slate-800">FastTrack Express</div>
                  <div className="text-[10px] text-slate-500">Added 07 Jul 2025</div>
                </div>
              </li>
            </ul>
            <button className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold py-2 rounded-lg text-[11px] transition-colors">
              View All Customers
            </button>
          </div>
        </div>
      </div>
`;
  content = content.substring(0, startIndex) + replacement + content.substring(endIndex);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Successfully updated sidebar and imports');
} else {
  console.error('Could not find sidebar section');
}
