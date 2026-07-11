import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Mail, Phone, MessageSquare, Edit, Trash2, CheckCircle, XCircle, Info, ChevronRight, Lock, Check, Users, Plus, FileText } from 'lucide-react';

const DetailModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">{title}</h2>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        {children}
      </div>
    </div>
  , document.body);
};

const ContactsTabView = () => {
  const [modalState, setModalState] = useState({ type: null, data: null });
  const openModal = (type, data = null) => setModalState({ type, data });
  const closeModal = () => setModalState({ type: null, data: null });

  const [contactsList, setContactsList] = useState([
    { id: 'JS', bg: 'bg-indigo-100 text-indigo-700', name: 'John Smith', title: 'Operations Manager', role: 'Primary Contact', roleColor: 'bg-indigo-50 text-indigo-700 border-indigo-100', dept: 'Operations', email: 'john.smith@abcmotors.com.au', phone: '02 8765 4321', mobile: '0401 234 567', primary: true, afterHours: false, channels: ['email', 'phone'] },
    { id: 'MK', bg: 'bg-blue-100 text-blue-700', name: 'Michael King', title: 'Accounts Manager', role: 'Accounts Contact', roleColor: 'bg-emerald-50 text-emerald-700 border-emerald-100', dept: 'Finance', email: 'michael.king@abcmotors.com.au', phone: '02 8765 4322', mobile: '0412 345 678', primary: false, afterHours: true, channels: ['email', 'phone'] },
    { id: 'SP', bg: 'bg-orange-100 text-orange-700', name: 'Sarah Patel', title: 'Logistics Coordinator', role: 'Operations Contact', roleColor: 'bg-blue-50 text-blue-700 border-blue-100', dept: 'Logistics', email: 'sarah.patel@abcmotors.com.au', phone: '02 8765 4323', mobile: '0411 567 890', primary: false, afterHours: false, channels: ['email', 'phone', 'sms'] },
    { id: 'AH', bg: 'bg-red-100 text-red-700', name: 'After Hours Contact', title: '24/7 Contact Person', role: 'After Hours', roleColor: 'bg-slate-100 text-slate-700 border-slate-200', dept: 'Operations', email: 'afterhours@abcmotors.com.au', phone: '02 8765 4333', mobile: '1800 123 456', primary: false, afterHours: true, channels: ['phone', 'app'] },
    { id: 'NT', bg: 'bg-purple-100 text-purple-700', name: 'Nathan Thomas', title: 'Workshop Manager', role: 'Technical Contact', roleColor: 'bg-orange-50 text-orange-700 border-orange-100', dept: 'Workshop', email: 'nathan.thomas@abcmotors.com.au', phone: '02 8765 4324', mobile: '0433 222 111', primary: false, afterHours: false, channels: ['email', 'app'] },
  ]);

  const [prefs, setPrefs] = useState({
    Email: true,
    'Phone Call': true,
    SMS: true,
    'In-App Message': true
  });

  const [perms, setPerms] = useState({
    'Can receive load notifications': true,
    'Can view load documents': true,
    'Can approve PODs': true,
    'Can receive invoices': true,
    'Can view financial information': false,
    'Can create loads': false
  });

  const togglePref = (key) => setPrefs(p => ({ ...p, [key]: !p[key] }));
  const togglePerm = (key) => setPerms(p => ({ ...p, [key]: !p[key] }));

  const handleAddContact = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const firstName = fd.get('firstName') || 'New';
    const lastName = fd.get('lastName') || 'Contact';
    const newContact = {
      id: firstName[0] + lastName[0],
      bg: 'bg-indigo-100 text-indigo-700',
      name: firstName + ' ' + lastName,
      title: fd.get('title') || 'Staff',
      role: 'Operations Contact',
      roleColor: 'bg-blue-50 text-blue-700 border-blue-100',
      dept: 'Operations',
      email: fd.get('email') || '',
      phone: fd.get('phone') || '',
      mobile: '',
      primary: fd.get('primary') === 'on',
      afterHours: false,
      channels: ['email']
    };
    setContactsList([...contactsList, newContact]);
    closeModal();
  };

  const handleEditContact = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const updatedList = contactsList.map(c => {
      if (c.email === modalState.data.email && c.name === modalState.data.name) {
        return {
          ...c,
          name: fd.get('name'),
          title: fd.get('title'),
          email: fd.get('email'),
          mobile: fd.get('mobile')
        };
      }
      return c;
    });
    setContactsList(updatedList);
    closeModal();
  };

  const handleDeleteContact = () => {
    setContactsList(contactsList.filter(c => c !== modalState.data));
    closeModal();
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
              <Users size={20} className="text-indigo-600" /> Customer Contacts
            </h3>
            <p className="text-xs text-slate-500 mt-1">Manage all key contacts for ABC Motors Pty Ltd. Set primary contacts and control communication preferences.</p>
          </div>
          <button onClick={() => openModal('addContact')} className="text-indigo-600 font-bold text-xs flex items-center gap-1 hover:text-indigo-800"><Plus size={14} /> Add Contact</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                <th className="px-5 py-3 whitespace-nowrap">Contact</th>
                <th className="px-5 py-3 whitespace-nowrap">Role</th>
                <th className="px-5 py-3 whitespace-nowrap">Department</th>
                <th className="px-5 py-3 whitespace-nowrap">Email</th>
                <th className="px-5 py-3 whitespace-nowrap">Phone</th>
                <th className="px-5 py-3 whitespace-nowrap">Mobile</th>
                <th className="px-5 py-3 text-center whitespace-nowrap">Primary</th>
                <th className="px-5 py-3 text-center whitespace-nowrap">After Hours</th>
                <th className="px-5 py-3 text-center whitespace-nowrap">Preferred Channel</th>
                <th className="px-5 py-3 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {contactsList.map((c, i) => (
                <tr key={i} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${c.bg}`}>
                        {c.id}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{c.name}</div>
                        <div className="text-slate-500 text-[10px]">{c.title}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold border ${c.roleColor}`}>
                      {c.role}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-600 whitespace-nowrap">{c.dept}</td>
                  <td className="px-5 py-3 text-slate-600 whitespace-nowrap">{c.email}</td>
                  <td className="px-5 py-3 text-slate-600 flex items-center gap-1 whitespace-nowrap"><Phone size={12} className="text-slate-400" /> {c.phone}</td>
                  <td className="px-5 py-3 text-slate-600 whitespace-nowrap"><div className="flex items-center gap-1"><Phone size={12} className="text-slate-400" /> {c.mobile}</div></td>
                  <td className="px-5 py-3 text-center whitespace-nowrap">
                    {c.primary ? <Check size={14} className="text-emerald-500 mx-auto" strokeWidth={3} /> : <XCircle size={14} className="text-red-500 mx-auto" />}
                  </td>
                  <td className="px-5 py-3 text-center whitespace-nowrap">
                    {c.afterHours ? <Check size={14} className="text-emerald-500 mx-auto" strokeWidth={3} /> : <XCircle size={14} className="text-red-500 mx-auto" />}
                  </td>
                  <td className="px-5 py-3 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-1.5 text-indigo-400">
                      {c.channels.includes('email') && <Mail size={14} />}
                      {c.channels.includes('phone') && <Phone size={14} />}
                      {c.channels.includes('sms') && <MessageSquare size={14} />}
                      {c.channels.includes('app') && <span className="bg-indigo-100 text-indigo-600 rounded text-[9px] px-1 font-bold">APP</span>}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2 text-slate-400">
                      <Edit size={14} onClick={() => openModal('editContact', c)} className="hover:text-indigo-600 cursor-pointer" />
                      <Trash2 size={14} onClick={() => openModal('deleteContact', c)} className="hover:text-red-600 cursor-pointer" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-slate-50 border-t border-slate-100 p-4 flex items-center justify-between text-[11px] text-slate-600">
          <div className="flex items-center gap-4">
            <span className="font-bold text-slate-800">Legend:</span>
            <span className="flex items-center gap-1"><Check size={12} className="text-emerald-500" strokeWidth={3}/> Yes</span>
            <span className="flex items-center gap-1"><XCircle size={12} className="text-red-500"/> No</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-bold text-slate-800">Preferred Channel:</span>
            <span className="flex items-center gap-1 text-indigo-400"><Mail size={12} /> Email</span>
            <span className="flex items-center gap-1 text-indigo-400"><Phone size={12} /> Phone</span>
            <span className="flex items-center gap-1 text-indigo-400"><MessageSquare size={12} /> SMS</span>
            <span className="flex items-center gap-1 text-indigo-400"><span className="bg-indigo-100 text-indigo-600 rounded text-[9px] px-1 font-bold">APP</span> In-App Message</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col h-full">
          <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 mb-4">
            <Users size={16} className="text-indigo-600" /> Contact Roles Explained
          </h4>
          <div className="space-y-4 flex-1 text-xs">
            <div className="flex items-start gap-3"><span className="w-32 shrink-0 px-2 py-0.5 rounded text-[10px] font-bold border bg-indigo-50 text-indigo-700 border-indigo-100 text-center">Primary Contact</span><span className="text-slate-600 leading-tight text-[11px] mt-0.5">Main point of contact for all communication.</span></div>
            <div className="flex items-start gap-3"><span className="w-32 shrink-0 px-2 py-0.5 rounded text-[10px] font-bold border bg-emerald-50 text-emerald-700 border-emerald-100 text-center">Accounts Contact</span><span className="text-slate-600 leading-tight text-[11px] mt-0.5">Handles invoicing, payments and credit queries.</span></div>
            <div className="flex items-start gap-3"><span className="w-32 shrink-0 px-2 py-0.5 rounded text-[10px] font-bold border bg-blue-50 text-blue-700 border-blue-100 text-center">Operations Contact</span><span className="text-slate-600 leading-tight text-[11px] mt-0.5">Operational queries, bookings and delivery updates.</span></div>
            <div className="flex items-start gap-3"><span className="w-32 shrink-0 px-2 py-0.5 rounded text-[10px] font-bold border bg-slate-100 text-slate-700 border-slate-200 text-center">After Hours</span><span className="text-slate-600 leading-tight text-[11px] mt-0.5">24/7 contact for urgent issues and breakdowns.</span></div>
            <div className="flex items-start gap-3"><span className="w-32 shrink-0 px-2 py-0.5 rounded text-[10px] font-bold border bg-orange-50 text-orange-700 border-orange-100 text-center">Technical Contact</span><span className="text-slate-600 leading-tight text-[11px] mt-0.5">Vehicle / technical and workshop related queries.</span></div>
          </div>
          <div className="mt-4 bg-indigo-50 text-indigo-800 rounded-lg p-3 text-[11px] flex items-start gap-2 border border-indigo-100">
            <Info size={14} className="mt-0.5 shrink-0" />
            <p>Set at least one Primary Contact and one Accounts Contact.</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col h-full">
          <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 mb-4">
            <Mail size={16} className="text-indigo-600" /> Communication Preferences
          </h4>
          <div className="space-y-4 flex-1 text-xs">
            {Object.keys(prefs).map(k => {
              const checked = prefs[k];
              const desc = k === 'Email' ? 'Use for documents, invoices and reports.' : k === 'Phone Call' ? 'Use for urgent updates and confirmations.' : k === 'SMS' ? 'Use for short updates and notifications.' : 'Use for internal communication and updates.';
              const IconComp = k === 'Email' ? Mail : k === 'Phone Call' ? Phone : k === 'SMS' ? MessageSquare : null;
              return (
                <div key={k} className="flex items-start gap-3 cursor-pointer" onClick={() => togglePref(k)}>
                  <div className="flex items-center gap-2 w-28 shrink-0">
                    <div className={`w-4 h-4 rounded flex items-center justify-center text-white shrink-0 ${checked ? 'bg-indigo-600' : 'border border-slate-300'}`}>{checked && <Check size={10} strokeWidth={4}/>}</div> 
                    <span className="font-bold text-slate-700 flex items-center gap-1">
                      {IconComp && <IconComp size={12}/>} 
                      {!IconComp && <span className="bg-indigo-100 text-indigo-600 rounded text-[9px] px-1">APP</span>}
                      {k.replace(' Call', '')}
                    </span>
                  </div>
                  <span className="text-slate-500 text-[10px] leading-tight mt-0.5 flex-1">{desc}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 bg-indigo-50 rounded-lg p-3 border border-indigo-100">
            <div className="flex items-start gap-2 mb-2">
              <div className="text-indigo-600 mt-0.5"><Phone size={14} /></div>
              <div>
                <h5 className="font-bold text-slate-800 text-xs">Quiet Hours</h5>
                <p className="text-slate-600 text-[10px]">9:00 PM - 7:00 AM (Mon - Sun)</p>
                <p className="text-slate-500 text-[10px] mt-1">Non-urgent messages will be delivered outside quiet hours.</p>
              </div>
            </div>
            <button onClick={() => openModal('editQuietHours')} className="text-indigo-600 font-bold text-xs flex items-center gap-1 mt-2 hover:text-indigo-800"><Edit size={12} /> Edit Quiet Hours</button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col h-full">
          <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 mb-4">
            <Lock size={16} className="text-indigo-600" /> Contact Permissions
          </h4>
          <div className="space-y-3 flex-1 text-xs text-slate-700">
            {Object.keys(perms).map(k => {
              const active = perms[k];
              return (
                <div key={k} className="flex items-center justify-between cursor-pointer" onClick={() => togglePerm(k)}>
                  <span className="text-xs font-bold text-slate-700 select-none">{k}</span>
                  <div className={`w-8 h-4 rounded-full flex items-center p-0.5 transition-colors ${active ? 'bg-indigo-500 justify-end' : 'bg-slate-200 justify-start'}`}><div className="w-3 h-3 bg-white rounded-full shadow-sm"></div></div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 bg-blue-50 text-blue-800 rounded-lg p-3 text-[11px] flex items-start gap-2 border border-blue-100">
            <Info size={14} className="mt-0.5 shrink-0" />
            <p>Permissions apply to all contacts. Individual overrides can be set per contact.</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col h-full">
          <h4 className="font-bold text-slate-800 text-sm mb-4">Quick Actions</h4>
          <div className="space-y-2 flex-1">
            <button onClick={() => openModal('addContact')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold"><span className="flex items-center gap-2"><Plus size={14} className="text-indigo-600"/> Add Contact</span><ChevronRight size={14} className="text-slate-400" /></button>
            <button onClick={() => openModal('editRoles')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold"><span className="flex items-center gap-2"><Edit size={14} className="text-indigo-600"/> Edit Contact Roles</span><ChevronRight size={14} className="text-slate-400" /></button>
            <button onClick={() => openModal('editPrefs')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold"><span className="flex items-center gap-2"><MessageSquare size={14} className="text-indigo-600"/> Set Communication Preferences</span><ChevronRight size={14} className="text-slate-400" /></button>
            <button onClick={() => openModal('editPerms')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold"><span className="flex items-center gap-2"><Users size={14} className="text-indigo-600"/> Manage Contact Permissions</span><ChevronRight size={14} className="text-slate-400" /></button>
            <button onClick={() => openModal('exportContacts')} className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-700 text-xs font-bold mt-auto"><span className="flex items-center gap-2"><FileText size={14} className="text-indigo-600"/> Export Contacts</span><ChevronRight size={14} className="text-slate-400" /></button>
          </div>
        </div>

      </div>

      {/* Modals */}
      <DetailModal isOpen={modalState.type === 'addContact'} onClose={closeModal} title="Add New Contact">
        <form onSubmit={handleAddContact}>
          <div className="p-4 max-h-[70vh] overflow-y-auto space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">First Name</label><input required name="firstName" type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. John" /></div>
              <div><label className="block text-xs font-bold mb-1">Last Name</label><input required name="lastName" type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Smith" /></div>
            </div>
            <div><label className="block text-xs font-bold mb-1">Role / Job Title</label><input required name="title" type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. Operations Manager" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Email Address</label><input required name="email" type="email" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. email@example.com" /></div>
              <div><label className="block text-xs font-bold mb-1">Phone Number</label><input name="phone" type="text" className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="e.g. 0400 000 000" /></div>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mt-2 cursor-pointer select-none">
                <input name="primary" type="checkbox" className="w-4 h-4 text-indigo-600 rounded" />
                Set as Primary Contact
              </label>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Add Contact</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editContact'} onClose={closeModal} title="Edit Contact">
        <form onSubmit={handleEditContact}>
          <div className="p-4 max-h-[70vh] overflow-y-auto space-y-4">
            <div><label className="block text-xs font-bold mb-1">Name</label><input name="name" type="text" defaultValue={modalState.data?.name} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
            <div><label className="block text-xs font-bold mb-1">Role / Job Title</label><input name="title" type="text" defaultValue={modalState.data?.title} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Email Address</label><input name="email" type="email" defaultValue={modalState.data?.email} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-bold mb-1">Mobile</label><input name="mobile" type="text" defaultValue={modalState.data?.mobile} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save Changes</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'deleteContact'} onClose={closeModal} title="Delete Contact">
        <div className="p-4 max-h-[70vh] overflow-y-auto">
          <div className="text-sm text-slate-600">
            Are you sure you want to delete the contact <strong>{modalState.data?.name}</strong>? This action cannot be undone.
          </div>
        </div>
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
          <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
          <button type="button" onClick={handleDeleteContact} className="px-4 py-2 text-sm font-bold text-white bg-red-600 rounded-lg hover:bg-red-700">Delete Contact</button>
        </div>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editQuietHours'} onClose={closeModal} title="Edit Quiet Hours">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 max-h-[70vh] overflow-y-auto space-y-4">
            <p className="text-sm text-slate-600 mb-4">Set times when non-urgent notifications will be paused.</p>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">Start Time</label><input type="time" defaultValue="21:00" className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-bold mb-1">End Time</label><input type="time" defaultValue="07:00" className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Applies To Days</label>
              <select className="w-full px-3 py-2 border rounded-lg text-sm"><option>Monday - Sunday (Everyday)</option><option>Weekends Only</option><option>Custom</option></select>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editRoles'} onClose={closeModal} title="Edit Contact Roles">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 max-h-[70vh] overflow-y-auto">
            <div className="text-sm text-slate-600 mb-4">Assign default roles to contacts.</div>
            <div className="space-y-3">
              {['Primary Contact', 'Accounts Contact', 'Operations Contact', 'After Hours', 'Technical Contact'].map(role => (
                <div key={role} className="flex justify-between items-center bg-slate-50 p-2 rounded border">
                  <span className="font-bold text-xs">{role}</span>
                  <select className="px-2 py-1 border rounded text-xs"><option>Select Contact...</option><option>John Smith</option><option>Michael King</option></select>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editPrefs'} onClose={closeModal} title="Communication Preferences">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 max-h-[70vh] overflow-y-auto">
            <div className="text-sm text-slate-600 mb-4">Select the preferred communication channels for notifications.</div>
            <div className="space-y-3">
              {['Email', 'Phone Call', 'SMS', 'In-App Message'].map(pref => (
                <label key={pref} className="flex items-center gap-3 bg-slate-50 p-3 rounded border cursor-pointer">
                  <input type="checkbox" defaultChecked={prefs[pref]} className="w-4 h-4 text-indigo-600" />
                  <span className="font-bold text-sm text-slate-700">{pref}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'editPerms'} onClose={closeModal} title="Manage Contact Permissions">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
          <div className="p-4 max-h-[70vh] overflow-y-auto">
            <div className="text-sm text-slate-600 mb-4">Set global permissions for what contacts can view and access.</div>
            <div className="space-y-4">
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
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save</button>
          </div>
        </form>
      </DetailModal>

      <DetailModal isOpen={modalState.type === 'exportContacts'} onClose={closeModal} title="Export Contacts">
        <div className="p-4 max-h-[70vh] overflow-y-auto">
          <div className="text-sm text-slate-600 mb-4">Choose format to export your contacts list.</div>
          <div className="flex gap-4">
            <button type="button" onClick={closeModal} className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-4 text-center hover:bg-indigo-50 hover:border-indigo-200 font-bold text-slate-700 flex flex-col items-center justify-center gap-2"><FileText size={24} className="text-emerald-600" /> CSV Excel</button>
            <button type="button" onClick={closeModal} className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-4 text-center hover:bg-indigo-50 hover:border-indigo-200 font-bold text-slate-700 flex flex-col items-center justify-center gap-2"><FileText size={24} className="text-red-600" /> PDF Report</button>
          </div>
        </div>
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
          <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Cancel</button>
        </div>
      </DetailModal>
    </div>
  );
};

export default ContactsTabView;
