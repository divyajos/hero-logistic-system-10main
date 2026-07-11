const fs = require('fs');

function addImports(file, newImports) {
  let content = fs.readFileSync(file, 'utf8');
  let match = content.match(/import \{([^}]+)\} from 'lucide-react';/);
  if (match) {
    let existing = match[1].split(',').map(s => s.trim());
    newImports.forEach(i => {
      if (!existing.includes(i)) {
        existing.push(i);
      }
    });
    content = content.replace(match[0], `import { ${existing.join(', ')} } from 'lucide-react';`);
    fs.writeFileSync(file, content);
  }
}

addImports('src/components/dashboards/CustomerBillingRulesTab.jsx', ['Phone', 'Lock']);
addImports('src/components/dashboards/CustomerPricingTab.jsx', ['RefreshCw']);
