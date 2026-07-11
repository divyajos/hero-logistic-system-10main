const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'ContactsTabView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add useState and createPortal imports
if (!content.includes("import { useState }")) {
  content = content.replace("import React from 'react';", "import React, { useState } from 'react';\nimport { createPortal } from 'react-dom';");
}

// 2. Add DetailModal component
const detailModalCode = `
const DetailModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return createPortal(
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
  , document.body);
};
`;

if (!content.includes("const DetailModal")) {
  content = content.replace("const ContactsTabView = () => {", detailModalCode + "\nconst ContactsTabView = () => {");
}

// 3. Add state
const stateCode = `
  const [modalState, setModalState] = useState({ type: null, data: null });
  const openModal = (type, data = null) => setModalState({ type, data });
  const closeModal = () => setModalState({ type: null, data: null });
`;
if (!content.includes("const [modalState")) {
  content = content.replace("const contacts =", stateCode + "\n  const contacts =");
}

// 4. Update buttons to open modals
// Top Add Contact
content = content.replace(
  /<button className="text-indigo-600 font-bold text-xs flex items-center gap-1 hover:text-indigo-800">\s*<Plus size=\{14\} \/> Add Contact\s*<\/button>/g,
  '<button onClick={() => openModal(\'addContact\')} className="text-indigo-600 font-bold text-xs flex items-center gap-1 hover:text-indigo-800"><Plus size={14} /> Add Contact</button>'
);
// Table Edit/Delete
content = content.replace(
  /<Edit size=\{14\} className="hover:text-indigo-600 cursor-pointer" \/>/g,
  '<Edit size={14} onClick={() => openModal(\'editContact\', c)} className="hover:text-indigo-600 cursor-pointer" />'
);
content = content.replace(
  /<Trash2 size=\{14\} className="hover:text-red-600 cursor-pointer" \/>/g,
  '<Trash2 size={14} onClick={() => openModal(\'deleteContact\', c)} className="hover:text-red-600 cursor-pointer" />'
);
// Edit Quiet Hours
content = content.replace(
  /<button className="text-indigo-600 font-bold text-xs flex items-center gap-1 mt-2 hover:text-indigo-800">\s*<Edit size=\{12\} \/> Edit Quiet Hours\s*<\/button>/g,
  '<button onClick={() => openModal(\'editQuietHours\')} className="text-indigo-600 font-bold text-xs flex items-center gap-1 mt-2 hover:text-indigo-800"><Edit size={12} /> Edit Quiet Hours</button>'
);

// Quick Actions buttons
content = content.replace(
  /<button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold">\s*<span className="flex items-center gap-2"><Plus size=\{14\} className="text-indigo-600"\/> Add Contact<\/span>\s*<ChevronRight size=\{14\} className="text-slate-400" \/>\s*<\/button>/g,
  '<button onClick={() => openModal(\'addContact\')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold"><span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Contact</span><ChevronRight size={14} className="text-slate-400" /></button>'
);
content = content.replace(
  /<button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold">\s*<span className="flex items-center gap-2"><Edit size=\{14\} className="text-indigo-600"\/> Edit Contact Roles<\/span>\s*<ChevronRight size=\{14\} className="text-slate-400" \/>\s*<\/button>/g,
  '<button onClick={() => openModal(\'editRoles\')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold"><span className="flex items-center gap-2"><Edit size={14} className="text-indigo-600"/> Edit Contact Roles</span><ChevronRight size={14} className="text-slate-400" /></button>'
);
content = content.replace(
  /<button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold">\s*<span className="flex items-center gap-2"><MessageSquare size=\{14\} className="text-indigo-600"\/> Set Communication Preferences<\/span>\s*<ChevronRight size=\{14\} className="text-slate-400" \/>\s*<\/button>/g,
  '<button onClick={() => openModal(\'editPrefs\')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold"><span className="flex items-center gap-2"><MessageSquare size={14} className="text-indigo-600"/> Set Communication Preferences</span><ChevronRight size={14} className="text-slate-400" /></button>'
);
content = content.replace(
  /<button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold">\s*<span className="flex items-center gap-2"><Users size=\{14\} className="text-indigo-600"\/> Manage Contact Permissions<\/span>\s*<ChevronRight size=\{14\} className="text-slate-400" \/>\s*<\/button>/g,
  '<button onClick={() => openModal(\'editPerms\')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold"><span className="flex items-center gap-2"><Users size={14} className="text-indigo-600"/> Manage Contact Permissions</span><ChevronRight size={14} className="text-slate-400" /></button>'
);
content = content.replace(
  /<button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold mt-auto">\s*<span className="flex items-center gap-2"><FileText size=\{14\} className="text-indigo-600"\/> Export Contacts<\/span>\s*<ChevronRight size=\{14\} className="text-slate-400" \/>\s*<\/button>/g,
  '<button onClick={() => openModal(\'exportContacts\')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold mt-auto"><span className="flex items-center gap-2"><FileText size={14} className="text-indigo-600"/> Export Contacts</span><ChevronRight size={14} className="text-slate-400" /></button>'
);

// 5. Add Modals Rendering
const modalsCode = `
      {/* Modals */}
      <DetailModal isOpen={modalState.type === 'addContact'} onClose={closeModal} title="Add New Contact">
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold mb-1">First Name</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. John" /></div>
            <div><label className="block text-xs font-bold mb-1">Last Name</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Smith" /></div>
          </div>
          <div><label className="block text-xs font-bold mb-1">Role / Job Title</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Operations Manager" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold mb-1">Email Address</label><input type="email" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. email@example.com" /></div>
            <div><label className="block text-xs font-bold mb-1">Phone Number</label><input type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. 0400 000 000" /></div>
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mt-2">
              <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded" />
              Set as Primary Contact
            </label>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editContact'} onClose={closeModal} title="Edit Contact">
        <form className="space-y-4">
          <div><label className="block text-xs font-bold mb-1">Name</label><input type="text" defaultValue={modalState.data?.name} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
          <div><label className="block text-xs font-bold mb-1">Role / Job Title</label><input type="text" defaultValue={modalState.data?.title} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold mb-1">Email Address</label><input type="email" defaultValue={modalState.data?.email} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
            <div><label className="block text-xs font-bold mb-1">Mobile</label><input type="text" defaultValue={modalState.data?.mobile} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'deleteContact'} onClose={closeModal} title="Delete Contact">
        <div className="text-sm text-slate-600">
          Are you sure you want to delete the contact <strong>{modalState.data?.name}</strong>? This action cannot be undone.
        </div>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editQuietHours'} onClose={closeModal} title="Edit Quiet Hours">
        <form className="space-y-4">
          <p className="text-sm text-slate-600 mb-4">Set times when non-urgent notifications will be paused.</p>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold mb-1">Start Time</label><input type="time" defaultValue="21:00" className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
            <div><label className="block text-xs font-bold mb-1">End Time</label><input type="time" defaultValue="07:00" className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Applies To Days</label>
            <select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Monday - Sunday (Everyday)</option><option>Weekends Only</option><option>Custom</option></select>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editRoles'} onClose={closeModal} title="Edit Contact Roles">
        <div className="text-sm text-slate-600 mb-4">Assign default roles to contacts.</div>
        <div className="space-y-3">
          {['Primary Contact', 'Accounts Contact', 'Operations Contact', 'After Hours', 'Technical Contact'].map(role => (
            <div key={role} className="flex justify-between items-center bg-slate-50 p-2 rounded border">
              <span className="font-bold text-xs">{role}</span>
              <select className="px-2 py-1 border rounded text-xs"><option>Select Contact...</option><option>John Smith</option><option>Michael King</option></select>
            </div>
          ))}
        </div>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editPrefs'} onClose={closeModal} title="Communication Preferences">
        <div className="text-sm text-slate-600 mb-4">Select the preferred communication channels for notifications.</div>
        <div className="space-y-3">
          {['Email', 'Phone Call', 'SMS', 'In-App Message'].map(pref => (
            <label key={pref} className="flex items-center gap-3 bg-slate-50 p-3 rounded border cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600" />
              <span className="font-bold text-sm text-slate-700">{pref}</span>
            </label>
          ))}
        </div>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editPerms'} onClose={closeModal} title="Manage Contact Permissions">
        <div className="text-sm text-slate-600 mb-4">Set global permissions for what contacts can view and access.</div>
        <div className="space-y-4">
          {['Can receive load notifications', 'Can view load documents', 'Can approve PODs', 'Can receive invoices', 'Can view financial information', 'Can create loads'].map((perm, i) => (
            <div key={perm} className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">{perm}</span>
              <div className={\`w-8 h-4 rounded-full flex items-center p-0.5 cursor-pointer \${i < 4 ? 'bg-indigo-500 justify-end' : 'bg-slate-200 justify-start'}\`}><div className="w-3 h-3 bg-white rounded-full shadow-sm"></div></div>
            </div>
          ))}
        </div>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'exportContacts'} onClose={closeModal} title="Export Contacts">
        <div className="text-sm text-slate-600 mb-4">Choose format to export your contacts list.</div>
        <div className="flex gap-4">
          <button className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-4 text-center hover:bg-indigo-50 hover:border-indigo-200 font-bold text-slate-700 flex flex-col items-center justify-center gap-2"><FileText size={24} className="text-emerald-600" /> CSV Excel</button>
          <button className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-4 text-center hover:bg-indigo-50 hover:border-indigo-200 font-bold text-slate-700 flex flex-col items-center justify-center gap-2"><FileText size={24} className="text-red-600" /> PDF Report</button>
        </div>
      </DetailModal>
`;

if (!content.includes("{/* Modals */}")) {
  content = content.replace("    </div>\n  );\n};\n\nexport default ContactsTabView;", modalsCode + "\n    </div>\n  );\n};\n\nexport default ContactsTabView;");
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Added modals logic to ContactsTabView.jsx');
