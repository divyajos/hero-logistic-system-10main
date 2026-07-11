const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add imports
content = content.replace(
  "import ContactsTabView from './ContactsTabView';",
  "import ContactsTabView from './ContactsTabView';\nimport CustomerBillingRulesTab from './CustomerBillingRulesTab';\nimport CustomerPricingTab from './CustomerPricingTab';"
);

// 2. Replace the tab definition
content = content.replace(
  "{ id: 'Pricing & Billing', icon: DollarSign },",
  "{ id: 'Billing Rules', icon: FileText },\n    { id: 'Pricing', icon: DollarSign },"
);

// 3. Update the h1
content = content.replace(
  "<h1 className=\"text-[15px] font-bold text-slate-900\">{activeTab === 'Contacts' ? '6.3 - Customer Contacts' : '6.2 - Customer Details'}</h1>",
  "<h1 className=\"text-[15px] font-bold text-slate-900\">{activeTab === 'Contacts' ? '6.3 - Customer Contacts' : activeTab === 'Billing Rules' ? '6.4 - Customer Billing Rules' : activeTab === 'Pricing' ? '6.5 - Customer Pricing' : '6.2 - Customer Details'}</h1>"
);

// 4. Update the breadcrumbs
content = content.replace(
  "{activeTab === 'Contacts' && (\n              <div className=\"text-[10px] text-slate-500 mt-0.5\">Customers / ABC Motors Pty Ltd / Customer Contacts</div>\n            )}",
  "{activeTab === 'Contacts' && (\n              <div className=\"text-[10px] text-slate-500 mt-0.5\">Customers / ABC Motors Pty Ltd / Customer Contacts</div>\n            )}\n            {activeTab === 'Billing Rules' && (\n              <div className=\"text-[10px] text-slate-500 mt-0.5\">Customers / ABC Motors Pty Ltd / Customer Billing Rules</div>\n            )}\n            {activeTab === 'Pricing' && (\n              <div className=\"text-[10px] text-slate-500 mt-0.5\">Customers / ABC Motors Pty Ltd / Customer Pricing</div>\n            )}"
);

// 5. Add rendering
content = content.replace(
  "{activeTab === 'Contacts' && <ContactsTabView />}",
  "{activeTab === 'Contacts' && <ContactsTabView />}\n        {activeTab === 'Billing Rules' && <CustomerBillingRulesTab />}\n        {activeTab === 'Pricing' && <CustomerPricingTab />}"
);

fs.writeFileSync(filePath, content);
