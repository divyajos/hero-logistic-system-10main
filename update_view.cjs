const fs = require('fs');
let file = 'src/components/dashboards/CustomerDetailsView.jsx';
let content = fs.readFileSync(file, 'utf8');

// Add imports
if (!content.includes('CustomerDocumentsTab')) {
  content = content.replace("import CustomerPricingTab from './CustomerPricingTab';", "import CustomerPricingTab from './CustomerPricingTab';\nimport CustomerDocumentsTab from './CustomerDocumentsTab';\nimport CustomerActivityTab from './CustomerActivityTab';");
}

// Update Header Titles
content = content.replace(
  "activeTab === 'Pricing' ? '6.5 - Customer Pricing' : '6.2 - Customer Details'}</h1>",
  "activeTab === 'Pricing' ? '6.5 - Customer Pricing' : activeTab === 'Documents' ? '6.6 - Customer Documents' : activeTab === 'Activity' ? '6.7 - Customer Activity' : '6.2 - Customer Details'}</h1>"
);

// Add breadcrumb texts for new tabs
content = content.replace(
  "{activeTab === 'Pricing' && (",
  "{activeTab === 'Documents' && (\n              <div className=\"text-[10px] text-slate-500 mt-0.5\">Customers / ABC Motors Pty Ltd / Customer Documents</div>\n            )}\n            {activeTab === 'Activity' && (\n              <div className=\"text-[10px] text-slate-500 mt-0.5\">Customers / ABC Motors Pty Ltd / Customer Activity</div>\n            )}\n            {activeTab === 'Pricing' && ("
);

// Render tabs
content = content.replace(
  "{activeTab === 'Pricing' && <CustomerPricingTab />}",
  "{activeTab === 'Pricing' && <CustomerPricingTab />}\n        {activeTab === 'Documents' && <CustomerDocumentsTab />}\n        {activeTab === 'Activity' && <CustomerActivityTab />}"
);

fs.writeFileSync(file, content);
console.log('Done updating CustomerDetailsView.jsx');
