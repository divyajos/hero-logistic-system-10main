const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// Replace the title structure
content = content.replace(
  '<div className="flex items-center gap-2">\n            <h1 className="text-[15px] font-bold text-slate-900">{activeTab === \'Contacts\' ? \'6.3 - Customer Contacts\' : \'6.2 - Customer Details\'}</h1>\n            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">Active Customer</span>\n            <span className="text-xs text-slate-500 ml-2">Customer since: 12 Feb 2022</span>\n          </div>',
  `<div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="text-[15px] font-bold text-slate-900">{activeTab === 'Contacts' ? '6.3 - Customer Contacts' : '6.2 - Customer Details'}</h1>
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
          </div>`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Added breadcrumbs');
