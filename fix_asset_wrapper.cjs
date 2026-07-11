const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Remove the misplaced tag at the end of the file
const misplacedTag = 'const AssetInventoryDashboardView = () => {';
if (content.endsWith(misplacedTag)) {
  content = content.substring(0, content.length - misplacedTag.length);
} else if (content.includes(misplacedTag)) {
  // If it's near the end
  const lastIndex = content.lastIndexOf(misplacedTag);
  if (lastIndex > content.length - 100) {
    content = content.substring(0, lastIndex) + content.substring(lastIndex + misplacedTag.length);
  }
}

// 2. Insert it back before the assets state
const targetPoint = '  const [assets, setAssets] = React.useState([';
const insertionPoint = content.indexOf(targetPoint);
if (insertionPoint !== -1) {
  content = content.substring(0, insertionPoint) + 'const AssetInventoryDashboardView = () => {\n' + content.substring(insertionPoint);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Successfully restored AssetInventoryDashboardView wrapper.');
} else {
  console.error('Could not find insertion point.');
}
