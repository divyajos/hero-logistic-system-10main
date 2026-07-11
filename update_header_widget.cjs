const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const replacement = `{/* Breadcrumb & Back */}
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
        </div>`;

const startIdx = content.indexOf('{/* Breadcrumb & Back */}');
const endIdx = content.indexOf('{/* Tabs */}');

if (startIdx !== -1 && endIdx !== -1) {
  content = content.substring(0, startIdx) + replacement + '\n\n        ' + content.substring(endIdx);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Successfully updated the Header Widget layout.');
} else {
  console.error('Could not find the target section.');
}
