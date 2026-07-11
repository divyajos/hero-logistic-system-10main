const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'ContactsTabView.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// Replace the lucide-react import
content = content.replace(
  "import { Mail, Phone, MessageSquare, Edit, Trash2, CheckCircle, XCircle, Info, ChevronRight, Lock, Check } from 'lucide-react';",
  "import { Mail, Phone, MessageSquare, Edit, Trash2, CheckCircle, XCircle, Info, ChevronRight, Lock, Check, Users, Plus, FileText } from 'lucide-react';"
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed imports in ContactsTabView.jsx');
