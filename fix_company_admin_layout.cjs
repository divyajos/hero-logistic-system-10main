const fs = require('fs');

let file = 'src/components/dashboards/CompanyAdminDashboard.jsx';
let lines = fs.readFileSync(file, 'utf8').split('\n');

for (let i = 0; i < lines.length; i++) {
  // Fix grid breakpoints
  if (lines[i].includes('grid-cols-2 md:grid-cols-3 lg:grid-cols-5')) {
    lines[i] = lines[i].replace('grid-cols-2 md:grid-cols-3 lg:grid-cols-5', 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5');
  }

  // Find tables and wrap them
  if (lines[i].includes('<table')) {
    // Check if it's already inside an overflow div
    let alreadyWrapped = false;
    for (let j = 1; j <= 3; j++) {
      if (i - j >= 0 && lines[i - j].includes('overflow-x-auto')) {
        alreadyWrapped = true;
        // Optionally add min-w-0 to the existing wrapper if missing
        if (!lines[i - j].includes('min-w-0')) {
          lines[i - j] = lines[i - j].replace('overflow-x-auto', 'overflow-x-auto min-w-0');
        }
        break;
      }
    }
    
    if (!alreadyWrapped) {
      // Add wrapper before the table
      const indent = lines[i].match(/^\s*/)[0];
      lines[i] = indent + '<div className="overflow-x-auto min-w-0">\n' + lines[i];
      
      // Find matching </table>
      let openTables = 1;
      let j = i + 1;
      while (j < lines.length && openTables > 0) {
        if (lines[j].includes('<table')) openTables++;
        if (lines[j].includes('</table')) openTables--;
        if (openTables === 0) {
          lines[j] = lines[j].replace('</table>', '</table>\n' + indent + '</div>');
          break;
        }
        j++;
      }
    }
  }
}

fs.writeFileSync(file, lines.join('\n'));
