const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const startTag = 'const CustomersDashboardView = () => {';
const endTag = 'const AssetInventoryDashboardView = () => {';

const startIndex = content.indexOf(startTag);
const endIndex = content.indexOf(endTag);

if (startIndex !== -1 && endIndex !== -1) {
  let section = content.substring(startIndex, endIndex);

  // Increase text sizes
  section = section.replace(/text-\[10px\]/g, 'text-xs');
  section = section.replace(/text-\[11px\]/g, 'text-sm');
  section = section.replace(/text-\[9px\]/g, 'text-xs');
  section = section.replace(/text-\[13px\]/g, 'text-[15px]');
  
  // Increase icon sizes
  section = section.replace(/size=\{10\}/g, 'size={14}');
  section = section.replace(/size=\{12\}/g, 'size={16}');
  section = section.replace(/size=\{14\}/g, 'size={18}');
  section = section.replace(/size=\{16\}/g, 'size={20}');
  
  // Make inputs/selects slightly larger
  section = section.replace(/py-1\.5/g, 'py-2');
  section = section.replace(/px-3/g, 'px-4');

  // Also fix padding on the table headers
  section = section.replace(/py-3 px-4/g, 'py-4 px-5');
  
  // Also adjust avatars/icons sizes
  section = section.replace(/w-8 h-8/g, 'w-10 h-10');
  section = section.replace(/w-5 h-5/g, 'w-6 h-6');
  
  // Re-write the content
  const newContent = content.substring(0, startIndex) + section + content.substring(endIndex);
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log('Successfully increased sizes in CustomersDashboardView');
} else {
  console.error('Could not find start or end tags');
}
