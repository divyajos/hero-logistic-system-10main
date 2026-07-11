const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CustomerDetailsView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add createPortal import
if (!content.includes("import { createPortal } from 'react-dom';")) {
  content = "import { createPortal } from 'react-dom';\n" + content;
}

// 2. Wrap DetailModal in createPortal
const detailModalStart = content.indexOf('const DetailModal = ({ isOpen, onClose, title, children }) => {');
const returnIdx = content.indexOf('return (', detailModalStart);
if (returnIdx !== -1 && !content.substring(returnIdx, returnIdx + 50).includes('createPortal')) {
  const returnContentStart = returnIdx + 8; // skip "return ("
  const nextDiv = content.indexOf('<div', returnContentStart);
  
  // Replace `return (\n    <div` with `return createPortal(\n    <div`
  // And the corresponding closing `);\n};` to `, document.body);\n};`
  
  const endModalIdx = content.indexOf('  );\n};\n', nextDiv);
  if (endModalIdx !== -1) {
    content = content.substring(0, returnIdx) + 
              'return createPortal(' + 
              content.substring(returnContentStart, endModalIdx) + 
              '  , document.body);\n};\n' + 
              content.substring(endModalIdx + 8);
  }
}

// 3. Fix Contacts Truncation
// Current classes: `sm:w-1/3`, `sm:w-1/4`, `sm:w-5/12`
// We will replace these specific width classes inside the Contacts section to let flex handle it better.

const contactsStartIdx = content.indexOf('{/* Contacts */}');
const contactsEndIdx = content.indexOf('{/* Transport Modules */}');

if (contactsStartIdx !== -1 && contactsEndIdx !== -1) {
  let contactsSection = content.substring(contactsStartIdx, contactsEndIdx);
  
  // Replace `sm:w-1/3` with `flex-1` on the left container
  contactsSection = contactsSection.replace(/sm:w-1\/3/g, 'flex-1');
  
  // Replace `sm:w-1/4` with `px-4` on the middle container (Badge)
  contactsSection = contactsSection.replace(/sm:w-1\/4 flex justify-start sm:justify-center shrink-0/g, 'px-4 flex justify-start sm:justify-center shrink-0');
  
  // Replace `sm:w-5/12` with nothing on the right container (it's already shrink-0)
  contactsSection = contactsSection.replace(/sm:w-5\/12/g, '');
  
  content = content.substring(0, contactsStartIdx) + contactsSection + content.substring(contactsEndIdx);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed Modal portal and Contacts truncation.');
