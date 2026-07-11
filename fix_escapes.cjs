const fs = require('fs');

['src/components/dashboards/CustomerActivityTab.jsx', 'src/components/dashboards/CustomerDocumentsTab.jsx'].forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\\\${/g, '${');
  content = content.replace(/\\`/g, '`');
  fs.writeFileSync(file, content);
});
console.log('Fixed escape sequences');
