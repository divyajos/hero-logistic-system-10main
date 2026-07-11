const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'ContactsTabView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Fix "Contact Roles Explained" layout
content = content.replace(
  /<div className="flex items-start gap-3"><span className="px-2 py-0\.5 rounded text-\[10px\] font-bold border (.*?) whitespace-nowrap">(.*?)<\/span><span className="text-slate-600 leading-tight">(.*?)<\/span><\/div>/g,
  '<div className="flex items-start gap-3"><span className="w-32 shrink-0 px-2 py-0.5 rounded text-[10px] font-bold border $1 text-center">$2</span><span className="text-slate-600 leading-tight text-[11px] mt-0.5">$3</span></div>'
);

// 2. Fix "Communication Preferences" layout
content = content.replace(
  /<div className="flex items-center justify-between">\s*<div className="flex items-center gap-2"><div className="w-4 h-4 bg-indigo-600 rounded flex items-center justify-center text-white"><Check size=\{10\} strokeWidth=\{4\}\/><\/div> <span className="font-bold text-slate-700 flex items-center gap-1">(.*?)<\/span><\/div>\s*<span className="text-slate-500 text-\[10px\]">(.*?)<\/span>\s*<\/div>/g,
  `<div className="flex items-start gap-3">
              <div className="flex items-center gap-2 w-28 shrink-0">
                <div className="w-4 h-4 bg-indigo-600 rounded flex items-center justify-center text-white shrink-0"><Check size={10} strokeWidth={4}/></div> 
                <span className="font-bold text-slate-700 flex items-center gap-1">$1</span>
              </div>
              <span className="text-slate-500 text-[10px] leading-tight mt-0.5 flex-1">$2</span>
            </div>`
);

// 3. Fix "Module Navigation Footer" layout
content = content.replace(
  /<div className="flex-1 flex items-center justify-between px-4 overflow-x-auto">/g,
  '<div className="flex-1 flex items-center gap-8 px-4 overflow-x-auto">'
);

// Add shrink-0 to each module nav item
content = content.replace(
  /<div className="flex items-center gap-2 whitespace-nowrap">/g,
  '<div className="flex items-center gap-2 whitespace-nowrap shrink-0">'
);
content = content.replace(
  /<div className="flex items-center gap-2 whitespace-nowrap bg-indigo-600/g,
  '<div className="flex items-center gap-2 whitespace-nowrap shrink-0 bg-indigo-600'
);
content = content.replace(
  /<div className="flex items-center gap-2 whitespace-nowrap opacity-50">/g,
  '<div className="flex items-center gap-2 whitespace-nowrap shrink-0 opacity-50">'
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed alignments in ContactsTabView.jsx');
