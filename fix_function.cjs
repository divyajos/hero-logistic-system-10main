const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const anchor = '  const [assets, setAssets] = React.useState([';
const startIndex = content.indexOf(anchor);

if (startIndex !== -1) {
  // Check if it's already there to prevent duplicates
  const beforeText = content.substring(startIndex - 100, startIndex);
  if (!beforeText.includes('const AssetInventoryDashboardView = () => {')) {
    const newContent = content.substring(0, startIndex) + 'const AssetInventoryDashboardView = () => {\n' + content.substring(startIndex);
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Successfully added AssetInventoryDashboardView function declaration');
  } else {
    console.log('Function declaration already exists nearby');
  }
} else {
  console.error('Could not find anchor');
}
