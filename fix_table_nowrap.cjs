const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'ContactsTabView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// Add whitespace-nowrap to th
content = content.replace(/<th className="px-5 py-3/g, '<th className="px-5 py-3 whitespace-nowrap');

// Add whitespace-nowrap to td
content = content.replace(/<td className="px-5 py-3/g, '<td className="px-5 py-3 whitespace-nowrap');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Added whitespace-nowrap to ContactsTabView.jsx table cells');
