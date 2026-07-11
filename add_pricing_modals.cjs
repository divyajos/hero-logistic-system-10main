const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerPricingTab.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add SimpleModal Definition
const simpleModalCode = `
const SimpleModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col scale-100 animate-slide-up">
        <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-[15px] font-bold text-slate-900">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-md hover:bg-slate-100">
            <X size={16} />
          </button>
        </div>
        <div className="p-5 overflow-y-auto max-h-[70vh]">
          {children}
        </div>
      </div>
    </div>
  );
};
`;

if (!content.includes('const SimpleModal =')) {
  content = content.replace('const CustomerPricingTab = () => {', simpleModalCode + '\nconst CustomerPricingTab = () => {');
}

// 2. Add State Variables
const stateVars = `
  const [applyTemplateOpen, setApplyTemplateOpen] = useState(false);
  const [importPricingOpen, setImportPricingOpen] = useState(false);
  const [addRuleOpen, setAddRuleOpen] = useState(false);
`;
if (!content.includes('applyTemplateOpen')) {
  content = content.replace('const [activeSubTab, setActiveSubTab] = useState(\'Lane Pricing\');', 'const [activeSubTab, setActiveSubTab] = useState(\'Lane Pricing\');\n' + stateVars);
}

// 3. Update Buttons
content = content.replace(
  '<button className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-100 transition-colors">',
  '<button onClick={() => setApplyTemplateOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-100 transition-colors cursor-pointer">'
);

content = content.replace(
  '<button className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-100 transition-colors">',
  '<button onClick={() => setImportPricingOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-100 transition-colors cursor-pointer">'
);

content = content.replace(
  '<button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors shadow-sm">',
  '<button onClick={() => setAddRuleOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer">'
);


// 4. Add Modals at the end before return statement ends
const modalsCode = `
      {/* Modals */}
      <SimpleModal isOpen={applyTemplateOpen} onClose={() => setApplyTemplateOpen(false)} title="Apply Pricing Template">
        <div className="space-y-4">
          <div className="bg-indigo-50 text-indigo-800 p-3 rounded-lg text-sm flex gap-3">
            <Info className="w-5 h-5 shrink-0 text-indigo-600" />
            <p>Applying a template will overwrite any existing pricing rules that conflict with the template.</p>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Select Template</label>
            <select className="w-full border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Standard National Template</option>
              <option>Premium Next-Day Rates</option>
              <option>Basic Local Metro Rates</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Effective Date</label>
            <input type="date" className="w-full border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" defaultValue="2025-07-01" />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
            <button onClick={() => setApplyTemplateOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">Cancel</button>
            <button onClick={() => { alert('Template applied successfully!'); setApplyTemplateOpen(false); }} className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm cursor-pointer">Apply Template</button>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={importPricingOpen} onClose={() => setImportPricingOpen(false)} title="Import Pricing Rules">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
            <Upload className="w-8 h-8 text-slate-400 mb-3" />
            <h3 className="text-sm font-bold text-slate-800 mb-1">Click or drag file to upload</h3>
            <p className="text-xs text-slate-500 text-center">Supports CSV or Excel spreadsheets</p>
          </div>
          <div className="flex justify-between items-center text-sm">
            <a href="#" className="text-indigo-600 hover:underline font-medium">Download Template Format</a>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
            <button onClick={() => setImportPricingOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">Cancel</button>
            <button onClick={() => { alert('Import processing started!'); setImportPricingOpen(false); }} className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm cursor-pointer">Start Import</button>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={addRuleOpen} onClose={() => setAddRuleOpen(false)} title="Add New Pricing Rule">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Rule Category</label>
            <select className="w-full border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Lane Price</option>
              <option>Vehicle Type Rate</option>
              <option>Surcharge</option>
              <option>Accessorial Charge</option>
              <option>Discount</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Name / Identifier</label>
              <input type="text" className="w-full border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Fuel Surcharge" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Value / Rate</label>
              <input type="text" className="w-full border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. $450 or 15%" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Notes</label>
            <textarea className="w-full border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="3" placeholder="Optional notes for this rule..."></textarea>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
            <button onClick={() => setAddRuleOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">Cancel</button>
            <button onClick={() => { alert('Rule added successfully!'); setAddRuleOpen(false); }} className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm cursor-pointer">Save Rule</button>
          </div>
        </div>
      </SimpleModal>
`;

if (!content.includes('applyTemplateOpen}')) {
  // Add right before the final </div> of the component.
  content = content.replace(/(?:\s*)<\/div>\s*$/i, '\n' + modalsCode + '\n    </div>\n');
}

fs.writeFileSync(filePath, content);
console.log('Done modifying CustomerPricingTab.jsx');
