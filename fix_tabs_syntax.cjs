const fs = require('fs');

function fixSyntax(file) {
  let code = fs.readFileSync(file, 'utf8');
  // replace className={\` with className={`
  code = code.replace(/className=\{\\\`/g, 'className={`');
  // replace \${ with ${
  code = code.replace(/\\\$\{/g, '${');
  // replace \`} with `}
  code = code.replace(/\\\`\}/g, '`}');
  
  // same for template strings generally, in case
  code = code.replace(/\{\\\`/g, '{`');
  
  fs.writeFileSync(file, code);
}

fixSyntax('src/components/dashboards/CustomerPricingTab.jsx');
fixSyntax('src/components/dashboards/CustomerBillingRulesTab.jsx');
