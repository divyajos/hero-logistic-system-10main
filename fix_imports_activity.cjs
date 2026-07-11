const fs = require('fs');
let file = 'src/components/dashboards/CustomerActivityTab.jsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(/import \{[\s\S]*?\} from 'lucide-react';/, `import { 
  Calendar, ChevronDown, Filter, Download, FileText, DollarSign, MessageSquare, 
  Settings, Zap, CheckCircle, AlertTriangle, Truck, Upload, ArrowUpRight, 
  Activity, Users, Copy, Eye, MoreHorizontal, HelpCircle, FileCheck, 
  AlertCircle, ShieldAlert, FileMinus, FilePlus, PlayCircle, PauseCircle, Phone,
  Search, ChevronLeft, ChevronRight
} from 'lucide-react';`);
fs.writeFileSync(file, content);
