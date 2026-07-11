const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add import for CustomerDetailsView
if (!content.includes("import CustomerDetailsView from './CustomerDetailsView';")) {
  const importPoint = content.indexOf('import ');
  content = content.substring(0, importPoint) + "import CustomerDetailsView from './CustomerDetailsView';\n" + content.substring(importPoint);
}

// 2. Add selectedCustomer state
const startOfCustomers = content.indexOf('const CustomersDashboardView = () => {');
const endOfCustomersVars = content.indexOf('  const [searchQuery, setSearchQuery]', startOfCustomers);

if (!content.includes('const [selectedCustomer, setSelectedCustomer] = React.useState(null);')) {
  content = content.substring(0, endOfCustomersVars) + "  const [selectedCustomer, setSelectedCustomer] = React.useState(null);\n" + content.substring(endOfCustomersVars);
}

// 3. Conditional render
const returnStart = content.indexOf('  return (\n    <div className="p-4 sm:p-8', startOfCustomers);
if (returnStart !== -1 && !content.includes('if (selectedCustomer)')) {
  const replacement = `  if (selectedCustomer) {
    return <CustomerDetailsView customer={selectedCustomer} onBack={() => setSelectedCustomer(null)} />;
  }

  return (
    <div className="p-4 sm:p-8`;
  content = content.replace('  return (\n    <div className="p-4 sm:p-8', replacement);
}

// 4. Update onClick in the table row
// Original: onClick={() => alert(`Opening customer details for ${cust.name}...`)}
const oldOnClick = "onClick={() => alert(`Opening customer details for ${cust.name}...`)}";
const newOnClick = "onClick={() => setSelectedCustomer(cust)}";
content = content.replace(oldOnClick, newOnClick);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated CompanyAdminDashboard.jsx');
