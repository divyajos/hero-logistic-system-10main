const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// The replacement content for the modals
const newModals = `      {/* Modals */}
      {/* Create Load Modal */}
      <DetailModal isOpen={modalState.type === 'createLoad'} onClose={closeModal} title="Create New Load">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <p className="text-xs text-slate-500 mb-2">New loads will be created in the Draft queue.</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Origin *</label>
              <input required placeholder="e.g. Sydney Depot" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Destination *</label>
              <input required placeholder="e.g. Canberra Branch" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Cargo Type *</label>
            <input required placeholder="e.g. Beverages, Electronics, Dry Goods" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Weight</label>
              <input placeholder="e.g. 6.2t" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Priority</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Assign Driver</label>
            <input placeholder="Driver name (optional)" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Notes</label>
            <textarea placeholder="Additional notes..." rows="2" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
          </div>
        </form>
      </DetailModal>

      {/* Message Modal */}
      <DetailModal isOpen={modalState.type === 'message'} onClose={closeModal} title="Send Message">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">To</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Sarah Mitchell (Account Manager)</option>
              <option>John Smith (Operations Manager)</option>
              <option>Primary Customer Contact</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Message</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="4" placeholder="Type your message here..."></textarea>
          </div>
        </form>
      </DetailModal>

      {/* Edit Customer Modal */}
      <DetailModal isOpen={modalState.type === 'editCustomer'} onClose={closeModal} title="Edit Customer Details">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Company Name</label>
            <input defaultValue={customer?.name || 'ABC Motors Pty Ltd'} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">ABN</label>
              <input defaultValue={customer?.abn || '12 345 678 901'} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">ACN</label>
              <input defaultValue="123 456 789" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Account Category</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option value="Strategic">Strategic Account</option>
              <option value="Standard">Standard Account</option>
              <option value="Enterprise">Enterprise</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Billing Terms</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                <option value="30">30 Days EOM</option>
                <option value="14">14 Days EOM</option>
                <option value="7">7 Days EOM</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Credit Limit ($)</label>
              <input type="number" defaultValue="250000" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
        </form>
      </DetailModal>

      {/* Edit Section Modal */}
      <DetailModal isOpen={modalState.type === 'editSection'} onClose={closeModal} title={\`Edit \${modalState.data || 'Section'}\`}>
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <p className="text-sm text-slate-600 mb-4">Make changes to the {modalState.data} section.</p>
          <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="5" defaultValue="Existing content..." />
        </form>
      </DetailModal>

      {/* Add Contact Modal */}
      <DetailModal isOpen={modalState.type === 'addContact'} onClose={closeModal} title="Add New Contact">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">First Name</label>
              <input required placeholder="First Name" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Last Name</label>
              <input required placeholder="Last Name" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Role / Job Title</label>
            <input required placeholder="e.g. Accounts Manager" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
            <input required type="email" placeholder="email@company.com" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone Number</label>
            <input required type="tel" placeholder="0400 000 000" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input type="checkbox" id="isPrimary" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
            <label htmlFor="isPrimary" className="text-xs text-slate-700 font-medium">Set as Primary Contact</label>
          </div>
        </form>
      </DetailModal>

      {/* Add Note Modal */}
      <DetailModal isOpen={modalState.type === 'addNote'} onClose={closeModal} title="Add Note">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Note Content</label>
            <textarea required className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="4" placeholder="Enter note..."></textarea>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Tag</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Account Update</option>
              <option>Issue Log</option>
              <option>Meeting</option>
            </select>
          </div>
        </form>
      </DetailModal>

      {/* Enable Module Modal */}
      <DetailModal isOpen={modalState.type === 'enableModule'} onClose={closeModal} title="Enable Module">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <p className="text-sm text-slate-600 mb-4">Select a new transport module to enable for this customer.</p>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Module Type</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Refrigerated Freight</option>
              <option>Car Carrying</option>
              <option>Heavy Haulage</option>
              <option>Livestock</option>
            </select>
          </div>
        </form>
      </DetailModal>

      {/* Upload Document Modal */}
      <DetailModal isOpen={modalState.type === 'uploadDoc'} onClose={closeModal} title="Upload Document">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/50 rounded-xl p-8 flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:bg-indigo-50 transition-colors">
            <Upload size={32} className="mb-3 text-indigo-400" />
            <p className="text-sm font-bold text-slate-700 mb-1">Click to browse or drag file here</p>
            <p className="text-xs text-slate-500">Supports PDF, JPG, PNG up to 10MB</p>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Document Type</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Contract</option>
              <option>Insurance</option>
              <option>Compliance</option>
              <option>Other</option>
            </select>
          </div>
        </form>
      </DetailModal>

      {/* Create Invoice Modal (For Quick Actions) */}
      <DetailModal isOpen={modalState.type === 'createInvoice'} onClose={closeModal} title="Create Invoice">
        <form onSubmit={(e) => { e.preventDefault(); closeModal(); }} className="space-y-4 text-left">
          <p className="text-sm text-slate-600 mb-2">Generate a new invoice for outstanding loads.</p>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Invoice Date</label>
            <input type="date" required className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Due Date</label>
            <input type="date" required className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </form>
      </DetailModal>`;

// Find where to replace
const startIndex = content.indexOf('{/* Modals */}');
const endIndex = content.indexOf('</div>\n  );\n}\n'); // Right before the end of the component

if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + newModals + '\n' + content.substring(endIndex);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Successfully updated modal contents.');
} else {
  console.log('Could not find modal section to replace.');
}
