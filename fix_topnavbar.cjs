const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'common', 'TopNavbar.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// The file currently starts with:
//   const [profileOpen, setProfileOpen] = useState(false);

const prefixToRestore = `import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Bell, Search, HelpCircle, ChevronDown, User, LogOut, Shield, Loader, FileText, Truck, ArrowRight, Menu, MessageSquare } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLogistics } from '../../context/LogisticsContext';

export default function TopNavbar({ onNotificationClick, notificationCount = 3, onMenuClick, activeTab, setActiveTab }) {
  const { user, logout } = useAuth();
`;

// Only prepend if not already there
if (!content.includes('export default function TopNavbar')) {
  // Find where const [profileOpen... starts
  const startIdx = content.indexOf('const [profileOpen, setProfileOpen]');
  if (startIdx !== -1) {
    const newContent = prefixToRestore + '  ' + content.substring(startIdx);
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Restored missing header in TopNavbar.jsx');
  } else {
    // maybe it starts with spaces
    fs.writeFileSync(filePath, prefixToRestore + content, 'utf8');
    console.log('Prepended header to TopNavbar.jsx');
  }
} else {
  console.log('Header already present in TopNavbar.jsx');
}
