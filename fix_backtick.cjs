const fs = require('fs');
const file = 'src/components/dashboards/CustomerDetailsView.jsx';
let code = fs.readFileSync(file, 'utf8');
code = code.replace(/\\`/g, '`');
fs.writeFileSync(file, code);
