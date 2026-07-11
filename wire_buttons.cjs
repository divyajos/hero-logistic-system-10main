const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add DetailModal component at the top after imports
if (!content.includes('const DetailModal')) {
  const importEnd = content.indexOf('export default function CustomerDetailsView');
  const modalCode = `
const DetailModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        <div className="p-4 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save</button>
        </div>
      </div>
    </div>
  );
};

`;
  content = content.slice(0, importEnd) + modalCode + content.slice(importEnd);
}

// 2. Add state inside CustomerDetailsView
if (!content.includes('const [modalState, setModalState]')) {
  const stateInjection = `
  const [modalState, setModalState] = useState({ type: null, data: null });
  const openModal = (type, data = null) => setModalState({ type, data });
  const closeModal = () => setModalState({ type: null, data: null });
`;
  const insertPos = content.indexOf("const tabs = [");
  content = content.slice(0, insertPos) + stateInjection + '\n  ' + content.slice(insertPos);
}

// 3. Inject Modals at the end of return statement
if (!content.includes('<DetailModal isOpen={modalState.type ===')) {
  const modalRenders = `
      {/* Modals */}
      <DetailModal isOpen={modalState.type === 'createLoad'} onClose={closeModal} title="Create New Load">
        <p className="text-sm text-slate-600">Form to create a new load for this customer will go here.</p>
      </DetailModal>
      <DetailModal isOpen={modalState.type === 'message'} onClose={closeModal} title="Send Message">
        <textarea className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-indigo-500" rows="4" placeholder="Type your message here..."></textarea>
      </DetailModal>
      <DetailModal isOpen={modalState.type === 'editCustomer'} onClose={closeModal} title="Edit Customer Details">
        <p className="text-sm text-slate-600">Form to edit company info, ABN, terms, etc.</p>
      </DetailModal>
      <DetailModal isOpen={modalState.type === 'editSection'} onClose={closeModal} title="Edit Section">
        <p className="text-sm text-slate-600">Form to edit {modalState.data || 'details'}.</p>
      </DetailModal>
      <DetailModal isOpen={modalState.type === 'addContact'} onClose={closeModal} title="Add New Contact">
        <div className="space-y-3">
          <input type="text" placeholder="Name" className="w-full border border-slate-200 rounded p-2 text-sm" />
          <input type="text" placeholder="Role" className="w-full border border-slate-200 rounded p-2 text-sm" />
          <input type="email" placeholder="Email" className="w-full border border-slate-200 rounded p-2 text-sm" />
        </div>
      </DetailModal>
      <DetailModal isOpen={modalState.type === 'addNote'} onClose={closeModal} title="Add Note">
        <textarea className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-indigo-500" rows="3" placeholder="Enter note..."></textarea>
      </DetailModal>
      <DetailModal isOpen={modalState.type === 'enableModule'} onClose={closeModal} title="Enable Module">
        <p className="text-sm text-slate-600">Select a new transport module to enable for this customer.</p>
      </DetailModal>
      <DetailModal isOpen={modalState.type === 'uploadDoc'} onClose={closeModal} title="Upload Document">
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center text-slate-500">
          <Upload size={24} className="mb-2 text-slate-400" />
          <p className="text-sm">Drag and drop file here, or click to browse</p>
        </div>
      </DetailModal>
`;
  // find the last closing div of CustomerDetailsView
  const lastDiv = content.lastIndexOf('</div>');
  content = content.substring(0, lastDiv) + modalRenders + content.substring(lastDiv);
}

// 4. Replace buttons with onClick handlers
const replacements = [
  // Top nav buttons
  { search: 'className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1.5 px-4', replace: 'onClick={() => openModal(\'createLoad\')} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1.5 px-4' },
  { search: 'className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-1.5 text-xs shadow-sm transition-colors">\n            <MessageSquare', replace: 'onClick={() => openModal(\'message\')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-1.5 text-xs shadow-sm transition-colors">\n            <MessageSquare' },
  { search: 'className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-1.5 text-xs shadow-sm transition-colors">\n            <Edit size={14} /> Edit Customer', replace: 'onClick={() => openModal(\'editCustomer\')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-1.5 text-xs shadow-sm transition-colors">\n            <Edit size={14} /> Edit Customer' },
  
  // Section Edit Buttons
  { search: 'className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"', replace: 'onClick={() => openModal(\'editSection\', \'Company Information\')} className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"' },
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Add Contact', replace: 'onClick={() => openModal(\'addContact\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Add Contact' },
  
  // View All links to Tabs
  { search: 'className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1">View All Contacts &rarr;', replace: 'onClick={() => setActiveTab(\'Contacts\')} className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1">View All Contacts &rarr;' },
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800">Manage Modules', replace: 'onClick={() => setActiveTab(\'Transport Modules\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">Manage Modules' },
  { search: 'className="text-xs font-bold text-indigo-600 hover:underline">Enable Module', replace: 'onClick={() => openModal(\'enableModule\')} className="text-xs font-bold text-indigo-600 hover:underline">Enable Module' },
  
  // Quick Actions
  { search: 'className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">\n                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 mb-2 group-hover:bg-indigo-600 group-hover:text-white transition-colors">\n                      <FileText', replace: 'onClick={() => openModal(\'createLoad\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">\n                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 mb-2 group-hover:bg-indigo-600 group-hover:text-white transition-colors">\n                      <FileText' },
  { search: 'className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">\n                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2 group-hover:bg-emerald-600 group-hover:text-white transition-colors">\n                      <DollarSign', replace: 'onClick={() => setActiveTab(\'Pricing & Billing\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">\n                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2 group-hover:bg-emerald-600 group-hover:text-white transition-colors">\n                      <DollarSign' },
  { search: 'className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">\n                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-2 group-hover:bg-blue-600 group-hover:text-white transition-colors">\n                      <MessageSquare', replace: 'onClick={() => openModal(\'message\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">\n                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-2 group-hover:bg-blue-600 group-hover:text-white transition-colors">\n                      <MessageSquare' },
  { search: 'className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">\n                    <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-2 group-hover:bg-amber-600 group-hover:text-white transition-colors">\n                      <Upload', replace: 'onClick={() => openModal(\'uploadDoc\')} className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors group">\n                    <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-2 group-hover:bg-amber-600 group-hover:text-white transition-colors">\n                      <Upload' },
  
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Add Note', replace: 'onClick={() => openModal(\'addNote\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Add Note' },
  
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All Loads &rarr;', replace: 'onClick={() => setActiveTab(\'Activity\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All Loads &rarr;' },
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">View Financial Details &rarr;', replace: 'onClick={() => setActiveTab(\'Financials\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">View Financial Details &rarr;' },
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1">View All Instructions &rarr;', replace: 'onClick={() => setActiveTab(\'Instructions\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1">View All Instructions &rarr;' },
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All Invoices &rarr;', replace: 'onClick={() => setActiveTab(\'Financials\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All Invoices &rarr;' },
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All</button>\n                  </div>\n                </div>\n              </div>\n              \n              {/* Documents */}', replace: 'onClick={() => setActiveTab(\'Activity\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All</button>\n                  </div>\n                </div>\n              </div>\n              \n              {/* Documents */}' },
  
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Upload', replace: 'onClick={() => openModal(\'uploadDoc\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Upload' },
  { search: 'className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All</button>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>', replace: 'onClick={() => setActiveTab(\'Documents\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All</button>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>' },
  
  // Download buttons
  { search: 'className="text-slate-400 hover:text-indigo-600"><Download', replace: 'onClick={() => alert("Downloading document...")} className="text-slate-400 hover:text-indigo-600"><Download' },
];

replacements.forEach(({ search, replace }) => {
  // Use a regex global replace if it's generic enough, else normal replace
  if (search.includes('Download') || search.includes('editSection')) {
    content = content.split(search).join(replace);
  } else {
    content = content.replace(search, replace);
  }
});

// Since the edit buttons share the same class, let's fix the ones we missed
content = content.replace(/className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"/g, 'onClick={() => openModal(\'editSection\', \'Section\')} className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"');

// Fix any 'Add Note' buttons missed
content = content.replace(/<button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}\/> Add Note<\/button>/g, '<button onClick={() => openModal(\'addNote\')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"><Plus size={14}/> Add Note</button>');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully wired up buttons and modals in Overview tab.');
