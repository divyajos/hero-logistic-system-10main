const fs = require('fs');
let code = fs.readFileSync('src/components/dashboards/ContactsTabView.jsx', 'utf8');

// The problematic lines:
// className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${c.bg}\`}>
// we need to remove the backslash before the backtick.
code = code.replace(/className=\{\`([^\`]+)\\\`\}/g, 'className={`$1`}');
// Wait, the template string starts with ` but the closing is \`}.
// Let's just fix it manually.
code = code.replace(/\\`\}/g, '`}');
code = code.replace(/\{\\\`/g, '{`');

// The second error:
// Expected corresponding JSX closing tag for 'div'.
// Line 412: </label> instead of </div> or similar. Wait!
/*
            {Object.keys(perms).map((perm) => {
              const active = perms[perm];
              return (
                <label key={perm} className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-bold text-slate-700">{perm}</span>
                  <input type="checkbox" className="hidden" defaultChecked={active} />
                  <div className={`w-8 h-4 rounded-full flex items-center p-0.5 ${active ? 'bg-indigo-500 justify-end' : 'bg-slate-200 justify-start'}`}><div className="w-3 h-3 bg-white rounded-full shadow-sm"></div></div>
                </label>
              );
            })}
*/
// Let's check the actual file to see what it is.
fs.writeFileSync('src/components/dashboards/ContactsTabView.jsx', code);
