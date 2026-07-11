const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const startIdx = content.indexOf('{/* Quick Actions */}');
const endIdx = content.indexOf('{/* Row 2: Contacts + Transport Modules */}');

if (startIdx !== -1 && endIdx !== -1) {
  let quickActionsBlock = content.substring(startIdx, endIdx);

  // 1. Create Load
  quickActionsBlock = quickActionsBlock.replace(
    /<button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">([\s\S]*?)Create Load<\/span>\n\s*<\/button>/m,
    '<button onClick={() => openModal(\'createLoad\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">$1Create Load</span>\n                    </button>'
  );
  // 2. View Loads
  quickActionsBlock = quickActionsBlock.replace(
    /<button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">([\s\S]*?)View Loads<\/span>\n\s*<\/button>/m,
    '<button onClick={() => setActiveTab(\'Activity\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">$1View Loads</span>\n                    </button>'
  );
  // 3. Create Invoice
  quickActionsBlock = quickActionsBlock.replace(
    /<button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">([\s\S]*?)Create Invoice<\/span>\n\s*<\/button>/m,
    '<button onClick={() => openModal(\'createInvoice\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">$1Create Invoice</span>\n                    </button>'
  );
  // 4. Send Message
  quickActionsBlock = quickActionsBlock.replace(
    /<button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">([\s\S]*?)Send Message<\/span>\n\s*<\/button>/m,
    '<button onClick={() => openModal(\'message\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">$1Send Message</span>\n                    </button>'
  );
  // 5. View Invoices
  quickActionsBlock = quickActionsBlock.replace(
    /<button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">([\s\S]*?)View Invoices<\/span>\n\s*<\/button>/m,
    '<button onClick={() => setActiveTab(\'Financials\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">$1View Invoices</span>\n                    </button>'
  );
  // 6. Edit Customer
  quickActionsBlock = quickActionsBlock.replace(
    /<button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">([\s\S]*?)Edit Customer<\/span>\n\s*<\/button>/m,
    '<button onClick={() => openModal(\'editCustomer\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">$1Edit Customer</span>\n                    </button>'
  );
  // 7. Add Contact
  quickActionsBlock = quickActionsBlock.replace(
    /<button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">([\s\S]*?)Add Contact<\/span>\n\s*<\/button>/m,
    '<button onClick={() => openModal(\'addContact\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">$1Add Contact</span>\n                    </button>'
  );
  // 8. Upload Document
  quickActionsBlock = quickActionsBlock.replace(
    /<button className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">([\s\S]*?)Upload Document<\/span>\n\s*<\/button>/m,
    '<button onClick={() => openModal(\'uploadDoc\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">$1Upload Document</span>\n                    </button>'
  );

  content = content.substring(0, startIdx) + quickActionsBlock + content.substring(endIdx);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Fixed Quick Actions Buttons');
} else {
  console.log('Could not find Quick Actions block');
}
