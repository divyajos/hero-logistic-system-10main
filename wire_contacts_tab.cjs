const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add import
if (!content.includes('import ContactsTabView')) {
  content = content.replace('import { createPortal } from \'react-dom\';', 'import { createPortal } from \'react-dom\';\nimport ContactsTabView from \'./ContactsTabView\';');
}

// 2. Change Header title
content = content.replace(
  '<h1 className="text-[15px] font-bold text-slate-900">6.2 - Customer Details</h1>',
  '<h1 className="text-[15px] font-bold text-slate-900">{activeTab === \'Contacts\' ? \'6.3 - Customer Contacts\' : \'6.2 - Customer Details\'}</h1>'
);

// 3. Add Contacts tab rendering
const overviewTabStr = '{activeTab === \'Overview\' && (';
if (!content.includes('<ContactsTabView />')) {
  content = content.replace(
    overviewTabStr,
    `{activeTab === 'Contacts' && <ContactsTabView />}\n\n        ${overviewTabStr}`
  );
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully wired ContactsTabView');
