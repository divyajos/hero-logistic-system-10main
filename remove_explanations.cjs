const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'ContactsTabView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// The block to remove starts from {/* Explanations Footer Block */}
const startIdx = content.indexOf('{/* Explanations Footer Block */}');
if (startIdx !== -1) {
  // It ends right before the closing `    </div>\n  );\n};\n\nexport default ContactsTabView;`
  const endIdx = content.indexOf('    </div>\n  );\n};\n\nexport default ContactsTabView;');
  if (endIdx !== -1) {
    content = content.substring(0, startIdx) + content.substring(endIdx);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Successfully removed explanations footer.');
  } else {
    console.log('Could not find end of explanations block.');
  }
} else {
  console.log('Could not find explanations block.');
}
