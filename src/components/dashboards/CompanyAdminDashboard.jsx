import CustomerDetailsView from './CustomerDetailsView';
import React from 'react';
import {
  Package, Truck, DollarSign, Globe, Users, Box, Zap, Activity,
  Plus, SlidersHorizontal, Search, FileText, AlertCircle, CheckCircle2, UserCheck,
  Truck as TruckIcon, MapPin, Trash2, ChevronLeft, Camera, Upload, Clock,
  Wrench, Shield, Droplet, List, Grid, X, UserPlus, Clipboard, Star, Edit, Building, Store, ShieldAlert,
  Power, Settings, User, RotateCcw, RefreshCw, Check, Target,
  TrendingUp, TrendingDown, CreditCard, BarChart2, PieChart, ArrowUpRight, ArrowDownRight,
  Download, Eye, Lock, Unlock, MoreVertical, Mail, Phone, Calendar,
  Key, Save, ChevronRight, ChevronDown as ChevronDownIcon, Bell, MessageSquare,
  LifeBuoy, Headphones, Inbox, Printer, ArrowLeft, Gauge, Image as ImageIcon, ArrowRight, ChevronDown, ChevronsUpDown, Flag, Info, Car, Weight, Navigation,
  Menu, CheckCircle, Award, Filter, Columns, ArrowUpDown, AlertTriangle
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

import LiveTrackingDashboard from './LiveTrackingDashboard';
import MessagesDashboard from './MessagesDashboard';
import WarehouseDashboard from './WarehouseDashboard';
import ReportsDashboard from './ReportsDashboard';
import SettingsPanels from './SettingsPanels';
import AccountsDashboard from './AccountsDashboard';
import AiCenterDashboard from './AiCenterDashboard';
import AILoadBuilder from './AILoadBuilder';
import MyTicketsDashboard from './MyTicketsDashboard';
import OpenTicketsDashboard from './OpenTicketsDashboard';
import KnowledgeBaseDashboard from './KnowledgeBaseDashboard';
import DriversListDashboard from './DriversListDashboard';


const SimpleModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col scale-100 animate-slide-up">
        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-[15px] font-bold text-gray-900">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-100">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto max-h-[70vh]">
          {children}
        </div>
      </div>
    </div>
  );
};

const CommandCenterDashboard = ({ setActiveTab }) => {
  const [createLoadOpen, setCreateLoadOpen] = React.useState(false);
  const [assignDriverOpen, setAssignDriverOpen] = React.useState(false);
  const [trackLoadOpen, setTrackLoadOpen] = React.useState(false);
  const [createCustomerOpen, setCreateCustomerOpen] = React.useState(false);
  const [createInvoiceOpen, setCreateInvoiceOpen] = React.useState(false);
  const [supportTicketOpen, setSupportTicketOpen] = React.useState(false);
  const [moreActionsOpen, setMoreActionsOpen] = React.useState(false);

  return (
    <div className="p-4 lg:p-6 bg-white min-h-screen max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight leading-none mb-1.5">Command Centre</h1>
          <p className="text-gray-500 text-[13px]">Overview of your fleet operations</p>
        </div>

        <div className="flex items-center">
          <button
            onClick={() => setActiveTab && setActiveTab('loads')}
            className="bg-[#FFD400] hover:bg-yellow-400 text-black text-[13px] font-semibold py-2 px-4 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" /> New Load <ChevronDownIcon className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mb-6">
        {/* Loads */}
        <div onClick={() => setActiveTab && setActiveTab('loads')} className="bg-white p-4 rounded-xl border border-blue-300 flex flex-col justify-between hover:border-blue-300 transition-colors cursor-pointer group">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-start gap-1.5 min-w-0 pr-2">
              <Box className="w-4 h-4 text-blue-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-semibold text-gray-800 leading-tight">Loads (MTD)</span>
            </div>
            <span className="text-[11px] font-bold text-green-500 shrink-0">↑14%</span>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900 leading-none mb-1">12,482</div>
            <div className="text-[10px] text-gray-500 truncate">vs last month 10,927</div>
          </div>
        </div>
        {/* Active Fleet */}
        <div onClick={() => setActiveTab && setActiveTab('vehicles')} className="bg-white p-4 rounded-xl border border-green-300 flex flex-col justify-between hover:border-green-300 transition-colors cursor-pointer group">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-start gap-1.5 min-w-0 pr-2">
              <TruckIcon className="w-4 h-4 text-green-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-semibold text-gray-800 leading-tight">Active Fleet</span>
            </div>
            <span className="text-[11px] font-bold text-green-500 shrink-0">↑2%</span>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900 leading-none mb-1">415</div>
            <div className="text-[10px] text-gray-500 truncate">of 482 total</div>
          </div>
        </div>
        {/* Monthly Revenue */}
        <div onClick={() => setActiveTab && setActiveTab('finance')} className="bg-white p-4 rounded-xl border border-purple-300 flex flex-col justify-between hover:border-purple-300 transition-colors cursor-pointer group">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-start gap-1.5 min-w-0 pr-2">
              <DollarSign className="w-4 h-4 text-purple-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-semibold text-gray-800 leading-tight">Monthly Revenue</span>
            </div>
            <span className="text-[11px] font-bold text-green-500 shrink-0">↑4.5%</span>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900 leading-none mb-1">$1.2M</div>
            <div className="text-[10px] text-gray-500 truncate">vs last month $1.15M</div>
          </div>
        </div>
        {/* Branches */}
        <div onClick={() => setActiveTab && setActiveTab('branches')} className="bg-white p-4 rounded-xl border border-orange-300 flex flex-col justify-between hover:border-orange-300 transition-colors cursor-pointer group">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-start gap-1.5 min-w-0 pr-2">
              <Building className="w-4 h-4 text-orange-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-semibold text-gray-800 leading-tight">Branches</span>
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900 leading-none mb-1">12</div>
            <div className="text-[10px] text-gray-500 truncate">Active branches</div>
          </div>
        </div>
        {/* Total Depots */}
        <div onClick={() => setActiveTab && setActiveTab('warehouse')} className="bg-white p-4 rounded-xl border border-teal-300 flex flex-col justify-between hover:border-teal-300 transition-colors cursor-pointer group">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-start gap-1.5 min-w-0 pr-2">
              <Store className="w-4 h-4 text-teal-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-semibold text-gray-800 leading-tight">Total Depots</span>
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900 leading-none mb-1">24</div>
            <div className="text-[10px] text-gray-500 truncate">Across 3 countries</div>
          </div>
        </div>
      </div>

      {/* Quick Actions Row */}
      <div className="bg-white border border-green-400 rounded-xl p-4 mb-6 overflow-x-auto relative">
        <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider mb-3">Quick Actions</h3>
        <div className="flex gap-4 min-w-[700px]">
          <button onClick={() => setActiveTab && setActiveTab('loads')} className="flex-1 flex items-start gap-2.5 text-left hover:bg-gray-50 p-1 -m-1 rounded transition-colors cursor-pointer">
            <Plus className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-gray-900 whitespace-nowrap truncate">New Load</div>
              <div className="text-[10px] text-gray-500 mt-0.5 whitespace-nowrap truncate">Create a new load</div>
            </div>
          </button>
          <div className="w-px bg-gray-100"></div>
          <button onClick={() => setAssignDriverOpen(true)} className="flex-1 flex items-start gap-2.5 text-left hover:bg-gray-50 p-1 -m-1 rounded transition-colors cursor-pointer">
            <UserPlus className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-gray-900 whitespace-nowrap truncate">Assign Driver</div>
              <div className="text-[10px] text-gray-500 mt-0.5 whitespace-nowrap truncate">Assign to load</div>
            </div>
          </button>
          <div className="w-px bg-gray-100"></div>
          <button onClick={() => setTrackLoadOpen(true)} className="flex-1 flex items-start gap-2.5 text-left hover:bg-gray-50 p-1 -m-1 rounded transition-colors cursor-pointer">
            <MapPin className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-gray-900 whitespace-nowrap truncate">Track Load</div>
              <div className="text-[10px] text-gray-500 mt-0.5 whitespace-nowrap truncate">Live tracking</div>
            </div>
          </button>
          <div className="w-px bg-gray-100"></div>
          <button onClick={() => setCreateCustomerOpen(true)} className="flex-1 flex items-start gap-2.5 text-left hover:bg-gray-50 p-1 -m-1 rounded transition-colors cursor-pointer">
            <User className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-gray-900 whitespace-nowrap truncate">Create Customer</div>
              <div className="text-[10px] text-gray-500 mt-0.5 whitespace-nowrap truncate">Add new customer</div>
            </div>
          </button>
          <div className="w-px bg-gray-100"></div>
          <button onClick={() => setCreateInvoiceOpen(true)} className="flex-1 flex items-start gap-2.5 text-left hover:bg-gray-50 p-1 -m-1 rounded transition-colors cursor-pointer">
            <FileText className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-gray-900 whitespace-nowrap truncate">Create Invoice</div>
              <div className="text-[10px] text-gray-500 mt-0.5 whitespace-nowrap truncate">Generate invoice</div>
            </div>
          </button>
          <div className="w-px bg-gray-100"></div>
          <div className="flex-1 relative">
            <button onClick={() => setMoreActionsOpen(!moreActionsOpen)} className="w-full flex items-start gap-2.5 text-left hover:bg-gray-50 p-1 -m-1 rounded transition-colors cursor-pointer">
              <MoreVertical className="w-4 h-4 text-gray-600 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-gray-900 whitespace-nowrap truncate">More Actions</div>
                <div className="text-[10px] text-gray-500 mt-0.5 whitespace-nowrap truncate">View all actions</div>
              </div>
            </button>
            {moreActionsOpen && (
              <div className="absolute top-10 right-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                <button className="w-full text-left px-4 py-2 text-[12px] text-gray-700 hover:bg-gray-50 hover:text-blue-600 flex items-center gap-2"><TruckIcon className="w-3.5 h-3.5" /> Add New Truck</button>
                <button className="w-full text-left px-4 py-2 text-[12px] text-gray-700 hover:bg-gray-50 hover:text-blue-600 flex items-center gap-2"><Download className="w-3.5 h-3.5" /> Export Report</button>
                <button className="w-full text-left px-4 py-2 text-[12px] text-gray-700 hover:bg-gray-50 hover:text-blue-600 flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Send Broadcast</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Column 1 */}
        <div className="space-y-5 min-w-0">
          {/* Load Status (MTD) */}
          <div className="bg-white rounded-xl border border-blue-400 p-4">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Load Status (MTD)</h3>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-28 h-28 shrink-0 cursor-pointer" onClick={() => setActiveTab && setActiveTab('loads')} title="View Loads Dashboard">
                <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90 transition-transform hover:scale-105">
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#f3f4f6" strokeWidth="3"></circle>
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#3B82F6" strokeWidth="4" strokeDasharray="10 90" strokeDashoffset="25" className="hover:opacity-80 transition-opacity"></circle>
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#8B5CF6" strokeWidth="4" strokeDasharray="17 83" strokeDashoffset="15" className="hover:opacity-80 transition-opacity"></circle>
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#06B6D4" strokeWidth="4" strokeDasharray="51 49" strokeDashoffset="-2" className="hover:opacity-80 transition-opacity"></circle>
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#10B981" strokeWidth="4" strokeDasharray="21 79" strokeDashoffset="-53" className="hover:opacity-80 transition-opacity"></circle>
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#EF4444" strokeWidth="4" strokeDasharray="1 99" strokeDashoffset="-74" className="hover:opacity-80 transition-opacity"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[17px] font-bold text-gray-900 leading-none">12,482</span>
                  <span className="text-[8px] text-gray-500 font-medium mt-0.5">Total Loads</span>
                </div>
              </div>
              <div className="flex-1 space-y-2.5 min-w-0">
                <div className="grid grid-cols-[14px_60px_1fr] items-center text-[11px] hover:bg-gray-50 p-0.5 -mx-0.5 rounded cursor-pointer transition-colors" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]"></div>
                  <span className="text-gray-700">Draft</span>
                  <div className="text-gray-900 font-medium">1,245 <span className="text-gray-400 font-normal ml-0.5">(10%)</span></div>
                </div>
                <div className="grid grid-cols-[14px_60px_1fr] items-center text-[11px] hover:bg-gray-50 p-0.5 -mx-0.5 rounded cursor-pointer transition-colors" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"></div>
                  <span className="text-gray-700">Assigned</span>
                  <div className="text-gray-900 font-medium">2,156 <span className="text-gray-400 font-normal ml-0.5">(17%)</span></div>
                </div>
                <div className="grid grid-cols-[14px_60px_1fr] items-center text-[11px] hover:bg-gray-50 p-0.5 -mx-0.5 rounded cursor-pointer transition-colors" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]"></div>
                  <span className="text-gray-700">In Transit</span>
                  <div className="text-gray-900 font-medium">6,342 <span className="text-gray-400 font-normal ml-0.5">(51%)</span></div>
                </div>
                <div className="grid grid-cols-[14px_60px_1fr] items-center text-[11px] hover:bg-gray-50 p-0.5 -mx-0.5 rounded cursor-pointer transition-colors" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></div>
                  <span className="text-gray-700">Delivered</span>
                  <div className="text-gray-900 font-medium">2,739 <span className="text-gray-400 font-normal ml-0.5">(22%)</span></div>
                </div>
                <div className="grid grid-cols-[14px_60px_1fr] items-center text-[11px] hover:bg-gray-50 p-0.5 -mx-0.5 rounded cursor-pointer transition-colors" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#EF4444]"></div>
                  <span className="text-gray-700">Cancelled</span>
                  <div className="text-gray-900 font-medium">120 <span className="text-gray-400 font-normal ml-0.5">(1%)</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* Unread Messages */}
          <div className="bg-white rounded-xl border border-purple-400 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Unread Messages</h3>
              <button onClick={() => setActiveTab && setActiveTab('messages')} className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">View all</button>
            </div>
            <div className="space-y-3.5">
              <div className="flex items-start gap-2.5 cursor-pointer group" onClick={() => setActiveTab && setActiveTab('messages')}>
                <img src="https://i.pravatar.cc/150?img=11" alt="John D." className="w-7 h-7 rounded-full object-cover shrink-0 group-hover:ring-2 ring-blue-100 transition-all" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">John D.</h4>
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      <span className="text-[9px] text-gray-500">10:24 AM</span>
                      <div className="w-3.5 h-3.5 rounded-full bg-red-500 text-white flex items-center justify-center text-[8px] font-bold">2</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 truncate">At delivery location, waiting for gate access.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 cursor-pointer group" onClick={() => setActiveTab && setActiveTab('messages')}>
                <div className="w-7 h-7 rounded-full bg-[#4F46E5] flex items-center justify-center text-white shrink-0 group-hover:ring-2 ring-blue-100 transition-all"><Headphones className="w-3.5 h-3.5" /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">Dispatch Team</h4>
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      <span className="text-[9px] text-gray-500">09:15 AM</span>
                      <div className="w-3.5 h-3.5 rounded-full bg-red-500 text-white flex items-center justify-center text-[8px] font-bold">1</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 truncate">New load L-12548 assigned to you.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 cursor-pointer group" onClick={() => setActiveTab && setActiveTab('messages')}>
                <img src="https://i.pravatar.cc/150?img=12" alt="Mike T." className="w-7 h-7 rounded-full object-cover shrink-0 group-hover:ring-2 ring-blue-100 transition-all" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">Mike T.</h4>
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      <span className="text-[9px] text-gray-500">08:47 AM</span>
                      <div className="w-3.5 h-3.5 rounded-full bg-red-500 text-white flex items-center justify-center text-[8px] font-bold">3</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 truncate">Can you confirm pickup time window?</p>
                </div>
              </div>
            </div>
          </div>

          {/* Support Tickets Overview */}
          <div className="bg-white rounded-xl border border-yellow-400 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Support Tickets Overview</h3>
              <button className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">View all</button>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="py-2.5 px-1 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/50 transition-colors">
                <div className="text-[18px] font-bold text-blue-600 leading-none mb-1.5">5</div>
                <div className="text-[9px] font-medium text-gray-700">Open</div>
              </div>
              <div className="py-2.5 px-1 border border-gray-200 rounded-lg hover:border-yellow-300 hover:bg-yellow-50/50 transition-colors">
                <div className="text-[18px] font-bold text-yellow-500 leading-none mb-1.5">3</div>
                <div className="text-[9px] font-medium text-gray-700">In Progress</div>
              </div>
              <div className="py-2.5 px-1 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50/50 transition-colors">
                <div className="text-[18px] font-bold text-purple-600 leading-none mb-1.5">1</div>
                <div className="text-[9px] font-medium text-gray-700">Waiting</div>
              </div>
              <div className="py-2.5 px-1 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50/50 transition-colors">
                <div className="text-[18px] font-bold text-green-500 leading-none mb-1.5">12</div>
                <div className="text-[9px] font-medium text-gray-700">Resolved</div>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-5 min-w-0">
          {/* Recent Loads */}
          <div className="bg-white rounded-xl border border-blue-400 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Recent Loads</h3>
              <button onClick={() => setActiveTab && setActiveTab('loads')} className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">View all</button>
            </div>
            <div className="overflow-x-auto min-w-0">
            <table className="w-full text-left table-fixed">
              <thead>
                <tr>
                  <th className="pb-2 text-[9px] font-semibold text-gray-500 uppercase tracking-wider w-[18%]">Load ID</th>
                  <th className="pb-2 text-[9px] font-semibold text-gray-500 uppercase tracking-wider w-[42%]">Route</th>
                  <th className="pb-2 text-[9px] font-semibold text-gray-500 uppercase tracking-wider w-[22%]">Status</th>
                  <th className="pb-2 text-[9px] font-semibold text-gray-500 uppercase tracking-wider w-[18%] text-right">Driver</th>
                </tr>
              </thead>
              <tbody className="text-[11px]">
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">L-12548</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Sydney &rarr; Melbourne</td>
                  <td className="py-2.5 pr-1 whitespace-nowrap"><span className="text-[9px] font-medium text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">In Transit</span></td>
                  <td className="py-2.5 text-gray-900 truncate text-right">John D.</td>
                </tr>
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">L-12547</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Brisbane &rarr; Adelaide</td>
                  <td className="py-2.5 pr-1 whitespace-nowrap"><span className="text-[9px] font-medium text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">Assigned</span></td>
                  <td className="py-2.5 text-gray-900 truncate text-right">Mike T.</td>
                </tr>
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">L-12546</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Perth &rarr; Fremantle</td>
                  <td className="py-2.5 pr-1 whitespace-nowrap"><span className="text-[9px] font-medium text-green-700 bg-green-50 px-1.5 py-0.5 rounded">Picked Up</span></td>
                  <td className="py-2.5 text-gray-900 truncate text-right">Sarah K.</td>
                </tr>
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">L-12545</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Melbourne &rarr; Sydney</td>
                  <td className="py-2.5 pr-1 whitespace-nowrap"><span className="text-[9px] font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">Delivered</span></td>
                  <td className="py-2.5 text-gray-900 truncate text-right">John D.</td>
                </tr>
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('loads')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">L-12544</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Auckland &rarr; Hamilton</td>
                  <td className="py-2.5 pr-1 whitespace-nowrap"><span className="text-[9px] font-medium text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded">Draft</span></td>
                  <td className="py-2.5 text-gray-900 truncate text-right">-</td>
                </tr>
              </tbody>
            </table>
            </div>
          </div>

          {/* Pending Invoices */}
          <div className="bg-white rounded-xl border border-teal-400 p-4">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Pending Invoices</h3>
              <button onClick={() => setActiveTab && setActiveTab('finance')} className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">View all</button>
            </div>
            <div className="text-2xl font-bold text-gray-900 leading-none mb-1">$287,650.00</div>
            <div className="text-[10px] text-gray-500 mb-4">Total Pending</div>

            <div className="overflow-x-auto min-w-0">
            <table className="w-full text-left table-fixed">
              <thead>
                <tr>
                  <th className="pb-2 w-[22%]"></th>
                  <th className="pb-2 w-[35%]"></th>
                  <th className="pb-2 w-[23%] text-right"></th>
                  <th className="pb-2 w-[20%] text-right"></th>
                </tr>
              </thead>
              <tbody className="text-[11px]">
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('finance')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">INV-3021</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">ABC Motors</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium text-right truncate">$78,450.00</td>
                  <td className="py-2.5 text-right whitespace-nowrap"><span className="text-[9px] text-red-500">Due in 5 days</span></td>
                </tr>
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('finance')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">INV-3020</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Fast Logistics</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium text-right truncate">$61,230.00</td>
                  <td className="py-2.5 text-right whitespace-nowrap"><span className="text-[9px] text-gray-500">Due in 7 days</span></td>
                </tr>
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('finance')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">INV-3019</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Prime Carriers</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium text-right truncate">$48,920.00</td>
                  <td className="py-2.5 text-right whitespace-nowrap"><span className="text-[9px] text-gray-500">Due in 10 days</span></td>
                </tr>
                <tr className="border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={() => setActiveTab && setActiveTab('finance')}>
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">INV-3018</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Northline Transport</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium text-right truncate">$42,050.00</td>
                  <td className="py-2.5 text-right whitespace-nowrap"><span className="text-[9px] text-gray-500">Due in 12 days</span></td>
                </tr>
              </tbody>
            </table>
            </div>
          </div>

          {/* Recent Tickets */}
          <div className="bg-white rounded-xl border border-blue-400 p-4">
            <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider mb-4">Recent Tickets</h3>
            <div className="overflow-x-auto min-w-0">
            <table className="w-full text-left table-fixed">
              <thead>
                <tr>
                  <th className="pb-2 w-[18%]"></th>
                  <th className="pb-2 w-[40%]"></th>
                  <th className="pb-2 w-[24%]"></th>
                  <th className="pb-2 w-[18%] text-right"></th>
                </tr>
              </thead>
              <tbody className="text-[11px]">
                <tr className="border-t border-gray-100 hover:bg-gray-50 transition-colors group">
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">#4587</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Login issue</td>
                  <td className="py-2.5 pr-1 whitespace-nowrap"><span className="text-[9px] font-medium text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">Open</span></td>
                  <td className="py-2.5 text-right text-gray-400 whitespace-nowrap">20 May</td>
                </tr>
                <tr className="border-t border-gray-100 hover:bg-gray-50 transition-colors group">
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">#4586</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Error on invoice</td>
                  <td className="py-2.5 pr-1 whitespace-nowrap"><span className="text-[9px] font-medium text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded">In Progress</span></td>
                  <td className="py-2.5 text-right text-gray-400 whitespace-nowrap">20 May</td>
                </tr>
                <tr className="border-t border-gray-100 hover:bg-gray-50 transition-colors group">
                  <td className="py-2.5 pr-1 text-gray-500 truncate group-hover:text-blue-600">#4585</td>
                  <td className="py-2.5 pr-1 text-gray-900 font-medium truncate">Feature request</td>
                  <td className="py-2.5 pr-1 whitespace-nowrap"><span className="text-[9px] font-medium text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">Waiting</span></td>
                  <td className="py-2.5 text-right text-gray-400 whitespace-nowrap">19 May</td>
                </tr>
              </tbody>
            </table>
            </div>
          </div>
        </div>

        {/* Column 3 */}
        <div className="space-y-5 min-w-0">
          {/* Driver Alerts */}
          <div className="bg-white rounded-xl border border-orange-400 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Driver Alerts</h3>
              <button onClick={() => setActiveTab && setActiveTab('drivers')} className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">View all</button>
            </div>
            <div className="space-y-3.5">
              <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 -m-1 rounded transition-colors group" onClick={() => setActiveTab && setActiveTab('drivers')}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src="https://i.pravatar.cc/150?img=11" alt="John D." className="w-7 h-7 rounded-full object-cover shrink-0" />
                  <div className="truncate">
                    <div className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">John D.</div>
                    <div className="text-[10px] text-gray-500 truncate">License expires in 5 days</div>
                  </div>
                </div>
                <span className="text-[9px] text-gray-400 shrink-0 ml-2">20 May</span>
              </div>
              <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 -m-1 rounded transition-colors group" onClick={() => setActiveTab && setActiveTab('drivers')}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src="https://i.pravatar.cc/150?img=12" alt="Mike T." className="w-7 h-7 rounded-full object-cover shrink-0" />
                  <div className="truncate">
                    <div className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">Mike T.</div>
                    <div className="text-[10px] text-gray-500 truncate">Fatigue breach - Yesterday</div>
                  </div>
                </div>
                <span className="text-[9px] text-gray-400 shrink-0 ml-2">19 May</span>
              </div>
              <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 -m-1 rounded transition-colors group" onClick={() => setActiveTab && setActiveTab('drivers')}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src="https://i.pravatar.cc/150?img=5" alt="Sarah K." className="w-7 h-7 rounded-full object-cover shrink-0" />
                  <div className="truncate">
                    <div className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">Sarah K.</div>
                    <div className="text-[10px] text-gray-500 truncate">Pre-start not completed</div>
                  </div>
                </div>
                <span className="text-[9px] text-gray-400 shrink-0 ml-2">19 May</span>
              </div>
              <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 -m-1 rounded transition-colors group" onClick={() => setActiveTab && setActiveTab('drivers')}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src="https://i.pravatar.cc/150?img=14" alt="David L." className="w-7 h-7 rounded-full object-cover shrink-0" />
                  <div className="truncate">
                    <div className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">David L.</div>
                    <div className="text-[10px] text-gray-500 truncate">Maintenance overdue</div>
                  </div>
                </div>
                <span className="text-[9px] text-gray-400 shrink-0 ml-2">18 May</span>
              </div>
            </div>
          </div>

          {/* Truck Maintenance Due */}
          <div className="bg-white rounded-xl border border-red-400 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Truck Maintenance Due</h3>
              <button onClick={() => setActiveTab && setActiveTab('assets')} className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">View all</button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 -m-1 rounded transition-colors group" onClick={() => setActiveTab && setActiveTab('assets')}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center shrink-0"><TruckIcon className="w-3.5 h-3.5 text-gray-500" /></div>
                  <div className="truncate">
                    <div className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">Truck 101 (Volvo)</div>
                    <div className="text-[10px] text-gray-500 truncate">Reg: ABC123</div>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <div className="text-[10px] font-medium text-gray-500 whitespace-nowrap">10,000 km</div>
                  <div className="text-[9px] text-red-500 whitespace-nowrap">Due in 4 days</div>
                </div>
              </div>
              <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 -m-1 rounded transition-colors group" onClick={() => setActiveTab && setActiveTab('assets')}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center shrink-0"><TruckIcon className="w-3.5 h-3.5 text-gray-500" /></div>
                  <div className="truncate">
                    <div className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">Truck 117 (Scania)</div>
                    <div className="text-[10px] text-gray-500 truncate">Reg: XYZ987</div>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <div className="text-[10px] font-medium text-gray-500 whitespace-nowrap">5,500 km</div>
                  <div className="text-[9px] text-red-600 font-medium whitespace-nowrap">Overdue</div>
                </div>
              </div>
              <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 -m-1 rounded transition-colors group" onClick={() => setActiveTab && setActiveTab('assets')}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center shrink-0"><TruckIcon className="w-3.5 h-3.5 text-gray-500" /></div>
                  <div className="truncate">
                    <div className="text-[12px] font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">Truck 104 (Kenworth)</div>
                    <div className="text-[10px] text-gray-500 truncate">Reg: KEN104</div>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <div className="text-[10px] font-medium text-gray-500 whitespace-nowrap">8,000 km</div>
                  <div className="text-[9px] text-gray-500 whitespace-nowrap">Due in 6 days</div>
                </div>
              </div>
            </div>
          </div>

          {/* Get Help */}
          <div className="bg-white rounded-xl border border-green-400 p-4">
            <h3 className="text-[12px] font-bold text-blue-600 mb-1">NEED HELP?</h3>
            <p className="text-[11px] text-gray-600 mb-4">Search our knowledge base or raise a new ticket.</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <button onClick={() => setActiveTab && setActiveTab('knowledge-base')} className="flex-1 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-[10px] font-semibold py-1.5 px-2 rounded-lg transition-colors cursor-pointer text-center whitespace-nowrap">
                Knowledge Base
              </button>
              <button onClick={() => setSupportTicketOpen(true)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-semibold py-1.5 px-2 rounded-lg transition-colors cursor-pointer text-center whitespace-nowrap">
                New Support Ticket
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- MODALS --- */}
      <SimpleModal isOpen={createLoadOpen} onClose={() => setCreateLoadOpen(false)} title="Create New Load">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Customer</label>
            <select className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500"><option>Select Customer</option><option>ABC Motors</option><option>Fast Logistics</option></select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Pickup Location</label>
              <input type="text" placeholder="Enter City or Postcode" className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Delivery Location</label>
              <input type="text" placeholder="Enter City or Postcode" className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Freight Type</label>
            <input type="text" placeholder="e.g. Pallets, Machinery" className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button onClick={() => setCreateLoadOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={() => setCreateLoadOpen(false)} className="px-4 py-2 text-sm font-medium text-black bg-[#FFD400] hover:bg-yellow-400 rounded-lg">Create Load</button>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={assignDriverOpen} onClose={() => setAssignDriverOpen(false)} title="Assign Driver">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Select Load</label>
            <select className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500">
              <option>L-12544 (Auckland &rarr; Hamilton)</option>
              <option>L-12550 (Wellington &rarr; Napier)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Available Drivers</label>
            <div className="space-y-2 max-h-40 overflow-y-auto border border-gray-200 rounded-md p-2">
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer border border-transparent hover:border-gray-200">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold">SM</div>
                <div><div className="text-sm font-semibold">Sam Mitchell</div><div className="text-xs text-green-600">Available - 8 hours remaining</div></div>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer border border-transparent hover:border-gray-200">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold">JD</div>
                <div><div className="text-sm font-semibold">John Doe</div><div className="text-xs text-green-600">Available - 10 hours remaining</div></div>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button onClick={() => setAssignDriverOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={() => setAssignDriverOpen(false)} className="px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg">Assign to Load</button>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={trackLoadOpen} onClose={() => setTrackLoadOpen(false)} title="Track Load">
        <div className="space-y-4 text-center py-4">
          <MapPin className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <p className="text-sm text-gray-600 mb-4">Enter a Load ID or VIN to view its current location on the live map.</p>
          <input type="text" placeholder="e.g. L-12345" className="w-full border border-gray-300 rounded-md py-3 px-4 text-center font-mono text-lg focus:outline-none focus:border-green-500" />
          <button onClick={() => { setTrackLoadOpen(false); if (setActiveTab) setActiveTab('live-tracking'); }} className="w-full mt-4 px-4 py-3 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg shadow">Find on Map</button>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={createCustomerOpen} onClose={() => setCreateCustomerOpen(false)} title="Add New Customer">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Company Name</label>
            <input type="text" className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Contact Name</label>
              <input type="text" className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500" />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button onClick={() => setCreateCustomerOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={() => setCreateCustomerOpen(false)} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg">Save Customer</button>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={createInvoiceOpen} onClose={() => setCreateInvoiceOpen(false)} title="Generate Invoice">
        <div className="space-y-4">
          <p className="text-sm text-gray-500">Select completed loads to generate a combined invoice.</p>
          <div className="border border-gray-200 rounded-md p-3 max-h-40 overflow-y-auto space-y-2">
            <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded">
              <input type="checkbox" className="w-4 h-4 text-blue-600" />
              <div className="flex-1"><div className="text-sm font-medium">L-12545 (Melbourne &rarr; Sydney)</div><div className="text-xs text-gray-500">Delivered - $1,450.00</div></div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded">
              <input type="checkbox" className="w-4 h-4 text-blue-600" />
              <div className="flex-1"><div className="text-sm font-medium">L-12501 (Sydney &rarr; Brisbane)</div><div className="text-xs text-gray-500">Delivered - $2,100.00</div></div>
            </label>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button onClick={() => setCreateInvoiceOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={() => setCreateInvoiceOpen(false)} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg flex items-center gap-2"><FileText className="w-4 h-4" /> Generate Invoice</button>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={supportTicketOpen} onClose={() => setSupportTicketOpen(false)} title="New Support Ticket">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Issue Type</label>
            <select className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500"><option>Software Bug / Error</option><option>Feature Request</option><option>Billing Question</option></select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
            <textarea rows="4" placeholder="Please describe the issue in detail..." className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500"></textarea>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button onClick={() => setSupportTicketOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={() => setSupportTicketOpen(false)} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg">Submit Ticket</button>
          </div>
        </div>
      </SimpleModal>

    </div>
  );
};



// ============================================================
// LOAD DETAILS CONSOLE VIEW
// ============================================================
const LoadDetailsConsole = ({ load, onBack, onEdit, triggerToast }) => {
  const [activeTab, setActiveTab] = React.useState('Overview');
  const [selectedStop, setSelectedStop] = React.useState(null);
  const [isStopModalOpen, setIsStopModalOpen] = React.useState(false);

  const defaultStops = [
    { id: 1, type: 'Pickup', address: '123 Smith St, Melbourne VIC 3000', contact: 'John Smith', phone: '+61 412 345 678', date: '15/07/2025', time: '08:00 AM', status: 'Completed', siteName: 'Melbourne Yard', instructions: 'Customer prefers delivery between 8am - 12pm. Please call customer 30 mins before arrival.', cargo: 'Toyota Hilux (VIN: JHMZE2H77AS000123)' },
    { id: 2, type: 'Pickup', address: '45 Industrial Rd, Geelong VIC 3220', contact: 'Mark Davis', phone: '+61 400 123 456', date: '15/07/2025', time: '10:30 AM', status: 'Upcoming', siteName: 'Geelong Depot', instructions: 'CoR audit required. Inspect vehicle tie-downs carefully.', cargo: 'Toyota Hilux (VIN: JHMZE2H77AS000123)' },
    { id: 3, type: 'Drop-off', address: '456 Jones Rd, Sydney NSW 2000', contact: 'Jane Doe', phone: '+61 421 987 654', date: '17/07/2025', time: '04:00 PM', status: 'Upcoming', siteName: 'Sydney Depot', instructions: 'Driver must wear high-vis vest and steel-capped boots at all times.', cargo: 'Toyota Hilux (VIN: JHMZE2H77AS000123)' },
    { id: 4, type: 'Drop-off', address: '789 Depot Rd, Brisbane QLD 4000', contact: 'Peter Brown', phone: '+61 433 221 122', date: '18/07/2025', time: '09:00 AM', status: 'Upcoming', siteName: 'Brisbane Yard', instructions: 'Unloading assistance available on-site. Present delivery receipt at gate 2.', cargo: 'Toyota Hilux (VIN: JHMZE2H77AS000123)' },
  ];

  const stops = React.useMemo(() => {
    if (load && load.stops && load.stops.length > 0) {
      return load.stops.map((s, idx) => ({
        id: s.id || idx + 1,
        type: s.type || (idx < load.stops.length / 2 ? 'Pickup' : 'Drop-off'),
        address: s.address || 'Pending Address',
        contact: s.contact || 'No Contact Assigned',
        phone: s.phone || '',
        date: s.date || 'Pending Date',
        time: s.time || 'Pending Time',
        status: idx === 0 ? 'Completed' : 'Upcoming',
        siteName: s.address ? s.address.split(',')[0] : `Stop ${idx + 1}`,
        instructions: idx === 0 ? 'Customer prefers delivery between 8am - 12pm.' : 'Follow default site instructions.',
        cargo: 'Toyota Hilux (VIN: JHMZE2H77AS000123)'
      }));
    }
    return defaultStops;
  }, [load]);

  const tabs = [
    'Overview', 'Stops (4)', 'Items (1)', 'Driver & Vehicle', 'Expenses',
    'Documents', 'Proof Photos', 'POD', 'Invoices', 'Activity'
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl flex items-center justify-center text-slate-705 transition-colors cursor-pointer shadow-2xs"
          >
            <ChevronLeft size={18} strokeWidth={3} />
          </button>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">Load {load.id}</h2>
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[9px] font-black border border-emerald-150 rounded uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                In Progress
              </span>
            </div>
            <p className="text-[11px] text-gray-400 font-semibold flex items-center gap-2 mt-1">
              <Truck size={12} className="text-gray-400" />
              <span>{load.loadType || 'Car Carrying'}</span>
              <span>•</span>
              <span>Created by Sarah Mitchell</span>
              <span>•</span>
              <span>{load.pickupDate || '08/07/2025-09:15 AM'}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={onEdit}
            className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-750 transition-colors shadow-2xs cursor-pointer"
          >
            <Edit size={13} /> Edit Load
          </button>
          <button
            onClick={() => triggerToast('Reassign screen loaded...')}
            className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-750 transition-colors shadow-2xs cursor-pointer"
          >
            <Users size={13} /> Reassign
          </button>
          <button
            onClick={() => triggerToast('More Actions toggled...')}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-xl text-xs font-black transition-colors shadow-2xs cursor-pointer"
          >
            More Actions <ChevronDown size={13} />
          </button>
        </div>
      </div>

      {/* Tabs list bar */}
      <div className="border-b border-gray-200 -mx-6 px-6 mb-6 overflow-x-auto scrollbar-none flex gap-6">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 text-xs font-black tracking-wide border-b-2 transition-all cursor-pointer whitespace-nowrap ${isActive
                  ? 'border-[#7C3AED] text-[#7C3AED]'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* 3-Column Content Layout (Active for 'Overview' tab) */}
      {activeTab === 'Overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Column 1 (Left panel, width: lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-6">

            {/* Load Summary */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider pb-2 border-b border-gray-100">Load Summary</h3>
              <div className="space-y-3 text-xs font-semibold text-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Load Reference</span>
                  </div>
                  <span className="font-extrabold text-gray-900">{load.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Car className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Load Type</span>
                  </div>
                  <span className="font-bold text-gray-900">{load.loadType || 'Car Carrying'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flag className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Priority</span>
                  </div>
                  <span className="font-bold text-red-650 flex items-center gap-1">
                    <Flag size={11} className="fill-red-500 text-red-500" />
                    Normal
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Booking Customer</span>
                  </div>
                  <span className="font-bold text-gray-900">{load.customer || 'ABC Motors Pty Ltd'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Total Stops</span>
                  </div>
                  <span className="font-bold text-gray-900">4 (2 Pickup, 2 Drop-off)</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TruckIcon className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Items / Vehicles</span>
                  </div>
                  <span className="font-bold text-gray-900">1 Vehicle</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Navigation className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Total Distance (Est.)</span>
                  </div>
                  <span className="font-bold text-gray-900">1,260 km</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Total Weight (Est.)</span>
                  </div>
                  <span className="font-bold text-gray-900">2,050 kg</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Box className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Total Volume (Est.)</span>
                  </div>
                  <span className="font-bold text-gray-900">10.2 m³</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Created</span>
                  </div>
                  <span className="font-bold text-gray-900">08/07/2025 09:15 AM</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-gray-500" strokeWidth={2.5} />
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Last Updated</span>
                  </div>
                  <span className="font-bold text-gray-900">15/07/2025 07:42 AM</span>
                </div>
              </div>
            </div>

            {/* Stops Timeline */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Stops Timeline</h3>
                <button onClick={() => setActiveTab('Stops (4)')} className="text-[10px] font-black text-[#7C3AED] hover:underline uppercase tracking-wider">View All</button>
              </div>
              <div className="relative pl-6 space-y-4">
                <div className="absolute left-[9px] top-2 bottom-2 w-[1.5px] bg-slate-100"></div>

                {stops.map((stop, idx) => {
                  const isCompleted = stop.status === 'Completed';
                  let badgeBg = "bg-blue-50 text-blue-600 border-blue-150";
                  let typeColor = "text-blue-600";
                  if (stop.type === 'Pickup') {
                    badgeBg = isCompleted ? "bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]" : "bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]";
                    typeColor = "text-[#7C3AED]";
                  } else {
                    badgeBg = "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]";
                    typeColor = "text-[#1D4ED8]";
                  }

                  return (
                    <div
                      key={stop.id}
                      onClick={() => { setSelectedStop(stop); setIsStopModalOpen(true); }}
                      className="relative flex justify-between items-start text-xs cursor-pointer group hover:bg-slate-50/50 p-1.5 rounded-lg -mx-1.5 transition-all"
                    >
                      <div className={`absolute -left-[22px] top-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold z-10 ${isCompleted ? "bg-emerald-500 text-white" : "bg-[#7C3AED] text-white"
                        }`}>
                        {isCompleted ? "✔" : idx + 1}
                      </div>
                      <div className="space-y-1 flex-1 pr-2">
                        <div className="text-[11px] leading-tight text-gray-900 font-extrabold text-left">
                          <span className={`font-black uppercase tracking-wider mr-1 text-[9px] whitespace-nowrap ${typeColor}`}>
                            {stop.type === 'Pickup' ? 'PICKUP' : 'DROP-OFF'}
                          </span>
                          <span className="text-gray-300 mr-1.5 font-normal">•</span>
                          <span className="group-hover:text-[#7C3AED] group-hover:underline transition-colors">
                            {stop.siteName}
                          </span>
                        </div>
                        <div className="text-[10px] text-gray-400 font-semibold">{stop.date} {stop.time}</div>
                      </div>
                      <span className={`px-1.5 py-0.5 text-[8px] font-black border rounded uppercase tracking-wider ${badgeBg}`}>
                        {stop.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Load Notes */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Load Notes</h3>
                <button onClick={() => triggerToast('Edit Notes clicked...')} className="text-[10px] font-black text-[#7C3AED] hover:underline uppercase tracking-wider">Edit</button>
              </div>
              <p className="text-xs font-semibold text-gray-700 leading-relaxed">
                Customer prefers delivery between 9am - 12pm. Please call customer 30 mins before arrival. Vehicle must be kept clean and free of debris.
              </p>
            </div>

          </div>

          {/* Column 2 (Middle panel, width: lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">

            {/* Route Progress */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider pb-2 border-b border-gray-100">Route Progress</h3>
              <div className="flex items-center justify-between text-center relative px-2">
                <div className="absolute top-4 left-6 right-6 h-[2px] bg-gray-100 z-0"></div>
                <div className="absolute top-4 left-6 w-[25%] h-[2px] bg-emerald-500 z-0"></div>

                <div className="flex flex-col items-center gap-1.5 z-10 relative">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                    ✔
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-gray-800 block">Dispatched</span>
                    <span className="text-[9px] text-gray-400 font-semibold block">15/07 07:30 AM</span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1.5 z-10 relative">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                    <Truck size={14} />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-emerald-650 block">En Route</span>
                    <span className="text-[9px] text-emerald-600 font-bold block bg-emerald-50 px-1 py-0.2 rounded border border-emerald-100">In Progress</span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1.5 z-10 relative">
                  <div className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center font-bold text-xs shadow-3xs">
                    3
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-gray-400 block">At Stop 2</span>
                    <span className="text-[9px] text-gray-405 font-semibold block">15/07 10:30 AM</span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1.5 z-10 relative">
                  <div className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center font-bold text-xs shadow-3xs">
                    4
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-gray-400 block">At Stop 3</span>
                    <span className="text-[9px] text-gray-450 font-semibold block">17/07 04:30 PM</span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1.5 z-10 relative">
                  <div className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center font-bold text-xs shadow-3xs">
                    5
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-gray-400 block">Delivered</span>
                    <span className="text-[9px] text-gray-450 font-semibold block">18/07 09:00 AM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Mockup Preview */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs text-left relative h-64 border-b border-gray-200 z-10">
              <MapContainer 
                center={[-33.8688, 148.2093]} 
                zoom={5} 
                scrollWheelZoom={false} 
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {/* Route Line */}
                <Polyline 
                  pathOptions={{ color: '#4F46E5', weight: 4, dashArray: '5, 10' }} 
                  positions={[
                    [-38.1499, 144.3617], // Geelong
                    [-37.8136, 144.9631], // Melbourne
                    [-33.8688, 151.2093], // Sydney
                    [-27.4698, 153.0251]  // Brisbane
                  ]} 
                />

                <Marker position={[-38.1499, 144.3617]}>
                  <Popup className="text-xs font-bold">1. Geelong (Pickup)</Popup>
                </Marker>
                <Marker position={[-37.8136, 144.9631]}>
                  <Popup className="text-xs font-bold">2. Melbourne (Pickup)</Popup>
                </Marker>
                <Marker position={[-33.8688, 151.2093]}>
                  <Popup className="text-xs font-bold">3. Sydney (Drop-off)</Popup>
                </Marker>
                <Marker position={[-27.4698, 153.0251]}>
                  <Popup className="text-xs font-bold">4. Brisbane (Drop-off)</Popup>
                </Marker>
              </MapContainer>
            </div>

            {/* Items / Vehicles (1) */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Items / Vehicles (1)</h3>
                <button onClick={() => setActiveTab('Items (1)')} className="text-[10px] font-black text-[#7C3AED] hover:underline uppercase tracking-wider">View All</button>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&auto=format&fit=crop&q=60"
                  alt="Toyota Hilux"
                  className="w-full sm:w-32 h-24 object-cover rounded-xl border border-gray-150"
                />
                <div className="flex-grow space-y-2 text-xs font-semibold text-gray-700">
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-gray-900 text-sm">1ABC234 - Toyota Hilux (2024)</h4>
                    <span className="px-1.5 py-0.5 bg-blue-50 text-blue-705 text-[8px] font-black border border-blue-150 rounded uppercase tracking-wider">Pte Car</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-[9px] uppercase tracking-wider">Customer</span>
                      <span className="text-gray-900 font-bold">{load.customer || 'ABC Motors Pty Ltd'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-[9px] uppercase tracking-wider">Pickup</span>
                      <span className="text-gray-900 font-bold">Step 1 - Melbourne</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-[9px] uppercase tracking-wider">Drop-off</span>
                      <span className="text-gray-900 font-bold">Step 2 - Sydney</span>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-650 text-[9px] font-black border border-emerald-150 rounded uppercase tracking-wider">Drivable</span>
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-750 text-[9px] font-black border border-blue-150 rounded uppercase tracking-wider">In Transit</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Messages</h3>
                <button onClick={() => triggerToast('Loading Messages screen...')} className="text-[10px] font-black text-[#7C3AED] hover:underline uppercase tracking-wider">View All</button>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-[#7C3AED] border border-purple-200 flex items-center justify-center font-bold text-[10px] shrink-0">
                    MT
                  </div>
                  <div className="flex-grow space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-gray-900">Mike Thompson (Driver)</span>
                      <span className="text-gray-405">15/07/2025 08:12 AM</span>
                    </div>
                    <p className="text-xs font-semibold text-gray-700 bg-slate-50 border border-slate-100 rounded-xl p-3 rounded-tl-none">
                      En route to Step 2. Traffic is light, ETA on time.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 shrink-0">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60" alt="Sarah Mitchell" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-gray-900">Sarah Mitchell (Dispatch)</span>
                      <span className="text-gray-405">15/07/2025 08:15 AM</span>
                    </div>
                    <p className="text-xs font-semibold text-gray-750 bg-[#7C3AED]/5 border border-[#7C3AED]/10 rounded-xl p-3 rounded-tl-none">
                      Thanks Mike. Please send photos after loading.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Column 3 (Right panel, width: lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">

            {/* Load Status */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Load Status</h3>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[8px] font-black border border-emerald-150 rounded uppercase tracking-wider">In Progress</span>
              </div>
              <div className="space-y-3 text-xs font-semibold text-gray-705 mt-2">
                <div className="flex gap-2.5">
                  <Shield className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9px] text-gray-450 uppercase font-black tracking-wider block">Current Status</span>
                    <span className="text-sm font-black text-emerald-650 block mt-0.5">En Route to Stop 2</span>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <MapPin className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9px] text-gray-450 uppercase font-black tracking-wider block">Current Location</span>
                    <span className="font-extrabold text-gray-900 block mt-0.5">Hume Hwy, Seymour VIC 3660</span>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <Clock className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9px] text-gray-450 uppercase font-black tracking-wider block">Last Update</span>
                    <span className="font-bold text-gray-900 block mt-0.5">15/07/2025 08:12 AM</span>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <User className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9px] text-gray-450 uppercase font-black tracking-wider block">Updated By</span>
                    <span className="font-bold text-gray-900 block mt-0.5">Mike Thompson (Driver)</span>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <Target className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9px] text-gray-450 uppercase font-black tracking-wider block">Next Stop</span>
                    <span className="font-bold text-gray-900 block mt-0.5">Stop 2 - Geelong</span>
                    <span className="text-[10px] text-gray-500 font-bold block mt-0.2">ETA: 10:30 AM (15/07/2025)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Driver & Vehicle (Live) */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Driver & Vehicle (Live)</h3>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[8px] font-black border border-emerald-150 rounded uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></span>
                  Live
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60"
                  alt="Mike Thompson"
                  className="w-10 h-10 rounded-full object-cover border border-gray-150"
                />
                <div className="flex-grow text-xs font-semibold text-gray-700">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-gray-900">Mike Thompson (DRV001)</h4>
                    <button onClick={() => triggerToast('Calling Driver...')} className="p-1 border border-gray-200 hover:bg-gray-50 rounded-lg text-[#7C3AED] cursor-pointer">
                      <Phone size={12} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 mt-1 text-[10px] text-gray-500 font-bold uppercase">
                    <span>Phone: <span className="text-gray-950 font-black">+61 412 345 678</span></span>
                    <span>License: <span className="text-gray-950 font-black">MC (VIC)</span></span>
                    <span className="col-span-2">Work Diary: <span className="text-gray-950 font-black">07:15 / 14:00</span></span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-gray-100 pt-3">
                <img
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=100&auto=format&fit=crop&q=60"
                  alt="Truck"
                  className="w-10 h-10 rounded-lg object-cover border border-gray-150 shrink-0"
                />
                <div className="flex-grow text-xs font-semibold text-gray-750">
                  <h4 className="font-extrabold text-gray-950">Truck: TRK-101 | Volvo FH 540</h4>
                  <div className="flex justify-between items-center text-[10px] text-gray-500 font-bold uppercase mt-0.5">
                    <span>Odometer: <span className="text-gray-950 font-black">523,410 km</span></span>
                    <span>Status: <span className="text-emerald-650 font-black">On The Road</span></span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-gray-100 pt-3">
                <div className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-150 flex items-center justify-center text-gray-400 shrink-0">
                  <Truck size={18} />
                </div>
                <div className="flex-grow text-xs font-semibold text-gray-750">
                  <h4 className="font-extrabold text-gray-950">Trailer: TRL-201 | 8 Car Carrier</h4>
                  <div className="flex justify-between items-center text-[10px] text-gray-500 font-bold uppercase mt-0.5">
                    <span>Reg No.: <span className="text-gray-950 font-black">YQ-12-AB</span></span>
                    <span>Status: <span className="text-emerald-650 font-black">Attached</span></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Proof Photos */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Recent Proof Photos</h3>
                <button onClick={() => setActiveTab('Proof Photos')} className="text-[10px] font-black text-[#7C3AED] hover:underline uppercase tracking-wider">View All</button>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] font-black text-[#7C3AED] uppercase tracking-wider">
                    <span>Pickup (Before Loading)</span>
                    <span className="text-[9px] text-gray-400 font-bold">4 files</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {['1', '2', '3', '4'].map((i) => (
                      <img
                        key={i}
                        src={`https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=100&auto=format&fit=crop&q=60&sig=${i}`}
                        alt="thumbnail"
                        className="w-full aspect-square object-cover rounded-lg border border-gray-100"
                      />
                    ))}
                    <div className="w-full aspect-square bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-gray-500 select-none shadow-3xs">+1</div>
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-gray-100 pt-3">
                  <div className="flex justify-between items-center text-[10px] font-black text-blue-600 uppercase tracking-wider">
                    <span>Loading (CoR)</span>
                    <span className="text-[9px] text-gray-400 font-bold">5 files</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {['1', '2', '3'].map((i) => (
                      <img
                        key={i}
                        src={`https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=100&auto=format&fit=crop&q=60&sig=${i}`}
                        alt="thumbnail"
                        className="w-full aspect-square object-cover rounded-lg border border-gray-100"
                      />
                    ))}
                    <div className="w-full aspect-square bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-gray-500 select-none shadow-3xs">+2</div>
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-gray-100 pt-3">
                  <div className="flex justify-between items-center text-[10px] font-black text-emerald-600 uppercase tracking-wider">
                    <span>Delivery (After Delivery)</span>
                    <span className="text-[9px] text-gray-400 font-bold">6 files</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {['1', '2', '3', '4'].map((i) => (
                      <img
                        key={i}
                        src={`https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=100&auto=format&fit=crop&q=60&sig=${parseInt(i) + 10}`}
                        alt="thumbnail"
                        className="w-full aspect-square object-cover rounded-lg border border-gray-100"
                      />
                    ))}
                    <div className="w-full aspect-square bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-gray-500 select-none shadow-3xs">+2</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Overview */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs text-left space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Financial Overview</h3>
              </div>
              <div className="space-y-2.5 text-xs font-semibold text-gray-700">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-[9px] uppercase tracking-wider font-black">Invoices</span>
                  <span className="px-2 py-0.5 bg-orange-50 text-orange-700 text-[9px] font-black border border-orange-150 rounded uppercase tracking-wider">See Generated</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-[9px] uppercase tracking-wider font-black">Driver Pay</span>
                  <span className="px-2 py-0.5 bg-[#FEF3C7] text-[#D97706] text-[9px] font-black border border-[#FDE68A] rounded uppercase tracking-wider">Pending</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-[9px] uppercase tracking-wider font-black">Expenses</span>
                  <span className="font-extrabold text-gray-900">$150.00</span>
                </div>
                <button
                  onClick={() => triggerToast('Loading financials detail view...')}
                  className="w-full py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 transition-colors cursor-pointer text-center"
                >
                  View Financials
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-black text-gray-600 bg-white border border-gray-200 rounded-2xl p-4 shadow-xs uppercase tracking-wide">
                <button onClick={() => triggerToast('Sending message...')} className="flex flex-col items-center gap-1.5 hover:text-[#7C3AED] transition-colors cursor-pointer">
                  <MessageSquare size={16} />
                  <span>Message</span>
                </button>
                <button onClick={() => triggerToast('Adding expense...')} className="flex flex-col items-center gap-1.5 hover:text-[#7C3AED] transition-colors cursor-pointer">
                  <DollarSign size={16} />
                  <span>Expense</span>
                </button>
                <button onClick={() => triggerToast('Adding document...')} className="flex flex-col items-center gap-1.5 hover:text-[#7C3AED] transition-colors cursor-pointer">
                  <FileText size={16} />
                  <span>Document</span>
                </button>
                <button onClick={() => triggerToast('Reporting issue...')} className="flex flex-col items-center gap-1.5 hover:text-red-500 transition-colors cursor-pointer">
                  <ShieldAlert size={16} />
                  <span>Report</span>
                </button>
              </div>

              <button
                onClick={() => {
                  triggerToast(`Load ${load.id} marked as completed!`);
                  onBack();
                }}
                className="w-full py-3.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-2xl text-xs font-black uppercase tracking-wider transition-colors shadow-2xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 size={15} /> Mark Load as Completed
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Route Stops Tab View (First Image Style) */}
      {activeTab === 'Stops (4)' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden text-left animate-fade-in">
          <div className="bg-white border-b border-gray-150 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#3B82F6] text-white flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900 tracking-wide">Route Stops</h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-0.5">ADD ALL PICKUP AND DROP-OFF LOCATIONS</p>
              </div>
            </div>
            <button
              onClick={() => triggerToast("Add Stop is not available in read-only details view")}
              className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-750 transition-all shadow-2xs cursor-pointer bg-white"
            >
              <Plus size={14} /> ADD STOP
            </button>
          </div>

          <div className="p-6">
            <div className="overflow-x-auto min-w-0">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="border-b border-gray-150 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-slate-50/30">
                    <th className="py-3 px-3.5 w-10">#</th>
                    <th className="py-3 px-2 w-44">Type</th>
                    <th className="py-3 px-2">Address / Suburb</th>
                    <th className="py-3 px-2 w-72">Contact</th>
                    <th className="py-3 px-2 w-44">Date</th>
                    <th className="py-3 px-2 w-36">Time</th>
                    <th className="py-3 px-3 text-center w-16">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-gray-800">
                  {stops.map((stop, idx) => {
                    let badgeBg = "bg-purple-50 text-[#7C3AED] border-purple-200";
                    if (stop.type === 'Pickup') {
                      badgeBg = idx === 0 ? "bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]" : "bg-[#F0FDF4] text-[#16A34A] border-[#BBF7D0]";
                    } else {
                      badgeBg = "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]";
                    }

                    return (
                      <tr
                        key={stop.id}
                        onClick={() => { setSelectedStop(stop); setIsStopModalOpen(true); }}
                        className="hover:bg-slate-50/60 transition-colors cursor-pointer group"
                      >
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-300 font-mono tracking-widest select-none">⋮⋮</span>
                            <span className="font-extrabold text-gray-900">{idx + 1}</span>
                          </div>
                        </td>
                        <td className="py-4 px-2">
                          <div className={`flex items-center rounded-xl border px-3 py-2 text-xs font-black select-none ${badgeBg} shadow-3xs max-w-[130px]`}>
                            <MapPin size={13} className="mr-1.5 flex-shrink-0 text-inherit" />
                            <span className="uppercase text-[10px] font-black text-inherit">{stop.type === 'Pickup' ? 'PICKUP' : 'DROP-OFF'}</span>
                          </div>
                        </td>
                        <td className="py-4 px-2">
                          <div className="font-semibold text-gray-900 group-hover:text-[#7C3AED] group-hover:underline transition-all">
                            {stop.address}
                          </div>
                        </td>
                        <td className="py-4 px-2">
                          <div className="flex flex-col pl-1.5">
                            <span className="font-extrabold text-gray-950">{stop.contact}</span>
                            <span className="text-[10px] font-bold text-gray-400 mt-0.5">{stop.phone}</span>
                          </div>
                        </td>
                        <td className="py-4 px-2 text-slate-800 font-bold" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center border border-gray-200 rounded-xl px-3.5 py-2 bg-white shadow-3xs max-w-[140px]">
                            <span className="text-xs">{stop.date}</span>
                            <Calendar size={13} className="text-gray-400 ml-auto flex-shrink-0" />
                          </div>
                        </td>
                        <td className="py-4 px-2 text-slate-800 font-bold" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center border border-gray-200 rounded-xl px-3.5 py-2 bg-white shadow-3xs max-w-[125px]">
                            <span className="text-xs">{stop.time}</span>
                            <Clock size={13} className="text-gray-400 ml-auto flex-shrink-0" />
                          </div>
                        </td>
                        <td className="py-4 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => { setSelectedStop(stop); setIsStopModalOpen(true); }}
                              className="px-2 py-1 bg-indigo-50 text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white border border-[#DDD6FE] rounded-lg text-[9px] font-black transition-all flex items-center gap-1 shadow-3xs cursor-pointer"
                            >
                              <Eye size={10} />
                              View
                            </button>
                            <button
                              onClick={() => { setSelectedStop(stop); setIsStopModalOpen(true); }}
                              className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-50 border border-gray-200 rounded-xl transition-colors cursor-pointer shadow-3xs"
                            >
                              <MoreVertical size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-[10px] text-gray-405 font-semibold italic text-left">
              Drag to reorder stops. Pickup stops first, then drop-off stops.
            </div>
          </div>
        </div>
      )}

      {/* Items Tab View */}
      {activeTab === 'Items (1)' && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 text-left space-y-6 animate-fade-in">
          <div className="flex items-center justify-between border-b border-gray-150 pb-4">
            <h3 className="text-base font-black text-gray-900 tracking-tight">Manifested Items & Cargo</h3>
            <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-150 rounded text-[9px] font-black uppercase tracking-wider">1 Total Cargo</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-slate-50/50 flex flex-col justify-center items-center p-6">
              <img
                src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&fit=crop&q=80"
                alt="Toyota Hilux"
                className="w-full h-44 object-cover rounded-xl border border-gray-150 mb-4"
              />
              <div className="text-center">
                <h4 className="text-sm font-black text-gray-900">Toyota Hilux (2024)</h4>
                <p className="text-[10px] text-gray-405 font-bold mt-0.5">Ute / Utility • White</p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4.5 text-xs">
              <div className="bg-slate-50/40 border border-slate-100 rounded-2xl p-4 space-y-1">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Customer Booking</span>
                <span className="font-extrabold text-gray-900">ABC Motors Pty Ltd</span>
              </div>
              <div className="bg-slate-50/40 border border-slate-100 rounded-2xl p-4 space-y-1">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Registration (REGO)</span>
                <span className="font-extrabold text-[#7C3AED]">1ABC234</span>
              </div>
              <div className="bg-slate-50/40 border border-slate-100 rounded-2xl p-4 space-y-1">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">VIN / Chassis Number</span>
                <span className="font-extrabold text-gray-800">JHMZE2H77AS000123</span>
              </div>
              <div className="bg-slate-50/40 border border-slate-100 rounded-2xl p-4 space-y-1">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Weight</span>
                <span className="font-extrabold text-gray-800">2,050 kg</span>
              </div>
              <div className="bg-slate-50/40 border border-slate-100 rounded-2xl p-4 space-y-1 col-span-1 sm:col-span-2">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Dimensions (L x W x H)</span>
                <span className="font-extrabold text-gray-800">5,325 mm x 1,855 mm x 1,815 mm (Total Volume: 10.2 m³)</span>
              </div>
              <div className="bg-slate-50/40 border border-slate-100 rounded-2xl p-4 space-y-1">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Pickup Location</span>
                <span className="font-extrabold text-gray-800">Stop 1 - Melbourne Yard</span>
              </div>
              <div className="bg-slate-50/40 border border-slate-100 rounded-2xl p-4 space-y-1">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Delivery Location</span>
                <span className="font-extrabold text-gray-800">Stop 3 - Sydney Depot</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Driver & Vehicle Tab View */}
      {activeTab === 'Driver & Vehicle' && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 text-left space-y-6 animate-fade-in">
          <div className="flex items-center justify-between border-b border-gray-150 pb-4">
            <h3 className="text-base font-black text-gray-900 tracking-tight">Active Driver & Fleet Assignment</h3>
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-150 rounded text-[9px] font-black uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              On The Road
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Driver Profile */}
            <div className="border border-gray-200 rounded-2xl p-5 space-y-4 shadow-3xs">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&fit=crop&q=80"
                  alt="Mike Thompson"
                  className="w-16 h-16 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h4 className="text-sm font-black text-gray-900">Mike Thompson</h4>
                  <p className="text-[10px] text-gray-405 font-bold uppercase tracking-wider">Driver Code: DRV001</p>
                  <p className="text-[9px] text-emerald-600 font-extrabold flex items-center gap-1 mt-1">
                    <span className="w-1.5 h-1.5 rounded bg-emerald-500"></span> Active (MC License Valid)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase block">Phone Number</span>
                  <span className="font-extrabold text-slate-800">+61 412 345 678</span>
                </div>
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase block">Work Diary Duty</span>
                  <span className="font-extrabold text-slate-800">07:15 / 14:00 hrs</span>
                </div>
              </div>
            </div>

            {/* Vehicle Details */}
            <div className="border border-gray-200 rounded-2xl p-5 space-y-4 shadow-3xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Truck size={22} />
                </div>
                <div>
                  <h4 className="text-sm font-black text-gray-900">TRK-101 | Volvo FH 540</h4>
                  <p className="text-[10px] text-gray-450 font-bold uppercase tracking-wider">Engine Odometer: 523,410 km</p>
                  <p className="text-[9px] text-[#7C3AED] font-extrabold mt-1">Trailer Attached: TRL-201 (8 Car Carrier)</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase block">Trailer Rego</span>
                  <span className="font-extrabold text-slate-800">YQ-12AB</span>
                </div>
                <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase block">Telematics Status</span>
                  <span className="font-extrabold text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live Ping OK
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Placeholders for Other Tabs */}
      {activeTab !== 'Overview' && activeTab !== 'Stops (4)' && activeTab !== 'Items (1)' && activeTab !== 'Driver & Vehicle' && (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center mx-auto">
            <Clipboard size={20} />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">{activeTab} Details</h3>
            <p className="text-xs text-gray-500 font-semibold max-w-sm mx-auto">
              This section displays specific records relating to {activeTab.toLowerCase()} under Chain of Responsibility (CoR) auditing.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('Overview')}
            className="px-4 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            Return to Overview
          </button>
        </div>
      )}

      {/* Stop Details Modal */}
      {isStopModalOpen && selectedStop && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col scale-100 animate-slide-up border border-slate-100">
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#7C3AED] text-white flex items-center justify-center text-xs font-black">
                  {selectedStop.id}
                </span>
                <div className="text-left">
                  <h2 className="text-base font-black text-gray-900 tracking-tight">{selectedStop.siteName}</h2>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-wider mt-0.5">Stop Specific Information</p>
                </div>
              </div>
              <button
                onClick={() => { setIsStopModalOpen(false); setSelectedStop(null); }}
                className="text-gray-400 hover:text-gray-655 transition-colors p-1.5 rounded-xl hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 text-left overflow-y-auto max-h-[75vh]">
              {/* Status and Type Badges */}
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-2.5 py-1 rounded-xl text-xs font-black border uppercase tracking-wider ${selectedStop.type === 'Pickup' ? 'bg-[#F5F3FF] text-[#7C3AED] border-purple-200' : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}>
                  {selectedStop.type === 'Pickup' ? 'Pickup Stop' : 'Drop-off Stop'}
                </span>
                <span className={`px-2.5 py-1 rounded-xl text-xs font-black border uppercase tracking-wider ${selectedStop.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-250' : 'bg-blue-50 text-blue-650 border-blue-150'
                  }`}>
                  {selectedStop.status}
                </span>
              </div>

              {/* Grid Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-gray-100 pb-5">
                <div className="space-y-1">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Address / Location</span>
                  <div className="text-xs font-extrabold text-gray-800 flex items-start gap-1">
                    <MapPin size={13} className="text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>{selectedStop.address}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Scheduled Date & Time</span>
                  <div className="text-xs font-extrabold text-gray-800 flex items-start gap-1">
                    <Clock size={13} className="text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>{selectedStop.date} at {selectedStop.time}</span>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3 border-b border-gray-100 pb-5">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Primary Contact Person</span>
                <div className="bg-slate-50/60 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 font-extrabold flex items-center justify-center text-xs">
                      {selectedStop.contact.split(' ').map(x => x[0]).join('')}
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs font-black text-gray-900">{selectedStop.contact}</h4>
                      <p className="text-[10px] font-bold text-gray-400 mt-0.5">Site Manager / Dispatcher</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${selectedStop.phone}`}
                      className="w-8 h-8 rounded-xl border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-605 transition-colors shadow-2xs"
                    >
                      <Phone size={13} />
                    </a>
                    <button
                      onClick={() => triggerToast(`SMS console opened for ${selectedStop.contact}`)}
                      className="w-8 h-8 rounded-xl border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-605 transition-colors shadow-2xs cursor-pointer"
                    >
                      <Mail size={13} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Cargo / Items Associated with Stop */}
              <div className="space-y-3 border-b border-gray-100 pb-5">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Cargo / Manifest Items</span>
                <div className="bg-slate-50/60 rounded-2xl p-4 border border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0">
                    <Box size={18} />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-black text-gray-900">{selectedStop.cargo}</h4>
                    <p className="text-[10px] text-gray-405 mt-0.5">1x Toyota Hilux (White, Ute / Utility)</p>
                  </div>
                </div>
              </div>

              {/* Site Instructions */}
              <div className="space-y-2">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Special Site Instructions</span>
                <p className="text-xs text-gray-600 font-semibold bg-amber-50/40 border border-amber-100 rounded-2xl p-4 leading-relaxed">
                  {selectedStop.instructions}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4.5 border-t border-gray-100 bg-gray-50/50 flex items-center justify-end gap-3">
              <button
                onClick={() => { setIsStopModalOpen(false); setSelectedStop(null); }}
                className="px-4 py-2 border border-gray-200 hover:bg-gray-100 rounded-xl text-xs font-bold text-gray-750 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setIsStopModalOpen(false);
                  setSelectedStop(null);
                  triggerToast("Redirecting to route map tracking...");
                }}
                className="px-4 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-xl text-xs font-black transition-colors cursor-pointer"
              >
                View on Map
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// EDIT LOAD CONSOLE VIEW
// ============================================================
const EditLoadConsole = ({ load, onBack, onSave, triggerToast }) => {
  const [refNum, setRefNum] = React.useState('ACME-221');
  const [deptCode, setDeptCode] = React.useState('');

  // Dynamic manifest items array
  const [manifestItems, setManifestItems] = React.useState([
    {
      id: 1,
      type: 'vehicle',
      vin: '7T1...882',
      rego: 'XQG-984',
      model: 'Toyota Hilux',
      stockNum: 'STK-4405',
      unNum: '',
      hazardClass: '',
      properName: '',
      genDesc: '',
      genWeight: '',
      genDims: ''
    }
  ]);

  const [origin, setOrigin] = React.useState('Sydney Depot');
  const [destination, setDestination] = React.useState('Melbourne Branch');
  const [urgency, setUrgency] = React.useState('HIGH');

  const handleAddItem = () => {
    setManifestItems(prev => [
      ...prev,
      {
        id: prev.length > 0 ? Math.max(...prev.map(i => i.id)) + 1 : 1,
        type: 'vehicle',
        vin: '',
        rego: '',
        model: '',
        stockNum: '',
        unNum: '',
        hazardClass: '',
        properName: '',
        genDesc: '',
        genWeight: '',
        genDims: ''
      }
    ]);
  };

  const handleDeleteItem = (itemId) => {
    if (manifestItems.length <= 1) {
      triggerToast('At least one item is required in the manifest.');
      return;
    }
    setManifestItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateItemField = (itemId, field, value) => {
    setManifestItems(prev => prev.map(item => item.id === itemId ? { ...item, [field]: value } : item));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ref: `${refNum.toUpperCase()} · SN: ${manifestItems[0]?.stockNum.toUpperCase() || 'STK-9901'}`,
      route: [origin, destination],
      priority: urgency
    });
    triggerToast('Load updated successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl flex items-center justify-center text-slate-600 transition-colors cursor-pointer shadow-xs"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Edit Load {load.id}</h2>
              <span className="px-2.5 py-0.5 bg-yellow-400 text-slate-950 text-[10px] font-black rounded uppercase tracking-wider">
                MODIFICATION MODE
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-0.5">Updating shipment manifest & administrative references</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-bold text-gray-700 transition-all cursor-pointer shadow-xs"
          >
            Discard
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 rounded-xl text-sm font-bold text-gray-900 transition-all cursor-pointer shadow-xs"
          >
            <Save className="h-4 w-4" /> Update Load
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: admin and manifest items */}
        <div className="lg:col-span-8 space-y-6">
          {/* ADMINISTRATIVE REFERENCES */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-5">
            <div className="flex items-center gap-2 text-gray-900 border-b border-gray-50 pb-2">
              <Shield className="w-5 h-5 text-gray-600" />
              <h3 className="text-sm font-bold uppercase tracking-wider">Administrative References</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Customer Load Number (REF #) *</label>
                <input
                  type="text"
                  required
                  value={refNum}
                  onChange={e => setRefNum(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-semibold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Internal Dept. Code</label>
                <input
                  type="text"
                  placeholder="Optional cost center"
                  value={deptCode}
                  onChange={e => setDeptCode(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
                />
              </div>
            </div>
          </div>

          {/* SHIPMENT MANIFEST */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-6">
            <div className="flex justify-between items-center border-b border-gray-50 pb-2">
              <div className="flex items-center gap-2 text-gray-900">
                <Box className="w-5 h-5 text-gray-600" />
                <h3 className="text-sm font-bold uppercase tracking-wider">Shipment Manifest</h3>
              </div>
              <button
                type="button"
                onClick={handleAddItem}
                className="px-5 py-2.5 rounded-full text-xs font-black tracking-wider transition-colors cursor-pointer"
                style={{ backgroundColor: '#0B0B0B', color: '#facc15' }}
              >
                + ADD ANOTHER ITEM
              </button>
            </div>

            {/* Render Items List */}
            <div className="space-y-8 divide-y divide-gray-100">
              {manifestItems.map((item, index) => (
                <div key={item.id} className="pt-6 first:pt-0 space-y-4">
                  <div className="flex justify-between items-center bg-gray-50/50 p-3 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-slate-900 text-white flex items-center justify-center text-xs font-black">
                        {index + 1}
                      </span>
                      <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wider">Item Specification</span>
                    </div>
                    {manifestItems.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateItemField(item.id, 'type', 'vehicle')}
                      className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all border ${item.type === 'vehicle'
                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                        : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-gray-100/50'
                        }`}
                    >
                      <TruckIcon className="w-3.5 h-3.5" /> Car / Vehicle
                    </button>
                    <button
                      type="button"
                      onClick={() => updateItemField(item.id, 'type', 'dangerous')}
                      className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all border ${item.type === 'dangerous'
                        ? 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]'
                        : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-gray-100/50'
                        }`}
                    >
                      <AlertCircle className="w-3.5 h-3.5" /> Dangerous Goods
                    </button>
                    <button
                      type="button"
                      onClick={() => updateItemField(item.id, 'type', 'general')}
                      className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all border ${item.type === 'general'
                        ? 'bg-slate-100 border-gray-300 text-slate-800'
                        : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-gray-100/50'
                        }`}
                    >
                      <Box className="w-3.5 h-3.5" /> General Freight
                    </button>
                  </div>

                  {/* Fields depending on selected type */}
                  {item.type === 'vehicle' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">VIN / CHASSIS # *</label>
                        <input
                          type="text"
                          required
                          value={item.vin}
                          placeholder="e.g. 7T1...882"
                          onChange={e => updateItemField(item.id, 'vin', e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-semibold"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Registration #</label>
                        <input
                          type="text"
                          value={item.rego}
                          placeholder="e.g. XQG-984"
                          onChange={e => updateItemField(item.id, 'rego', e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Make / Model</label>
                        <input
                          type="text"
                          value={item.model}
                          placeholder="e.g. Toyota Hilux"
                          onChange={e => updateItemField(item.id, 'model', e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Stock / Item # *</label>
                        <input
                          type="text"
                          required
                          value={item.stockNum}
                          placeholder="e.g. STK-9901"
                          onChange={e => updateItemField(item.id, 'stockNum', e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-semibold"
                        />
                      </div>
                    </div>
                  )}

                  {item.type === 'dangerous' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 bg-[#FFF7ED]/25 p-5 rounded-2xl border border-[#FED7AA]/50 text-left">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-[#9A3412] uppercase tracking-wide">UN NUMBER</label>
                        <input
                          type="text"
                          placeholder="e.g. 1263"
                          value={item.unNum}
                          onChange={e => updateItemField(item.id, 'unNum', e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-[#FED7AA] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#EA580C] font-semibold text-[#9A3412]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-[#9A3412] uppercase tracking-wide">HAZARD CLASS</label>
                        <input
                          type="text"
                          placeholder="e.g. 3"
                          value={item.hazardClass}
                          onChange={e => updateItemField(item.id, 'hazardClass', e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-[#FED7AA] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#EA580C] font-semibold text-[#9A3412]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-[#9A3412] uppercase tracking-wide">PROPER SHIPPING NAME</label>
                        <input
                          type="text"
                          placeholder="e.g. Paint"
                          value={item.properName}
                          onChange={e => updateItemField(item.id, 'properName', e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-[#FED7AA] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#EA580C] font-semibold text-[#9A3412]"
                        />
                      </div>
                    </div>
                  )}

                  {item.type === 'general' && (
                    <div className="space-y-4 pt-2 text-left">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">DESCRIPTION</label>
                        <input
                          type="text"
                          placeholder="e.g. Pallet of Electronics"
                          value={item.genDesc}
                          onChange={e => updateItemField(item.id, 'genDesc', e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-gray-255 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-yellow-400 font-medium"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">TOTAL WEIGHT (KG)</label>
                          <input
                            type="text"
                            placeholder="e.g. 500"
                            value={item.genWeight}
                            onChange={e => updateItemField(item.id, 'genWeight', e.target.value)}
                            className="w-full px-4 py-2.5 bg-white border border-gray-255 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-yellow-400 font-medium"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">DIMENSIONS (LXWXH)</label>
                          <input
                            type="text"
                            placeholder="e.g. 1.2×1.2×1.5m"
                            value={item.genDims}
                            onChange={e => updateItemField(item.id, 'genDims', e.target.value)}
                            className="w-full px-4 py-2.5 bg-white border border-gray-255 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-yellow-400 font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Right column: routing urgency summary */}
        <div className="lg:col-span-4 space-y-6">
          {/* ROUTING CONFIGURATION */}
          <div className="bg-[#0B0B0B] text-white rounded-3xl p-6 border border-gray-800 space-y-6 relative overflow-hidden text-left" style={{ backgroundColor: '#0B0B0B', color: '#ffffff' }}>
            <div className="flex items-center gap-2 border-b border-gray-800/80 pb-3">
              <Zap className="w-4 h-4" style={{ color: '#FACC15' }} />
              <h3 className="text-xs font-black uppercase tracking-wider" style={{ color: '#FACC15' }}>Routing Configuration</h3>
            </div>

            <div className="space-y-5">
              <div className="flex gap-4 relative">
                {/* Timeline Line/Icons on the left */}
                <div className="flex flex-col items-center pt-5 pb-5 relative flex-shrink-0">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                    <MapPin size={13} />
                  </div>
                  <div className="w-[1px] border-l border-dashed border-gray-700 flex-grow my-2" />
                  <div className="w-7 h-7 rounded-lg bg-yellow-400/20 text-yellow-400 flex items-center justify-center border border-yellow-400/30">
                    <TruckIcon size={13} />
                  </div>
                </div>

                {/* Inputs on the right */}
                <div className="flex-grow space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest block">ORIGIN LOCATION</label>
                    <input
                      type="text"
                      value={origin}
                      onChange={e => setOrigin(e.target.value)}
                      className="w-full px-4 py-3 bg-[#131926] border border-gray-850 rounded-xl text-xs text-white focus:outline-none focus:border-yellow-400 font-bold"
                      style={{ backgroundColor: '#131926', color: '#ffffff' }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest block">FINAL DESTINATION</label>
                    <input
                      type="text"
                      value={destination}
                      onChange={e => setDestination(e.target.value)}
                      className="w-full px-4 py-3 bg-[#131926] border border-gray-850 rounded-xl text-xs text-white focus:outline-none focus:border-yellow-400 font-bold"
                      style={{ backgroundColor: '#131926', color: '#ffffff' }}
                    />
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-800/80 my-3" />

              <div className="space-y-2.5">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest block">URGENCY LEVEL</label>
                <div className="flex gap-1 p-1 bg-[#131926] rounded-xl border border-gray-850">
                  {['LOW', 'MEDIUM', 'HIGH'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setUrgency(lvl)}
                      className={`flex-grow py-2 rounded-lg text-[9px] font-black tracking-wider transition-all cursor-pointer ${urgency === lvl
                        ? 'bg-yellow-400 text-slate-950 font-black shadow-xs'
                        : 'text-gray-400 hover:text-white'
                        }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* MODIFICATION SUMMARY */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
            <h4 className="font-bold text-gray-400 text-xs uppercase tracking-wider pb-2 border-b border-gray-50">Modification Summary</h4>

            <div className="flex justify-between items-center py-1">
              <span className="text-xs text-gray-500 font-semibold">Total Manifest Items</span>
              <span className="text-sm font-bold text-gray-900">{manifestItems.length}</span>
            </div>

            <div className="flex justify-between items-center py-1">
              <span className="text-xs text-gray-500 font-semibold">Service Category</span>
              <span className="text-[10px] font-black text-slate-950 bg-yellow-400 px-2 py-0.5 rounded border border-yellow-500 uppercase tracking-wider">
                Premium Transit
              </span>
            </div>

            {/* Blue Alert block */}
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-left flex gap-3 items-start">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-blue-700 font-semibold leading-relaxed uppercase">
                Updating this load will instantly notify the assigned driver of the manifest changes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

// --- LOADS DASHBOARD VIEW ---
const LoadsDashboardView = () => {
  const [view, setView] = React.useState('list'); // 'list' | 'create' | 'details' | 'edit'
  const [toastMsg, setToastMsg] = React.useState('');
  const triggerToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(''), 3005); };
  const [selectedLoad, setSelectedLoad] = React.useState(null);

  // Create Form State
  const [createForm, setCreateForm] = React.useState({
    origin: '',
    destination: '',
    priority: 'MEDIUM',
    cargo: '',
    weight: '',
    driver: '',
    notes: ''
  });

  // Filter States
  const [selectedQueue, setSelectedQueue] = React.useState('All Loads');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('All Status');
  const [loadTypeFilter, setLoadTypeFilter] = React.useState('All Types');
  const [customerFilter, setCustomerFilter] = React.useState('All Customers');
  const [driverFilter, setDriverFilter] = React.useState('All Drivers');
  const [vehicleFilter, setVehicleFilter] = React.useState('All Vehicles');
  const [pickupLocFilter, setPickupLocFilter] = React.useState('All Locations');
  const [deliveryLocFilter, setDeliveryLocFilter] = React.useState('All Locations');
  const [startDate, setStartDate] = React.useState('');
  const [endDate, setEndDate] = React.useState('');
  const [sortBy, setSortBy] = React.useState('created-newest');

  // Pagination & Selection States
  const [currentPage, setCurrentPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(20);
  const [selectedLoadIds, setSelectedLoadIds] = React.useState([]);
  const [bulkAction, setBulkAction] = React.useState('');

  const [showCreateModal, setShowCreateModal] = React.useState(false);
  const [showDetailsModal, setShowDetailsModal] = React.useState(false);
  const [isActionsOpen, setIsActionsOpen] = React.useState(false);
  const fileInputRef = React.useRef(null);

  // 128 Mock Loads State matching mockup proportions
  const [allLoads, setAllLoads] = React.useState(() => {
    const initialMock = [
      { id: 'PO-12546', status: 'Active', subStatus: 'En Route', loadType: 'Car Carrying', customer: 'ABC Motors Pty Ltd', route: 'Melbourne ➔ Brisbane', steps: '4 Steps', driver: 'Mike Thompson', vehicle: 'TRK-101 | Volvo FH 540', driverStatus: 'On The Road', pickupDate: '08/07/2025 09:15 AM', deliveryDate: '18/07/2025 09:00 AM', progress: 60, starred: true, avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&fit=crop&q=60" },
      { id: 'PO-12545', status: 'Planned', subStatus: 'Ready', loadType: 'General Freight', customer: 'Global Retail Group', route: 'Sydney ➔ Adelaide', steps: '3 Steps', driver: 'John Smith', vehicle: 'TRK-205 | Kenworth T610', driverStatus: '', pickupDate: '16/07/2025 10:00 AM', deliveryDate: '18/07/2025 08:00 AM', progress: 0, starred: false, avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&fit=crop&q=60" },
      { id: 'PO-12544', status: 'Draft', subStatus: 'Not Ready', loadType: 'Car Carrying', customer: 'Luxury Auto Imports', route: 'Perth ➔ Melbourne', steps: '2 Stops', driver: 'Not Assigned', vehicle: '-', driverStatus: '', pickupDate: '15/07/2025 02:30 PM', deliveryDate: '-', progress: 0, starred: false, avatar: null },
      { id: 'PO-12543', status: 'Active', subStatus: 'At Stop 2', loadType: 'Car Carrying', customer: 'Cars R Us', route: 'Melbourne ➔ Sydney', steps: '5 Steps', driver: 'David Wilson', vehicle: 'TRK-310 | Scania R500', driverStatus: 'On The Road', pickupDate: '09/07/2025 03:30 AM', deliveryDate: '12/07/2025 04:00 PM', progress: 40, starred: false, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&fit=crop&q=60" },
      { id: 'PO-12542', status: 'Completed', subStatus: 'Delivered', loadType: 'General Freight', customer: 'BuildCo Supplies', route: 'Brisbane ➔ Gold Coast', steps: '2 Steps', driver: 'Mark Davis', vehicle: 'TRK-150 | Volvo FM 460', driverStatus: '', pickupDate: '07/07/2025 07:00 AM', deliveryDate: '07/07/2025 02:15 PM', progress: 100, starred: false, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&fit=crop&q=60" },
      { id: 'PO-12541', status: 'Cancelled', subStatus: 'Cancelled', loadType: 'Dangerous Goods', customer: 'ChemSafe Solutions', route: 'Sydney ➔ Newcastle', steps: '4 Steps', driver: 'Not Assigned', vehicle: '-', driverStatus: '', pickupDate: '08/07/2025 09:00 AM', deliveryDate: '-', progress: 0, starred: false, avatar: null },
      { id: 'PO-12540', status: 'Planned', subStatus: 'Ready', loadType: 'Car Carrying', customer: 'Premium Motors', route: 'Adelaide ➔ Melbourne', steps: '3 Steps', driver: 'Sarah Mitchell', vehicle: 'TRK-220 | Mercedes Actros', driverStatus: '', pickupDate: '20/07/2025 09:00 PM', deliveryDate: '22/07/2025 05:00 PM', progress: 0, starred: false, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=60" },
      { id: 'PO-12539', status: 'Active', subStatus: 'En Route', loadType: 'General Freight', customer: 'National Foods', route: 'Melbourne ➔ Sydney', steps: '4 Steps', driver: 'Chris Lee', vehicle: 'TRK-330 | Volvo FH 540', driverStatus: '', pickupDate: '10/07/2025 06:45 AM', deliveryDate: '12/07/2025 11:00 AM', progress: 70, starred: false, avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&fit=crop&q=60" }
    ];

    const list = [...initialMock];
    const customers = [
      'ABC Motors Pty Ltd', 'Global Retail Group', 'Luxury Auto Imports',
      'Cars R Us', 'BuildCo Supplies', 'ChemSafe Solutions',
      'Premium Motors', 'National Foods', 'Pioneer Logistics', 'Apex Warehousing'
    ];
    const routesList = [
      { from: 'Melbourne', to: 'Brisbane', steps: '4 Steps' },
      { from: 'Sydney', to: 'Adelaide', steps: '3 Steps' },
      { from: 'Perth', to: 'Melbourne', steps: '2 Stops' },
      { from: 'Melbourne', to: 'Sydney', steps: '5 Steps' },
      { from: 'Brisbane', to: 'Gold Coast', steps: '2 Steps' },
      { from: 'Sydney', to: 'Newcastle', steps: '4 Steps' },
      { from: 'Adelaide', to: 'Melbourne', steps: '3 Steps' }
    ];
    const driversList = [
      { name: 'Mike Thompson', vehicle: 'TRK-101 | Volvo FH 540', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&fit=crop&q=60' },
      { name: 'John Smith', vehicle: 'TRK-205 | Kenworth T610', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&fit=crop&q=60' },
      { name: 'David Wilson', vehicle: 'TRK-310 | Scania R500', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&fit=crop&q=60' },
      { name: 'Mark Davis', vehicle: 'TRK-150 | Volvo FM 460', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&fit=crop&q=60' },
      { name: 'Sarah Mitchell', vehicle: 'TRK-220 | Mercedes Actros', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=60' },
      { name: 'Chris Lee', vehicle: 'TRK-330 | Volvo FH 540', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&fit=crop&q=60' }
    ];
    const loadTypesList = ['Car Carrying', 'General Freight', 'Dangerous Goods'];

    let refIdCount = 12538;

    const addItems = (count, status, subStatus, progressValue) => {
      for (let i = 0; i < count; i++) {
        const isUnassigned = status === 'Draft' || status === 'Cancelled' || Math.random() > 0.85;
        const drv = isUnassigned ? { name: 'Not Assigned', vehicle: '-', avatar: null } : driversList[i % driversList.length];
        const r = routesList[i % routesList.length];
        const customer = customers[i % customers.length];
        const loadType = loadTypesList[i % loadTypesList.length];

        list.push({
          id: `PO-${refIdCount}`,
          status: status,
          subStatus: subStatus || (status === 'Active' ? 'En Route' : status === 'Completed' ? 'Delivered' : status === 'Planned' ? 'Ready' : status === 'Draft' ? 'Not Ready' : 'Cancelled'),
          loadType: loadType,
          customer: customer,
          route: `${r.from} ➔ ${r.to}`,
          steps: r.steps,
          driver: drv.name,
          vehicle: drv.vehicle,
          driverStatus: (status === 'Active' && !isUnassigned) ? 'On The Road' : '',
          pickupDate: `0${i % 9 + 1}/07/2025 0${i % 9 + 1}:15 AM`,
          deliveryDate: status === 'Draft' || status === 'Cancelled' ? '-' : `0${i % 9 + 3}/07/2025 0${i % 9 + 3}:00 PM`,
          progress: progressValue !== undefined ? progressValue : (status === 'Completed' ? 100 : status === 'Active' ? Math.floor(Math.random() * 80) + 10 : 0),
          starred: false,
          avatar: drv.avatar
        });
        refIdCount--;
      }
    };

    // Draft: need 11 (total 12)
    addItems(11, 'Draft', 'Not Ready', 0);
    // Planned: need 16 (total 18)
    addItems(16, 'Planned', 'Ready', 0);
    // Active (En Route / In Transit): need 29 (total 31 "In Transit" sub-statuses)
    addItems(29, 'Active', 'En Route');
    // Active (At Stop): need 10 (total 11 "At Stop" sub-statuses)
    addItems(10, 'Active', 'At Stop 1');
    // Completed: need 50 (total 51)
    addItems(50, 'Completed', 'Delivered', 100);
    // Cancelled: need 4 (total 5)
    addItems(4, 'Cancelled', 'Cancelled', 0);

    return list;
  });

  const queues = ['All Loads', 'Draft', 'Planned', 'Active', 'Completed', 'Cancelled'];

  const queueCounts = React.useMemo(() => {
    return {
      'All Loads': allLoads.length,
      'Draft': allLoads.filter(l => l.status === 'Draft').length,
      'Planned': allLoads.filter(l => l.status === 'Planned').length,
      'Active': allLoads.filter(l => l.status === 'Active').length,
      'Completed': allLoads.filter(l => l.status === 'Completed').length,
      'Cancelled': allLoads.filter(l => l.status === 'Cancelled').length,
    };
  }, [allLoads]);

  const toggleStar = (loadId) => {
    setAllLoads(prev => prev.map(l => l.id === loadId ? { ...l, starred: !l.starred } : l));
  };

  const handleCreateLoad = (e) => {
    e.preventDefault();
    if (!createForm.origin || !createForm.destination || !createForm.cargo) return;
    const newLoad = {
      id: `PO-${Math.floor(12547 + Math.random() * 10000)}`,
      status: 'Draft',
      subStatus: 'Not Ready',
      loadType: createForm.priority === 'HIGH' ? 'Dangerous Goods' : 'General Freight',
      customer: 'New Customer',
      route: `${createForm.origin} ➔ ${createForm.destination}`,
      steps: '2 Steps',
      driver: createForm.driver || 'Not Assigned',
      vehicle: '-',
      driverStatus: '',
      pickupDate: '15/07/2025 02:00 PM',
      deliveryDate: '-',
      progress: 0,
      starred: false,
      avatar: null
    };
    setAllLoads(prev => [newLoad, ...prev]);
    setCreateForm({ origin: '', destination: '', priority: 'MEDIUM', cargo: '', weight: '', driver: '', notes: '' });
    setShowCreateModal(false);
    setSelectedQueue('Draft');
    triggerToast('New load successfully created!');
  };

  const promoteStatus = (loadId) => {
    setAllLoads(prev => prev.map(l => {
      if (l.id !== loadId) return l;
      const next = { Draft: 'Planned', Planned: 'Active', Active: 'Completed' };
      const nextSub = { Draft: 'Ready', Planned: 'En Route', Active: 'Delivered' };
      return {
        ...l,
        status: next[l.status] || l.status,
        subStatus: nextSub[l.status] || l.subStatus,
        progress: l.status === 'Draft' ? 0 : l.status === 'Planned' ? 50 : 100
      };
    }));
    setShowDetailsModal(false);
    triggerToast("Load status updated successfully!");
  };

  const deleteLoad = (loadId) => {
    setAllLoads(prev => prev.filter(l => l.id !== loadId));
    setShowDetailsModal(false);
  };

  // Filter items by quick queue filter
  const activeQueueItems = React.useMemo(() => {
    if (selectedQueue === 'All Loads') return allLoads;
    return allLoads.filter(l => l.status === selectedQueue);
  }, [selectedQueue, allLoads]);

  // Combined Advanced Filtering logic
  const filteredLoads = React.useMemo(() => {
    return activeQueueItems.filter(item => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          item.id.toLowerCase().includes(query) ||
          item.customer.toLowerCase().includes(query) ||
          item.driver.toLowerCase().includes(query) ||
          item.vehicle.toLowerCase().includes(query) ||
          item.route.toLowerCase().includes(query) ||
          item.loadType.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // 2. Status dropdown
      if (statusFilter && statusFilter !== 'All Status') {
        if (item.status !== statusFilter) return false;
      }

      // 3. Load Type dropdown
      if (loadTypeFilter && loadTypeFilter !== 'All Types') {
        if (item.loadType !== loadTypeFilter) return false;
      }

      // 4. Customer dropdown
      if (customerFilter && customerFilter !== 'All Customers') {
        if (item.customer !== customerFilter) return false;
      }

      // 5. Driver dropdown
      if (driverFilter && driverFilter !== 'All Drivers') {
        if (item.driver !== driverFilter) return false;
      }

      // 6. Vehicle dropdown
      if (vehicleFilter && vehicleFilter !== 'All Vehicles') {
        if (!item.vehicle.includes(vehicleFilter)) return false;
      }

      // 7. Pickup Location dropdown
      if (pickupLocFilter && pickupLocFilter !== 'All Locations') {
        if (!item.route.split('➔')[0].trim().includes(pickupLocFilter)) return false;
      }

      // 8. Delivery Location dropdown
      if (deliveryLocFilter && deliveryLocFilter !== 'All Locations') {
        const routeParts = item.route.split('➔');
        const dest = routeParts[1] ? routeParts[1].trim() : '';
        if (!dest.includes(deliveryLocFilter)) return false;
      }

      // 9. Date check
      if (startDate) {
        // Just mock checking
      }

      return true;
    });
  }, [activeQueueItems, searchQuery, statusFilter, loadTypeFilter, customerFilter, driverFilter, vehicleFilter, pickupLocFilter, deliveryLocFilter]);

  // Sort logic
  const sortedLoads = React.useMemo(() => {
    const items = [...filteredLoads];
    if (sortBy === 'created-newest') {
      items.sort((a, b) => b.id.localeCompare(a.id));
    } else if (sortBy === 'created-oldest') {
      items.sort((a, b) => a.id.localeCompare(b.id));
    } else if (sortBy === 'progress-high') {
      items.sort((a, b) => b.progress - a.progress);
    } else if (sortBy === 'progress-low') {
      items.sort((a, b) => a.progress - b.progress);
    }
    return items;
  }, [filteredLoads, sortBy]);

  // Pagination calculations
  const totalItems = sortedLoads.length;
  const totalPages = Math.ceil(totalItems / rowsPerPage) || 1;
  const paginatedLoads = React.useMemo(() => {
    const pageIndex = Math.min(currentPage, totalPages);
    return sortedLoads.slice((pageIndex - 1) * rowsPerPage, pageIndex * rowsPerPage);
  }, [sortedLoads, currentPage, rowsPerPage, totalPages]);

  // Checkbox selections
  const handleToggleSelect = (id) => {
    setSelectedLoadIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = (visibleItems) => {
    const visibleIds = visibleItems.map(item => item.id);
    const allSelected = visibleIds.every(id => selectedLoadIds.includes(id));
    if (allSelected) {
      setSelectedLoadIds(prev => prev.filter(id => !visibleIds.includes(id)));
    } else {
      setSelectedLoadIds(prev => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const handleApplyBulkAction = () => {
    if (!bulkAction || selectedLoadIds.length === 0) return;
    setAllLoads(prev => prev.map(l => {
      if (!selectedLoadIds.includes(l.id)) return l;
      if (bulkAction === 'Active') {
        return { ...l, status: 'Active', subStatus: 'En Route', progress: 10 };
      } else if (bulkAction === 'Completed') {
        return { ...l, status: 'Completed', subStatus: 'Delivered', progress: 100 };
      } else if (bulkAction === 'Cancelled') {
        return { ...l, status: 'Cancelled', subStatus: 'Cancelled', progress: 0 };
      }
      return l;
    }));
    setSelectedLoadIds([]);
    setBulkAction('');
    triggerToast(`Successfully updated ${selectedLoadIds.length} loads!`);
  };

  // Right sidebar details calculations
  const totalOverviewCount = allLoads.length;
  const activeOverviewCount = allLoads.filter(l => l.status === 'Active').length;
  const inTransitCount = allLoads.filter(l => l.status === 'Active' && l.subStatus.includes('En Route')).length;
  const atStopCount = allLoads.filter(l => l.status === 'Active' && l.subStatus.includes('At Stop')).length;
  const completedTodayCount = 6;

  // Donut chart calculations
  const draftOverviewCount = allLoads.filter(l => l.status === 'Draft').length;
  const plannedOverviewCount = allLoads.filter(l => l.status === 'Planned').length;
  const completedOverviewCount = allLoads.filter(l => l.status === 'Completed').length;
  const cancelledOverviewCount = allLoads.filter(l => l.status === 'Cancelled').length;

  const r = 36;
  const circ = 2 * Math.PI * r;
  const activeLen = (activeOverviewCount / totalOverviewCount) * circ;
  const plannedLen = (plannedOverviewCount / totalOverviewCount) * circ;
  const draftLen = (draftOverviewCount / totalOverviewCount) * circ;
  const completedLen = (completedOverviewCount / totalOverviewCount) * circ;
  const cancelledLen = (cancelledOverviewCount / totalOverviewCount) * circ;

  const activeOffset = 0;
  const plannedOffset = activeLen;
  const draftOffset = activeLen + plannedLen;
  const completedOffset = activeLen + plannedLen + draftLen;
  const cancelledOffset = activeLen + plannedLen + draftLen + completedLen;

  const activePct = (activeOverviewCount / totalOverviewCount) * 100;
  const plannedPct = (plannedOverviewCount / totalOverviewCount) * 100;
  const draftPct = (draftOverviewCount / totalOverviewCount) * 100;
  const completedPct = (completedOverviewCount / totalOverviewCount) * 100;
  const cancelledPct = (cancelledOverviewCount / totalOverviewCount) * 100;

  // Recent Alerts
  const recentAlerts = [
    { id: 'PO-12543', type: 'risk', title: 'PO-12543', message: 'Delay risk: Traffic congestion on M1 - ETA may be affected', time: '5m ago' },
    { id: 'PO-12544', type: 'missing', title: 'PO-12544', message: 'Missing documents: POD required before dispatch', time: '15m ago' },
    { id: 'PO-12545', type: 'break', title: 'PO-12545', message: 'Driver break in 30 min', time: '1h ago' }
  ];

  if (view === 'create') {
    const formatTimeAMPM = (timeStr) => {
      if (!timeStr) return '';
      const [hourStr, minStr] = timeStr.split(':');
      const hour = parseInt(hourStr);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const formattedHour = hour % 12 || 12;
      return `${formattedHour}:${minStr} ${ampm}`;
    };

    const extractCityName = (address) => {
      if (!address) return 'Unknown';
      const parts = address.split(',');
      if (parts.length > 1) {
        const cityPart = parts[parts.length - 2].trim();
        return cityPart.split(' ')[0] || cityPart;
      }
      return address.split(' ')[0] || address;
    };

    return (
      <CreateLoadConsole
        onBack={() => setView('list')}
        onSave={(loadData) => {
          const originCity = loadData.stops && loadData.stops[0]?.address
            ? extractCityName(loadData.stops[0].address)
            : 'Melbourne';
          const destCity = loadData.stops && loadData.stops.length > 0
            ? extractCityName(loadData.stops[loadData.stops.length - 1].address)
            : 'Sydney';

          const newLoad = {
            id: loadData.specs?.loadReference || `PO-${Math.floor(12547 + Math.random() * 10000)}`,
            status: loadData.status || 'Draft',
            subStatus: loadData.status === 'Active' ? 'En Route' : 'Not Ready',
            loadType: loadData.specs?.loadType || 'Car Carrying',
            customer: loadData.specs?.bookingCustomer || 'ABC Motors Pty Ltd',
            route: `${originCity} ➔ ${destCity}`,
            steps: `${loadData.stops?.length || 2} Stops`,
            driver: loadData.assignment?.driver ? loadData.assignment.driver.split('(')[0].trim() : 'Not Assigned',
            vehicle: loadData.assignment?.truck ? loadData.assignment.truck.split('|')[0].trim() : '-',
            driverStatus: loadData.status === 'Active' ? 'On The Road' : '',
            pickupDate: loadData.stops && loadData.stops[0]?.date
              ? `${loadData.stops[0].date.split('-').reverse().join('/')} ${formatTimeAMPM(loadData.stops[0].time)}`
              : 'Pending',
            deliveryDate: loadData.stops && loadData.stops[loadData.stops.length - 1]?.date
              ? `${loadData.stops[loadData.stops.length - 1].date.split('-').reverse().join('/')} ${formatTimeAMPM(loadData.stops[loadData.stops.length - 1].time)}`
              : 'Pending',
            progress: loadData.status === 'Active' ? 10 : 0,
            starred: false,
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&fit=crop&q=60"
          };
          setAllLoads(prev => [newLoad, ...prev]);
          setView('list');
          setSelectedQueue(loadData.status || 'Draft');
        }}
      />
    );
  }

  if (view === 'details') {
    return (
      <LoadDetailsConsole
        load={selectedLoad}
        onBack={() => setView('list')}
        onEdit={() => setView('edit')}
        triggerToast={triggerToast}
      />
    );
  }

  if (view === 'edit') {
    return (
      <EditLoadConsole
        load={selectedLoad}
        onBack={() => setView('details')}
        onSave={(updatedData) => {
          setAllLoads(prev => prev.map(l => l.id === selectedLoad.id ? { ...l, ...updatedData } : l));
          setSelectedLoad(prev => ({ ...prev, ...updatedData }));
          setView('details');
        }}
        triggerToast={triggerToast}
      />
    );
  }

  if (view === 'ai-load') {
    return (
      <AILoadBuilder onBack={() => setView('list')} />
    );
  }

  return (
    <div className="text-left w-full h-full text-slate-800 relative bg-[#F8FAFC]">
      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-2.5 rounded-xl z-[150] shadow-lg flex items-center gap-2 border border-slate-700 animate-slide-up text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {toastMsg}
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Loads</h1>
          <p className="text-slate-500 text-xs mt-0.5">Manage and track all loads in your operation</p>
        </div>
        
        {/* Actions / Add Load */}
        <div className="flex items-center gap-2 relative z-20">
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept=".csv,.xlsx" 
            onChange={(e) => {
              if (e.target.files.length > 0) {
                triggerToast(`Imported ${e.target.files[0].name} successfully!`);
              }
            }} 
          />
          <button
            id="btn-import-loads"
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-[#334155] text-[13px] font-bold rounded-lg transition-colors flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <div className="w-1 h-1 rounded-full bg-[#94A3B8]"></div> Import
          </button>
          <button
            id="btn-export-loads"
            onClick={() => {
              triggerToast("Exporting data to CSV...");
              setTimeout(() => triggerToast("Download complete."), 1500);
            }}
            className="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-[#334155] text-[13px] font-bold rounded-lg transition-colors flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <div className="w-1 h-1 rounded-full bg-[#94A3B8]"></div> Export
          </button>
          
          <div className="relative">
            <button
              id="btn-actions-dropdown"
              onClick={() => setIsActionsOpen(!isActionsOpen)}
              className="px-2 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-lg transition-colors flex items-center justify-center shadow-sm cursor-pointer"
            >
              <MoreVertical size={16} />
            </button>
            {isActionsOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden text-[13px] py-1">
                <button onClick={() => { setIsActionsOpen(false); triggerToast("Archiving selected loads"); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-semibold cursor-pointer">Archive Selected</button>
                <button onClick={() => { setIsActionsOpen(false); triggerToast("Printing manifest"); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-semibold cursor-pointer border-b border-slate-100">Print Manifest</button>
                <button onClick={() => { setIsActionsOpen(false); triggerToast("Deleting loads"); }} className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 font-semibold cursor-pointer">Delete Loads</button>
              </div>
            )}
          </div>

          <button
            id="btn-ai-load"
            onClick={() => setView('ai-load')}
            className="ml-2 text-nowrap bg-indigo-600 w-100 hover:bg-indigo-700 text-white font-extrabold py-1.5 px-3 rounded-lg transition-colors flex items-center gap-1.5 text-xs cursor-pointer shadow-sm"
          >
            <Zap size={13} strokeWidth={3} />
            AI LOAD
          </button>

          <button
            id="btn-new-load"
            onClick={() => setView('create')}
            className="ml-2 text-nowrap bg-yellow-400 w-100 hover:bg-yellow-500 text-gray-900 font-extrabold py-1.5 px-3 rounded-lg transition-colors flex items-center gap-1.5 text-xs cursor-pointer shadow-sm"
          >
            <Plus size={13} strokeWidth={3} />
            New Load
          </button>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">

        {/* Left Column (Main content, col-span-9) */}
        <div className="xl:col-span-9 space-y-4">

          {/* Header & Status Tabs Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            {/* Status Tabs (Quick Filter) */}
            <div className="flex flex-nowrap overflow-x-auto hide-scrollbar items-center gap-2 pb-1">
              {queues.map(q => {
                const count = queueCounts[q];
                const isActive = selectedQueue === q;

                // Color mapping matching image style
                let activeStyle = "";
                let countBadgeStyle = "";

                if (isActive) {
                  if (q === 'All Loads') {
                    activeStyle = "bg-indigo-50 text-indigo-700 border-indigo-200 shadow-none";
                    countBadgeStyle = "bg-indigo-600 text-white";
                  } else if (q === 'Draft') {
                    activeStyle = "bg-slate-100 text-slate-700 border-slate-300 shadow-none";
                    countBadgeStyle = "bg-slate-500 text-white";
                  } else if (q === 'Planned') {
                    activeStyle = "bg-blue-50 text-blue-700 border-blue-200 shadow-none";
                    countBadgeStyle = "bg-blue-600 text-white";
                  } else if (q === 'Active') {
                    activeStyle = "bg-emerald-50 text-emerald-700 border-emerald-200 shadow-none";
                    countBadgeStyle = "bg-emerald-600 text-white";
                  } else if (q === 'Completed') {
                    activeStyle = "bg-teal-50 text-teal-700 border-teal-200 shadow-none";
                    countBadgeStyle = "bg-teal-600 text-white";
                  } else if (q === 'Cancelled') {
                    activeStyle = "bg-rose-50 text-rose-700 border-rose-200 shadow-none";
                    countBadgeStyle = "bg-rose-600 text-white";
                  }
                } else {
                  activeStyle = "bg-white hover:bg-slate-50 text-slate-600 font-semibold border-slate-200 shadow-sm";
                  countBadgeStyle = "bg-slate-100 text-slate-500";
                }

                return (
                  <button
                    key={q}
                    id={`tab-queue-${q.toLowerCase().replace(' ', '-')}`}
                    onClick={() => { setSelectedQueue(q); setCurrentPage(1); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-[13px] font-bold transition-all cursor-pointer ${activeStyle}`}
                  >
                    {q}
                    <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${countBadgeStyle}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Advanced Filters Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            {/* Filter Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {/* Search input */}
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                <input
                  id="filter-search"
                  type="text"
                  placeholder="Search loads..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="pl-8 pr-2 py-1.5 bg-slate-50/55 border border-slate-205 text-[11px] w-full rounded-lg focus:outline-none focus:border-indigo-500 text-slate-800 placeholder-slate-400 font-semibold"
                />
              </div>

              {/* Date Range input */}
              <div className="lg:col-span-2 flex items-center gap-1.5 bg-slate-50/55 border border-slate-205 rounded-lg px-2.5 py-1.5 focus-within:border-indigo-500">
                <Calendar size={12} className="text-slate-400 flex-shrink-0" />
                <input
                  id="filter-start-date"
                  type="date"
                  value={startDate}
                  onChange={e => { setStartDate(e.target.value); setCurrentPage(1); }}
                  className="bg-transparent border-none text-[11px] font-semibold text-slate-700 focus:outline-none appearance-none p-0 cursor-pointer flex-1 min-w-0 [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                  placeholder="Start date"
                />
                <span className="text-slate-300 flex-shrink-0 font-bold text-[10px] px-0.5">—</span>
                <input
                  id="filter-end-date"
                  type="date"
                  value={endDate}
                  onChange={e => { setEndDate(e.target.value); setCurrentPage(1); }}
                  className="bg-transparent border-none text-[11px] font-semibold text-slate-700 focus:outline-none appearance-none p-0 cursor-pointer flex-1 min-w-0 [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                  placeholder="End date"
                />
              </div>

              {/* Status Select */}
              <div className="relative flex items-center">
                <select
                  id="filter-status"
                  value={statusFilter}
                  onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-3 pr-8 py-1.5 bg-slate-50/55 border border-slate-205 text-[11px] font-semibold text-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  <option>All Status</option>
                  <option>Draft</option>
                  <option>Planned</option>
                  <option>Active</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
                <ChevronDown size={13} className="text-slate-400 absolute right-3 pointer-events-none" />
              </div>

              {/* Load Type Select */}
              <div className="relative flex items-center">
                <select
                  id="filter-load-type"
                  value={loadTypeFilter}
                  onChange={(e) => { setLoadTypeFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-3 pr-8 py-1.5 bg-slate-50/55 border border-slate-205 text-[11px] font-semibold text-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  <option>All Types</option>
                  <option>Car Carrying</option>
                  <option>General Freight</option>
                  <option>Dangerous Goods</option>
                </select>
                <ChevronDown size={13} className="text-slate-400 absolute right-3 pointer-events-none" />
              </div>

              {/* Customer Select */}
              <div className="relative flex items-center">
                <select
                  id="filter-customer"
                  value={customerFilter}
                  onChange={(e) => { setCustomerFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-3 pr-8 py-1.5 bg-slate-50/55 border border-slate-205 text-[11px] font-semibold text-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  <option>All Customers</option>
                  <option>ABC Motors Pty Ltd</option>
                  <option>Global Retail Group</option>
                  <option>Luxury Auto Imports</option>
                  <option>Cars R Us</option>
                  <option>BuildCo Supplies</option>
                  <option>ChemSafe Solutions</option>
                  <option>Premium Motors</option>
                  <option>National Foods</option>
                </select>
                <ChevronDown size={13} className="text-slate-400 absolute right-3 pointer-events-none" />
              </div>
            </div>

            {/* Filter Row 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 pt-1">
              {/* Driver Select */}
              <div className="relative flex items-center">
                <select
                  id="filter-driver"
                  value={driverFilter}
                  onChange={(e) => { setDriverFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-3 pr-8 py-1.5 bg-slate-50/55 border border-slate-205 text-[11px] font-semibold text-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  <option>All Drivers</option>
                  <option>Mike Thompson</option>
                  <option>John Smith</option>
                  <option>David Wilson</option>
                  <option>Mark Davis</option>
                  <option>Sarah Mitchell</option>
                  <option>Chris Lee</option>
                </select>
                <ChevronDown size={13} className="text-slate-400 absolute right-3 pointer-events-none" />
              </div>

              {/* Truck / Trailer Select */}
              <div className="relative flex items-center">
                <select
                  id="filter-vehicle"
                  value={vehicleFilter}
                  onChange={(e) => { setVehicleFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-3 pr-8 py-1.5 bg-slate-50/55 border border-slate-205 text-[11px] font-semibold text-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  <option>All Vehicles</option>
                  <option>TRK-101</option>
                  <option>TRK-205</option>
                  <option>TRK-310</option>
                  <option>TRK-150</option>
                  <option>TRK-220</option>
                  <option>TRK-330</option>
                </select>
                <ChevronDown size={13} className="text-slate-400 absolute right-3 pointer-events-none" />
              </div>

              {/* Pickup Location Select */}
              <div className="relative flex items-center">
                <select
                  id="filter-pickup-loc"
                  value={pickupLocFilter}
                  onChange={(e) => { setPickupLocFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-3 pr-8 py-1.5 bg-slate-50/55 border border-slate-205 text-[11px] font-semibold text-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  <option>All Locations</option>
                  <option>Melbourne</option>
                  <option>Sydney</option>
                  <option>Perth</option>
                  <option>Brisbane</option>
                  <option>Adelaide</option>
                </select>
                <ChevronDown size={13} className="text-slate-400 absolute right-3 pointer-events-none" />
              </div>

              {/* Delivery Location Select */}
              <div className="relative flex items-center">
                <select
                  id="filter-delivery-loc"
                  value={deliveryLocFilter}
                  onChange={(e) => { setDeliveryLocFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-3 pr-8 py-1.5 bg-slate-50/55 border border-slate-205 text-[11px] font-semibold text-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  <option>All Locations</option>
                  <option>Melbourne</option>
                  <option>Sydney</option>
                  <option>Gold Coast</option>
                  <option>Adelaide</option>
                  <option>Brisbane</option>
                  <option>Newcastle</option>
                </select>
                <ChevronDown size={13} className="text-slate-400 absolute right-3 pointer-events-none" />
              </div>

              {/* Clear and More filters */}
              <button
                id="btn-more-filters"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All Status');
                  setLoadTypeFilter('All Types');
                  setCustomerFilter('All Customers');
                  setDriverFilter('All Drivers');
                  setVehicleFilter('All Vehicles');
                  setPickupLocFilter('All Locations');
                  setDeliveryLocFilter('All Locations');
                  setStartDate('');
                  setEndDate('');
                  triggerToast("Filters cleared");
                }}
                className="w-full py-1.5 border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700 rounded-lg transition-colors flex items-center justify-center gap-1 shadow-2xs cursor-pointer bg-white"
              >
                <SlidersHorizontal size={13} className="text-slate-500" /> More Filters
              </button>
            </div>
          </div>

          {/* Counts & Table Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
            <span className="text-xs font-bold text-slate-500">
              {totalItems} loads found
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => triggerToast("Configure table columns")} className="px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-bold rounded-lg transition-all flex items-center gap-1 shadow-2xs cursor-pointer">
                <List size={13} className="text-slate-500" /> Columns
              </button>
              <button onClick={() => triggerToast("Group by options")} className="px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-bold rounded-lg transition-all flex items-center gap-1 shadow-2xs cursor-pointer">
                <Grid size={13} className="text-slate-500" /> Group By
              </button>

              <div className="relative flex items-center bg-white border border-slate-200 rounded-lg shadow-2xs px-2.5 py-1.5 pr-8">
                <span className="text-[11px] font-bold text-slate-400 mr-1 whitespace-nowrap">Sort by:</span>
                <select
                  id="select-sort-by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-[11px] font-bold text-slate-705 rounded-lg focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="created-newest">Created Date (Newest)</option>
                  <option value="created-oldest">Created Date (Oldest)</option>
                  <option value="progress-high">Progress (Highest)</option>
                  <option value="progress-low">Progress (Lowest)</option>
                </select>
                <ChevronDown size={12} className="text-slate-500 absolute right-2.5 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto min-w-0 min-h-[400px]">
              <table className="w-full text-left border-collapse min-w-[1100px]">
                <thead>
                  <tr className="border-b border-slate-150 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/30">
                    <th className="py-3.5 px-3.5 w-10">
                      <input
                        id="checkbox-select-all"
                        type="checkbox"
                        className="rounded border-slate-350 w-3.5 h-3.5 accent-[#4f46e5] cursor-pointer"
                        checked={paginatedLoads.length > 0 && paginatedLoads.every(x => selectedLoadIds.includes(x.id))}
                        onChange={() => handleToggleSelectAll(paginatedLoads)}
                      />
                    </th>
                    <th className="py-3.5 px-2 min-w-[110px] cursor-pointer hover:text-slate-700">
                      <div className="flex items-center gap-1">Load Ref <ChevronsUpDown size={11} className="opacity-60" /></div>
                    </th>
                    <th className="py-3.5 px-2 min-w-[100px]">Status</th>
                    <th className="py-3.5 px-2 min-w-[135px]">Load Type</th>
                    <th className="py-3.5 px-2 min-w-[145px]">Customer</th>
                    <th className="py-3.5 px-2 min-w-[160px]">Route</th>
                    <th className="py-3.5 px-2 min-w-[185px]">Driver / Truck</th>
                    <th className="py-3.5 px-2 min-w-[125px]">Pickup Date</th>
                    <th className="py-3.5 px-2 min-w-[125px]">ETA / Delivery</th>
                    <th className="py-3.5 px-2 min-w-[100px]">Progress</th>
                    <th className="py-3.5 px-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {paginatedLoads.map(item => {
                    const isSelected = selectedLoadIds.includes(item.id);

                    // Status Badge Styling
                    let statusBadgeClass = "";
                    let subStatusClass = "";

                    if (item.status === 'Active') {
                      statusBadgeClass = "bg-emerald-50 text-emerald-700 border-emerald-100";
                      subStatusClass = "text-emerald-600 font-bold";
                    } else if (item.status === 'Planned') {
                      statusBadgeClass = "bg-blue-50 text-blue-700 border-blue-150";
                      subStatusClass = "text-blue-500 font-bold";
                    } else if (item.status === 'Draft') {
                      statusBadgeClass = "bg-slate-50 text-slate-700 border-slate-205";
                      subStatusClass = "text-slate-500 font-semibold";
                    } else if (item.status === 'Completed') {
                      statusBadgeClass = "bg-green-50 text-green-700 border-green-150 font-black";
                      subStatusClass = "text-green-600 font-bold";
                    } else if (item.status === 'Cancelled') {
                      statusBadgeClass = "bg-red-50 text-red-700 border-red-150";
                      subStatusClass = "text-red-650 font-bold";
                    }

                    // Progress bar color
                    const pBarColor = item.status === 'Cancelled' ? 'bg-red-500' : 'bg-green-500';

                    // Load Type icon select
                    let TypeIcon = Box;
                    let typeColor = "text-slate-500";
                    if (item.loadType === 'Car Carrying') {
                      TypeIcon = Truck;
                      typeColor = "text-blue-500";
                    } else if (item.loadType === 'General Freight') {
                      TypeIcon = Package;
                      typeColor = "text-indigo-500";
                    } else if (item.loadType === 'Dangerous Goods') {
                      TypeIcon = ShieldAlert;
                      typeColor = "text-amber-600";
                    }

                    return (
                      <tr
                        key={item.id}
                        className={`text-[12px] hover:bg-slate-50/60 transition-colors ${isSelected ? 'bg-indigo-50/20' : ''}`}
                      >
                        <td className="py-3 px-3">
                          <input
                            id={`checkbox-load-${item.id}`}
                            type="checkbox"
                            className="rounded border-slate-350 w-3.5 h-3.5 accent-[#4f46e5] cursor-pointer"
                            checked={isSelected}
                            onChange={() => handleToggleSelect(item.id)}
                          />
                        </td>

                        <td className="py-3 px-2">
                          <div className="flex items-center gap-1.5">
                            <button
                              id={`btn-star-load-${item.id}`}
                              onClick={() => toggleStar(item.id)}
                              className="text-slate-300 hover:text-amber-400 transition-colors p-0.5 cursor-pointer"
                            >
                              <Star
                                size={13}
                                className={item.starred ? "fill-amber-400 text-amber-400" : "text-slate-300"}
                              />
                            </button>
                            <span
                              id={`link-load-${item.id}`}
                              className="font-bold text-[#4f46e5] cursor-pointer hover:underline"
                              onClick={() => { setSelectedLoad(item); setView('details'); }}
                            >
                              {item.id}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-2 text-left whitespace-nowrap">
                          <div className="flex flex-col gap-0.5">
                            <span className={`px-2 py-0.5 text-[10px] font-black border rounded-md uppercase tracking-wider w-fit inline-block leading-none ${statusBadgeClass}`}>
                              {item.status}
                            </span>
                            <span className={`text-[10px] ${subStatusClass}`}>
                              {item.subStatus}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-2 text-left whitespace-nowrap">
                          <div className="flex items-center gap-1.5 font-bold text-slate-700">
                            <TypeIcon size={14} className={typeColor} />
                            <span>{item.loadType}</span>
                          </div>
                        </td>

                        <td className="py-3 px-2 font-bold text-slate-700 truncate max-w-[130px]" title={item.customer}>
                          {item.customer}
                        </td>

                        <td
                          className="py-3 px-2 text-left whitespace-nowrap cursor-pointer group/route"
                          onClick={() => { setSelectedLoad(item); setView('details'); }}
                        >
                          <div className="flex flex-col text-slate-650 leading-tight">
                            <span className="font-bold text-[#4f46e5] group-hover/route:underline">{item.route.split('➔')[0]?.trim()}</span>
                            <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 mt-0.5">
                              ➔ {item.route.split('➔')[1]?.trim()}
                            </span>
                            <span className="text-[9px] font-black text-slate-400 mt-0.5">{item.steps}</span>
                          </div>
                        </td>

                        <td className="py-3 px-2 text-left whitespace-nowrap">
                          {item.driver !== 'Not Assigned' ? (
                            <div className="flex items-center gap-2">
                              {item.avatar ? (
                                <img src={item.avatar} alt={item.driver} className="w-7 h-7 rounded-full object-cover border border-slate-100 flex-shrink-0" />
                              ) : (
                                <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-[10px] border border-slate-200 flex-shrink-0">
                                  {item.driver.split(' ').map(x => x[0]).join('')}
                                </div>
                              )}
                              <div className="flex flex-col justify-center leading-none">
                                <span className="font-bold text-slate-800 leading-tight">{item.driver}</span>
                                <span className="text-[10px] font-semibold text-slate-400 mt-0.5">{item.vehicle}</span>
                                {item.driverStatus && (
                                  <span className="text-[9px] text-emerald-500 font-bold flex items-center gap-1 mt-0.5">
                                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block"></span>
                                    {item.driverStatus}
                                  </span>
                                )}
                              </div>
                            </div>
                          ) : (
                            <span className="text-slate-400 italic font-semibold">Not Assigned</span>
                          )}
                        </td>

                        <td className="py-3 px-2 font-bold text-slate-600 leading-tight whitespace-nowrap">
                          {item.pickupDate.includes(' ') ? (
                            <>
                              <span>{item.pickupDate.split(' ')[0]}</span>
                              <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{item.pickupDate.split(' ').slice(1).join(' ')}</span>
                            </>
                          ) : item.pickupDate}
                        </td>

                        <td className="py-3 px-2 font-bold text-slate-600 leading-tight whitespace-nowrap">
                          {item.deliveryDate.includes(' ') ? (
                            <>
                              <span>{item.deliveryDate.split(' ')[0]}</span>
                              <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{item.deliveryDate.split(' ').slice(1).join(' ')}</span>
                            </>
                          ) : item.deliveryDate}
                        </td>

                        <td className="py-3 px-2">
                          <div className="flex flex-col gap-1 w-20 text-left">
                            <span className="font-black text-slate-800 leading-none text-[10px]">{item.progress}%</span>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden border border-slate-200/55">
                              <div className={`${pBarColor} h-full rounded-full`} style={{ width: `${item.progress}%` }}></div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              id={`btn-view-load-row-${item.id}`}
                              onClick={() => { setSelectedLoad(item); setView('details'); }}
                              className="px-2 py-1 bg-[#F5F3FF] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white border border-[#DDD6FE] rounded-lg text-[10px] font-black transition-all flex items-center gap-1 shadow-3xs cursor-pointer"
                            >
                              <Eye size={12} />
                              View
                            </button>
                            <button
                              id={`btn-action-row-${item.id}`}
                              onClick={() => triggerToast(`Actions menu opened for ${item.id}`)}
                              className="text-slate-400 hover:text-slate-700 cursor-pointer p-1 rounded-md hover:bg-slate-50 transition-colors flex items-center justify-center"
                            >
                              <MoreVertical size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {paginatedLoads.length === 0 && (
                <div className="text-center py-16 text-slate-400">
                  <Package size={36} className="mx-auto text-slate-300 mb-2" />
                  <p className="text-xs font-bold">No loads matching filters resolved</p>
                  <p className="text-[10px] text-slate-400 mt-1">Try resetting search query or advanced dropdowns.</p>
                </div>
              )}
            </div>

            {/* Pagination controls below table */}
            <div className="px-6 py-3 border-t border-slate-150 flex flex-col md:flex-row items-center justify-between gap-4 bg-white text-slate-600 text-xs">
              <span className="font-bold text-slate-400 text-center sm:text-left">
                Showing {Math.min((currentPage - 1) * rowsPerPage + 1, totalItems)} to {Math.min(currentPage * rowsPerPage, totalItems)} of {totalItems} loads
              </span>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button
                  id="btn-page-prev"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                  className="p-1 hover:bg-slate-100 rounded border border-slate-250 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer flex items-center justify-center bg-white"
                >
                  <ChevronLeft size={14} />
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pNum = idx + 1;
                  const isNearCurrent = Math.abs(currentPage - pNum) <= 1;
                  const isEnd = pNum === 1 || pNum === totalPages;
                  if (!isNearCurrent && !isEnd) {
                    if (pNum === 2 || pNum === totalPages - 1) return <span key={pNum} className="px-1 text-slate-400 text-[10px] font-bold">...</span>;
                    return null;
                  }

                  return (
                    <button
                      key={pNum}
                      id={`btn-page-num-${pNum}`}
                      onClick={() => setCurrentPage(pNum)}
                      className={`px-2.5 py-1 rounded text-xs font-bold border transition-colors cursor-pointer ${currentPage === pNum
                        ? 'bg-[#4f46e5] text-white border-[#4f46e5]'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                      {pNum}
                    </button>
                  );
                })}

                <button
                  id="btn-page-next"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                  className="p-1 hover:bg-slate-100 rounded border border-slate-250 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer flex items-center justify-center bg-white"
                >
                  <ChevronRight size={14} />
                </button>

                <div className="relative flex items-center ml-2 border border-slate-200 rounded-lg bg-white shadow-2xs pr-4">
                  <select
                    id="select-rows-per-page"
                    value={rowsPerPage}
                    onChange={(e) => { setRowsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                    className="pl-2.5 pr-4 py-1.5 bg-transparent text-[11px] font-bold text-slate-600 focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value={10}>10 per page</option>
                    <option value={20}>20 per page</option>
                    <option value={50}>50 per page</option>
                  </select>
                  <ChevronDown size={11} className="text-slate-400 absolute right-2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Bulk operations row at very bottom */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs bg-white">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-500">
                {selectedLoadIds.length} selected
              </span>
              <div className="relative flex items-center bg-white rounded-lg border border-slate-200 pr-5 shadow-2xs">
                <select
                  id="select-bulk-action"
                  value={bulkAction}
                  onChange={(e) => setBulkAction(e.target.value)}
                  className="pl-3 pr-6 py-1.5 bg-transparent text-xs font-bold text-slate-750 focus:outline-none appearance-none cursor-pointer min-w-[125px]"
                >
                  <option value="">Bulk Actions</option>
                  <option value="Active">Set Status: Active</option>
                  <option value="Completed">Set Status: Completed</option>
                  <option value="Cancelled">Set Status: Cancelled</option>
                </select>
                <ChevronDown size={12} className="text-slate-500 absolute right-2.5 pointer-events-none" />
              </div>
              <button
                id="btn-apply-bulk"

                onClick={handleApplyBulkAction}
                className="px-4 py-1.5 bg-[#4f46e5] hover:bg-[#4338ca] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white text-xs font-extrabold rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>

            {selectedLoadIds.length > 0 && (
              <button
                id="btn-clear-selection"
                onClick={() => setSelectedLoadIds([])}
                className="text-xs font-bold text-[#4f46e5] hover:text-[#4338ca] transition-colors cursor-pointer"
              >
                Clear Selection
              </button>
            )}
          </div>
        </div>

        {/* Right Column (Sidebar widgets, col-span-3) */}
        <div className="xl:col-span-3 space-y-5 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-1 gap-5 md:space-y-0 xl:space-y-5">

          {/* Widget 1: Load Overview */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-black text-slate-850 tracking-tight leading-none text-left">Load Overview</h3>
              <p className="text-[10px] text-slate-400 font-bold mt-1.5 uppercase tracking-wider text-left">Today, 15 July 2025</p>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#4f46e5] flex items-center justify-center">
                    <Box size={15} />
                  </div>
                  <span className="text-xs font-bold text-slate-600">Total Loads</span>
                </div>
                <span className="text-sm font-black text-slate-805">{totalOverviewCount}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Truck size={15} />
                  </div>
                  <span className="text-xs font-bold text-slate-600">Active Loads</span>
                </div>
                <span className="text-sm font-black text-slate-805">{activeOverviewCount}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <ArrowRight size={15} className="transform -rotate-45" />
                  </div>
                  <span className="text-xs font-bold text-slate-600">In Transit</span>
                </div>
                <span className="text-sm font-black text-slate-805">{inTransitCount}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                    <MapPin size={15} />
                  </div>
                  <span className="text-xs font-bold text-slate-600">At Stop</span>
                </div>
                <span className="text-sm font-black text-slate-805">{atStopCount}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                    <CheckCircle2 size={15} />
                  </div>
                  <span className="text-xs font-bold text-slate-600">Completed Today</span>
                </div>
                <span className="text-sm font-black text-slate-805">{completedTodayCount}</span>
              </div>
            </div>
          </div>

          {/* Widget 2: Status Breakdown */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-slate-850 tracking-tight leading-none text-left">Status Breakdown</h3>

            <div className="flex flex-col items-center justify-center">
              <div className="relative flex items-center justify-center">
                {/* SVG Donut Chart */}
                <svg width="130" height="130" viewBox="0 0 100 100" className="transform -rotate-90">
                  <circle cx="50" cy="50" r={r} fill="transparent" stroke="#f8fafc" strokeWidth="8" />

                  {activeOverviewCount > 0 && (
                    <circle
                      cx="50"
                      cy="50"
                      r={r}
                      fill="transparent"
                      stroke="#22c55e"
                      strokeWidth="9"
                      strokeDasharray={`${activeLen} ${circ}`}
                      strokeDashoffset={-activeOffset}
                      className="transition-all duration-300"
                    />
                  )}
                  {plannedOverviewCount > 0 && (
                    <circle
                      cx="50"
                      cy="50"
                      r={r}
                      fill="transparent"
                      stroke="#3b82f6"
                      strokeWidth="9"
                      strokeDasharray={`${plannedLen} ${circ}`}
                      strokeDashoffset={-plannedOffset}
                      className="transition-all duration-300"
                    />
                  )}
                  {draftOverviewCount > 0 && (
                    <circle
                      cx="50"
                      cy="50"
                      r={r}
                      fill="transparent"
                      stroke="#94a3b8"
                      strokeWidth="9"
                      strokeDasharray={`${draftLen} ${circ}`}
                      strokeDashoffset={-draftOffset}
                      className="transition-all duration-300"
                    />
                  )}
                  {completedOverviewCount > 0 && (
                    <circle
                      cx="50"
                      cy="50"
                      r={r}
                      fill="transparent"
                      stroke="#10b981"
                      strokeWidth="9"
                      strokeDasharray={`${completedLen} ${circ}`}
                      strokeDashoffset={-completedOffset}
                      className="transition-all duration-300"
                    />
                  )}
                  {cancelledOverviewCount > 0 && (
                    <circle
                      cx="50"
                      cy="50"
                      r={r}
                      fill="transparent"
                      stroke="#ef4444"
                      strokeWidth="9"
                      strokeDasharray={`${cancelledLen} ${circ}`}
                      strokeDashoffset={-cancelledOffset}
                      className="transition-all duration-300"
                    />
                  )}
                </svg>

                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-black text-slate-800 leading-none">{totalOverviewCount}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Total</span>
                </div>
              </div>

              {/* Legend with percentages */}
              <div className="w-full space-y-2 mt-4 text-[11px] font-bold">
                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#22c55e] rounded-full inline-block"></span>
                    <span>Active</span>
                  </div>
                  <span>{activeOverviewCount} ({activePct.toFixed(1)}%)</span>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full inline-block"></span>
                    <span>Planned</span>
                  </div>
                  <span>{plannedOverviewCount} ({plannedPct.toFixed(1)}%)</span>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#94a3b8] rounded-full inline-block"></span>
                    <span>Draft</span>
                  </div>
                  <span>{draftOverviewCount} ({draftPct.toFixed(1)}%)</span>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#10b981] rounded-full inline-block"></span>
                    <span>Completed</span>
                  </div>
                  <span>{completedOverviewCount} ({completedPct.toFixed(1)}%)</span>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#ef4444] rounded-full inline-block"></span>
                    <span>Cancelled</span>
                  </div>
                  <span>{cancelledOverviewCount} ({cancelledPct.toFixed(1)}%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Widget 3: Recent Alerts */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-855 tracking-tight leading-none text-left">Recent Alerts</h3>
              <button
                onClick={() => triggerToast("All active alerts view")}
                className="text-[10px] font-black text-[#4f46e5] hover:text-[#4338ca] transition-colors uppercase tracking-wider cursor-pointer"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {recentAlerts.map((alert, idx) => {
                let alertColor = "bg-rose-50 text-rose-500 border border-rose-100";
                if (alert.type === 'missing') alertColor = "bg-amber-50 text-amber-500 border border-amber-100";
                if (alert.type === 'break') alertColor = "bg-sky-50 text-sky-500 border border-sky-100";

                return (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center ${alertColor}`}>
                      <AlertCircle size={14} />
                    </div>
                    <div className="flex-grow text-left leading-tight text-[11px]">
                      <div className="flex items-center justify-between">
                        <span className="font-black text-slate-808">{alert.title}</span>
                        <span className="text-[10px] text-slate-400 font-semibold">{alert.time}</span>
                      </div>
                      <p className="text-slate-500 font-medium mt-0.5 leading-normal">{alert.message}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => triggerToast("All alerts log console")}
              className="w-full text-center text-xs font-bold bg-slate-50 hover:bg-slate-100 transition-colors py-2 border border-slate-200 rounded-lg text-slate-700 block shadow-2xs cursor-pointer mt-1"
            >
              View All Alerts
            </button>
          </div>

        </div>

      </div>

      {/* ===== CREATE LOAD MODAL ===== */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowCreateModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">Create New Load</h2>
                <p className="text-xs text-gray-400 mt-0.5">New loads start in the Draft queue</p>
              </div>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-700 text-xl font-bold cursor-pointer">✕</button>
            </div>
            <form onSubmit={handleCreateLoad} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Origin *</label>
                  <input
                    required
                    value={createForm.origin}
                    onChange={e => setCreateForm(p => ({ ...p, origin: e.target.value }))}
                    placeholder="e.g. Sydney Depot"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Destination *</label>
                  <input
                    required
                    value={createForm.destination}
                    onChange={e => setCreateForm(p => ({ ...p, destination: e.target.value }))}
                    placeholder="e.g. Canberra Branch"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Cargo Type *</label>
                <input
                  required
                  value={createForm.cargo}
                  onChange={e => setCreateForm(p => ({ ...p, cargo: e.target.value }))}
                  placeholder="e.g. Beverages, Electronics, Dry Goods"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Weight</label>
                  <input
                    value={createForm.weight}
                    onChange={e => setCreateForm(p => ({ ...p, weight: e.target.value }))}
                    placeholder="e.g. 6.2t"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Priority</label>
                  <select
                    value={createForm.priority}
                    onChange={e => setCreateForm(p => ({ ...p, priority: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#4f46e5] bg-white"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Assign Driver</label>
                <input
                  value={createForm.driver}
                  onChange={e => setCreateForm(p => ({ ...p, driver: e.target.value }))}
                  placeholder="Driver name (optional)"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Notes</label>
                <textarea
                  value={createForm.notes}
                  onChange={e => setCreateForm(p => ({ ...p, notes: e.target.value }))}
                  placeholder="Additional notes..."
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#4f46e5] resize-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowCreateModal(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] rounded-xl text-xs font-extrabold text-white cursor-pointer transition-colors">
                  Create Load
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===== DETAILS MODAL ===== */}
      {showDetailsModal && selectedLoad && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowDetailsModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#0B0B0B] rounded-xl text-yellow-400">
                    <Truck size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-left">
                      <h2 className="text-xl font-black text-gray-900 tracking-tight">{selectedLoad.id}</h2>
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[9px] font-black border border-blue-150 rounded uppercase tracking-wider">
                        {selectedLoad.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-0.5 uppercase font-bold text-left">
                      Customer Ref: <span className="text-gray-900 font-extrabold">{selectedLoad.id}</span>
                    </p>
                  </div>
                </div>
                <button onClick={() => setShowDetailsModal(false)} className="text-gray-400 hover:text-gray-700 text-lg font-bold cursor-pointer">✕</button>
              </div>
            </div>
            <div className="p-6 space-y-4 text-slate-700 text-xs text-left">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block">Route</span>
                  <span className="font-bold text-slate-805">{selectedLoad.route}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block">Customer</span>
                  <span className="font-bold text-slate-805">{selectedLoad.customer}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block">Driver Assigned</span>
                  <span className="font-bold text-slate-805">{selectedLoad.driver}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block">Vehicle</span>
                  <span className="font-bold text-slate-805">{selectedLoad.vehicle}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block">Pickup Time</span>
                  <span className="font-bold text-slate-850">{selectedLoad.pickupDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block">Delivery Time</span>
                  <span className="font-bold text-slate-850">{selectedLoad.deliveryDate}</span>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between gap-3">
                <button onClick={() => deleteLoad(selectedLoad.id)} className="px-4 py-2 border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-xl font-bold flex-1 cursor-pointer text-center">
                  Delete Load
                </button>
                <button onClick={() => promoteStatus(selectedLoad.id)} className="px-4 py-2 bg-[#4f46e5] text-white hover:bg-[#4338ca] rounded-xl font-extrabold flex-1 cursor-pointer text-center">
                  Promote Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold z-50 animate-fade-in" style={{ color: '#ffffff' }}>
          {toastMsg}
        </div>
      )}
    </div>
  );
};

// ===== CREATE LOAD CONSOLE =====
const CreateLoadConsole = ({ onBack, onSave }) => {
  const [specs, setSpecs] = React.useState({
    bookingCustomer: 'ABC Motors Pty Ltd',
    loadType: 'Car Carrying',
    loadReference: 'PO-12546',
    priority: 'Normal',
    loadDate: '2025-07-08'
  });

  const [stops, setStops] = React.useState([
    { id: 1, type: 'Pickup', address: '123 Smith St, Melbourne VIC 3000', contact: 'John Smith', phone: '+61 412 345 678', date: '2025-07-15', time: '08:00' },
    { id: 2, type: 'Pickup', address: '45 Industrial Rd, Geelong VIC 3220', contact: 'Mark Davis', phone: '+61 400 123 456', date: '2025-07-15', time: '10:30' },
    { id: 3, type: 'Drop', address: '456 Jones Rd, Sydney NSW 2000', contact: 'Jane Doe', phone: '+61 421 987 654', date: '2025-07-17', time: '16:00' },
    { id: 4, type: 'Drop', address: '789 Depot Rd, Brisbane QLD 4000', contact: 'Peter Brown', phone: '+61 433 221 122', date: '2025-07-18', time: '09:00' },
  ]);

  const [items, setItems] = React.useState([
    {
      id: 1,
      customer: 'ABC Motors Pty Ltd',
      pickupStop: 1,
      dropStop: 3,
      rego: '1ABC234',
      vin: 'JHMZE2H77AS000123',
      stockRef: 'STK-7990',
      make: 'Toyota',
      model: 'Hilux',
      year: '2024',
      colour: 'White',
      length: '5,325',
      width: '1,855',
      height: '1,815',
      weight: '2,050',
      type: 'Ute / Utility',
      keys: 'Yes',
      damageReport: 'Yes',
      notes: 'Any special notes about this vehicle...'
    }
  ]);

  const [photosCount, setPhotosCount] = React.useState({
    pickup: 0,
    loading: 0,
    delivery: 0
  });

  const [assignment, setAssignment] = React.useState({
    truck: 'TRK-101 | Volvo FH 540',
    trailer: 'TRL-201 | 8 Car Carrier',
    driver: 'Mike Thompson (DRV001)',
    driverNotes: ''
  });

  const [toastMsg, setToastMsg] = React.useState('');
  const [activeActionStopId, setActiveActionStopId] = React.useState(null);
  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const addStop = () => {
    const newId = stops.length > 0 ? Math.max(...stops.map(s => s.id)) + 1 : 1;
    setStops(prev => [...prev, { id: newId, type: 'Drop', address: '', contact: '', phone: '', date: '', time: '' }]);
    triggerToast("Added a new stop");
  };

  const removeStop = (id) => {
    if (stops.length <= 2) {
      triggerToast("A minimum of 2 stops is required");
      return;
    }
    setStops(prev => prev.filter(s => s.id !== id));
    triggerToast("Removed stop");
  };

  const updateStop = (id, field, value) => {
    setStops(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const addItem = () => {
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    setItems(prev => [...prev, {
      id: newId,
      customer: 'ABC Motors Pty Ltd',
      pickupStop: stops[0]?.id || 1,
      dropStop: stops[stops.length - 1]?.id || 2,
      rego: '',
      vin: '',
      stockRef: '',
      make: 'Toyota',
      model: 'Hilux',
      year: '2024',
      colour: 'White',
      length: '5,325',
      width: '1,855',
      height: '1,815',
      weight: '2,050',
      type: 'Ute / Utility',
      keys: 'Yes',
      damageReport: 'Yes',
      notes: ''
    }]);
    triggerToast("Added item " + newId);
  };

  const removeItem = (id) => {
    if (items.length <= 1) {
      triggerToast("A minimum of 1 item is required");
      return;
    }
    setItems(prev => prev.filter(i => i.id !== id));
    triggerToast("Removed item");
  };

  const updateItem = (id, field, value) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const handleRegoVinAutofill = (itemId) => {
    triggerToast("Auto-filled vehicle specifications from database!");
    setItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;
      return {
        ...item,
        make: 'Toyota',
        model: 'Hilux',
        year: '2024',
        colour: 'White',
        length: '5,325',
        width: '1,855',
        height: '1,815',
        weight: '2,050',
        type: 'Ute / Utility'
      };
    }));
  };

  const handleActivate = () => {
    if (onSave) {
      onSave({
        stops,
        items,
        specs,
        assignment,
        status: 'Active'
      });
    }
    onBack();
  };

  const handleSaveDraft = () => {
    if (onSave) {
      onSave({
        stops,
        items,
        specs,
        assignment,
        status: 'Draft'
      });
    }
    onBack();
  };

  const incrementPhoto = (type) => {
    setPhotosCount(prev => ({
      ...prev,
      [type]: prev[type] + 1
    }));
    triggerToast(`Added photo to ${type === 'pickup' ? 'Pickup' : type === 'loading' ? 'Loading' : 'Delivery'} Photos`);
  };

  return (
    <div className="-mx-4 sm:-mx-6 -mt-4 sm:-mt-6 min-h-[calc(100vh-73px)] bg-[#F8FAFC] text-left flex flex-col font-sans pb-12">
      {/* Top Header Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between mb-4 top-0 z-30 shadow-xs">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl flex items-center justify-center transition-colors cursor-pointer text-gray-700 shadow-2xs"
          >
            <ChevronLeft size={18} strokeWidth={3} />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
              <span className="text-gray-900">CREATE LOAD</span>
              <span className="text-yellow-500 italic">CONSOLE</span>
            </h1>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5 hidden sm:block">
              Operational Principle: Load → Stops → Items
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSaveDraft}
            className="px-4 py-2 sm:px-5 sm:py-2.5 border-2 border-gray-300 rounded-xl text-xs font-black text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer tracking-wider bg-white shadow-2xs"
          >
            SAVE DRAFT
          </button>
          <button
            onClick={handleActivate}
            style={{ backgroundColor: '#0B0B0B', color: '#ffffff' }}
            className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-colors cursor-pointer tracking-wider shadow-md hover:opacity-90"
          >
            <Zap size={13} className="text-yellow-400 fill-yellow-400" />
            ACTIVATE LOAD
          </button>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-6 mt-2 space-y-6">

        {/* 1. LOAD INFORMATION */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-white border-b border-gray-150 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h2 className="text-base font-bold text-gray-900 tracking-wide">Load Information</h2>
            </div>
            <div className="flex items-center gap-3 sm:hidden">
              <button
                onClick={handleSaveDraft}
                className="text-xs font-bold text-gray-500 hover:underline cursor-pointer"
              >
                Save Draft
              </button>
              <button
                onClick={handleActivate}
                className="text-xs font-bold text-yellow-600 hover:underline cursor-pointer"
              >
                Activate Load
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {/* Booking Customer */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Booking Customer (Optional)</label>
                <div className="relative">
                  <input
                    type="text"
                    value={specs.bookingCustomer}
                    onChange={e => setSpecs(prev => ({ ...prev, bookingCustomer: e.target.value }))}
                    placeholder="Search customer..."
                    className="w-full pl-3 pr-9 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white text-gray-800 font-semibold"
                  />
                  <Search size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              {/* Load Type */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Load Type / Service *</label>
                <div className="relative">
                  <select
                    value={specs.loadType}
                    onChange={e => setSpecs(prev => ({ ...prev, loadType: e.target.value }))}
                    className={`w-full pl-9 pr-8 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 bg-white appearance-none cursor-pointer font-bold transition-colors ${specs.loadType === 'Car Carrying'
                        ? 'border-blue-300 focus:ring-blue-300 text-blue-700'
                        : specs.loadType === 'General Freight'
                          ? 'border-emerald-300 focus:ring-emerald-300 text-emerald-700'
                          : 'border-red-300 focus:ring-red-300 text-red-700'
                      }`}
                  >
                    <option value="Car Carrying">Car Carrying</option>
                    <option value="General Freight">General Freight</option>
                    <option value="Dangerous Goods">Dangerous Goods</option>
                  </select>
                  <div className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${specs.loadType === 'Car Carrying' ? 'text-blue-500' : specs.loadType === 'General Freight' ? 'text-emerald-500' : 'text-red-500'
                    }`}>
                    <Truck size={14} />
                  </div>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                <span className="text-[10px] text-green-600 font-semibold mt-0.5">Fields below will change based on load type</span>
              </div>

              {/* Load Reference */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Load Reference *</label>
                <input
                  type="text"
                  value={specs.loadReference}
                  onChange={e => setSpecs(prev => ({ ...prev, loadReference: e.target.value }))}
                  placeholder="PO-12546"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white font-semibold text-gray-800"
                />
              </div>

              {/* Priority */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Priority</label>
                <div className="relative">
                  <select
                    value={specs.priority}
                    onChange={e => setSpecs(prev => ({ ...prev, priority: e.target.value }))}
                    className={`w-full pl-9 pr-8 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 bg-white appearance-none cursor-pointer font-semibold transition-colors ${specs.priority === 'Normal'
                        ? 'border-gray-200 focus:ring-gray-300 text-gray-700'
                        : specs.priority === 'Express'
                          ? 'border-amber-300 focus:ring-amber-300 text-amber-700 bg-amber-50'
                          : 'border-red-300 focus:ring-red-300 text-red-700 bg-red-50'
                      }`}
                  >
                    <option value="Normal">Normal</option>
                    <option value="Express">Express</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                  <div className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${specs.priority === 'Normal' ? 'text-gray-400' : specs.priority === 'Express' ? 'text-amber-500' : 'text-red-500'
                    }`}>
                    <Flag size={14} className={`${specs.priority === 'Normal' ? 'fill-gray-400' : specs.priority === 'Express' ? 'fill-amber-500' : 'fill-red-500'
                      }`} />
                  </div>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                {specs.priority !== 'Normal' && (
                  <span className={`text-[10px] font-bold mt-0.5 ${specs.priority === 'Express' ? 'text-amber-600' : 'text-red-600'
                    }`}>
                    {specs.priority === 'Express' ? '⚡ Express delivery requested' : '🚨 Urgent — high priority load'}
                  </span>
                )}
              </div>

              {/* Load Date */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Load Date</label>
                <input
                  type="date"
                  value={specs.loadDate}
                  onChange={e => setSpecs(prev => ({ ...prev, loadDate: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white font-semibold text-gray-800 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2. ROUTE STOPS */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-white border-b border-gray-150 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#3B82F6] text-white flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900 tracking-wide">Route Stops</h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-0.5">Add all pickup and drop-off locations</p>
              </div>
            </div>
            <button
              onClick={addStop}
              className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 transition-colors shadow-2xs cursor-pointer self-start sm:self-auto uppercase tracking-wide bg-white"
            >
              <Plus size={14} /> Add Stop
            </button>
          </div>

          <div className="p-6">
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto min-w-0">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="border-b border-gray-150 text-[10px] font-black text-gray-400 uppercase tracking-wider">
                    <th className="pb-3 w-10">#</th>
                    <th className="pb-3 w-40">Type</th>
                    <th className="pb-3">Address / Suburb</th>
                    <th className="pb-3 w-[260px]">Contact</th>
                    <th className="pb-3 w-44">Date</th>
                    <th className="pb-3 w-36">Time</th>
                    <th className="pb-3 w-16 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs text-gray-800">
                  {stops.map((stop, idx) => {
                    let badgeBg = "bg-purple-50 text-[#7C3AED] border-purple-200";
                    if (stop.type === 'Pickup') {
                      if (idx === 0) badgeBg = "bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]";
                      else badgeBg = "bg-[#F0FDF4] text-[#16A34A] border-[#BBF7D0]";
                    } else {
                      badgeBg = "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]";
                    }

                    return (
                      <tr key={stop.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-300 font-mono tracking-widest cursor-grab select-none">⋮⋮</span>
                            <span className="font-extrabold text-gray-900">{idx + 1}</span>
                          </div>
                        </td>
                        <td className="py-4 pr-3">
                          <div className={`relative flex items-center rounded-xl border px-3 py-2 text-xs font-black select-none ${badgeBg} shadow-3xs max-w-[130px]`}>
                            <MapPin size={13} className="mr-1.5 flex-shrink-0" />
                            <select
                              value={stop.type}
                              onChange={e => updateStop(stop.id, 'type', e.target.value)}
                              className="bg-transparent border-none p-0 focus:ring-0 focus:outline-none appearance-none cursor-pointer pr-4 font-black uppercase text-[10px] w-full text-inherit"
                            >
                              <option value="Pickup" className="bg-white text-slate-800 font-bold">PICKUP</option>
                              <option value="Drop" className="bg-white text-slate-800 font-bold">DROP-OFF</option>
                            </select>
                            <ChevronDown size={11} className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-80" />
                          </div>
                        </td>
                        <td className="py-4 pr-3">
                          <input
                            type="text"
                            value={stop.address}
                            onChange={e => updateStop(stop.id, 'address', e.target.value)}
                            placeholder="Address details..."
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white font-medium text-xs shadow-3xs hover:border-gray-300 transition-colors"
                          />
                        </td>
                        <td className="py-4 pr-3">
                          <div className="flex flex-col gap-0.5 pl-1.5">
                            <input
                              type="text"
                              value={stop.contact}
                              onChange={e => updateStop(stop.id, 'contact', e.target.value)}
                              placeholder="Contact Name"
                              className="w-full text-xs font-black text-gray-900 border-none p-0 focus:ring-0 focus:outline-none bg-transparent placeholder-gray-300 font-sans"
                            />
                            <input
                              type="text"
                              value={stop.phone}
                              onChange={e => updateStop(stop.id, 'phone', e.target.value)}
                              placeholder="Phone"
                              className="w-full text-[10px] font-bold text-gray-400 border-none p-0 focus:ring-0 focus:outline-none bg-transparent placeholder-gray-300 mt-0.5 font-sans"
                            />
                          </div>
                        </td>
                        <td className="py-4 pr-3">
                          <input
                            type="date"
                            value={stop.date}
                            onChange={e => updateStop(stop.id, 'date', e.target.value)}
                            className="border border-gray-200 rounded-xl px-3 py-2 bg-white shadow-3xs hover:border-gray-300 transition-colors text-xs font-bold text-gray-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 w-full max-w-[155px]"
                          />
                        </td>
                        <td className="py-4 pr-3">
                          <input
                            type="time"
                            value={stop.time}
                            onChange={e => updateStop(stop.id, 'time', e.target.value)}
                            className="border border-gray-200 rounded-xl px-3 py-2 bg-white shadow-3xs hover:border-gray-300 transition-colors text-xs font-bold text-gray-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 w-full min-w-[130px]"
                          />
                        </td>
                        <td className="py-4 text-center">
                          <div className="relative flex justify-center">
                            <button
                              onClick={() => setActiveActionStopId(activeActionStopId === stop.id ? null : stop.id)}
                              className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-50 border border-gray-200 rounded-xl transition-colors cursor-pointer shadow-3xs"
                            >
                              <MoreVertical size={14} />
                            </button>
                            {activeActionStopId === stop.id && (
                              <>
                                <div className="fixed inset-0 z-40" onClick={() => setActiveActionStopId(null)} />
                                <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 z-50 text-left animate-fade-in">
                                  <button
                                    onClick={() => {
                                      removeStop(stop.id);
                                      setActiveActionStopId(null);
                                    }}
                                    className="w-full px-3 py-2 text-xs text-red-650 hover:bg-red-50 font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                                  >
                                    <Trash2 size={12} className="text-red-500" />
                                    Delete Stop
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards View */}
            <div className="lg:hidden space-y-4">
              {stops.map((stop, idx) => {
                let badgeBg = "bg-purple-50 text-purple-700 border-purple-200";
                if (idx === 1) badgeBg = "bg-green-50 text-green-700 border-green-200";
                else if (stop.type === 'Drop') badgeBg = "bg-blue-50 text-blue-700 border-blue-200";

                return (
                  <div key={stop.id} className="border border-gray-200 rounded-xl p-4 space-y-3 relative bg-slate-50/30">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">{idx + 1}</span>
                        <select
                          value={stop.type}
                          onChange={e => updateStop(stop.id, 'type', e.target.value)}
                          className={`px-3 py-1 border border-gray-200 rounded-lg font-bold text-[10px] cursor-pointer focus:outline-none focus:ring-1 focus:ring-yellow-400 ${badgeBg}`}
                        >
                          <option value="Pickup">PICKUP</option>
                          <option value="Drop">DROP-OFF</option>
                        </select>
                      </div>
                      {stops.length > 2 && (
                        <button
                          onClick={() => removeStop(stop.id)}
                          className="p-1.5 border border-gray-200 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Address / Suburb</label>
                        <input
                          type="text"
                          value={stop.address}
                          onChange={e => updateStop(stop.id, 'address', e.target.value)}
                          placeholder="Full address details..."
                          className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Contact Name</label>
                          <input
                            type="text"
                            value={stop.contact}
                            onChange={e => updateStop(stop.id, 'contact', e.target.value)}
                            placeholder="Name"
                            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Phone</label>
                          <input
                            type="text"
                            value={stop.phone}
                            onChange={e => updateStop(stop.id, 'phone', e.target.value)}
                            placeholder="Phone number"
                            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Date</label>
                          <input
                            type="date"
                            value={stop.date}
                            onChange={e => updateStop(stop.id, 'date', e.target.value)}
                            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Time</label>
                          <input
                            type="time"
                            value={stop.time}
                            onChange={e => updateStop(stop.id, 'time', e.target.value)}
                            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-[10px] text-gray-400 font-semibold italic mt-4 text-left">
              Drag to reorder stops. Pickup stops first, then drop-off stops.
            </p>
          </div>
        </div>

        {/* 3. ITEMS & PHOTOS CONTAINER */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-white border-b border-gray-150 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#10B981] text-white flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900 tracking-wide">Items</h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-0.5">Add cars/vehicles to be transported</p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => triggerToast("Bulk import triggered")}
                className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 transition-colors shadow-2xs cursor-pointer uppercase tracking-wide bg-white"
              >
                <Upload size={14} className="rotate-180" /> Bulk Import
              </button>
              <button
                type="button"
                onClick={addItem}
                className="flex items-center gap-1.5 px-4 py-2 hover:opacity-90 text-white rounded-xl text-xs font-bold transition-colors shadow-sm cursor-pointer uppercase tracking-wide"
                style={{ backgroundColor: '#7C3AED' }}
              >
                <Plus size={14} /> Add Item
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

              {/* Left Side: Items List (Col Span 8) */}
              <div className="xl:col-span-8 space-y-6">
                {items.map((item, idx) => (
                  <div key={item.id} className="border border-gray-200 rounded-2xl overflow-hidden shadow-xs relative">
                    <div className="bg-slate-50 border-b border-gray-200 px-5 py-3.5 flex justify-between items-center">
                      <div className="flex items-center gap-2.5">
                        <span className="text-gray-300 font-mono tracking-widest cursor-grab">⋮⋮</span>
                        <div className="p-1.5 bg-purple-50 text-[#7C3AED] rounded-lg">
                          <Truck size={14} />
                        </div>
                        <span className="text-sm font-extrabold text-gray-800">Item {idx + 1}</span>
                      </div>
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>

                    <div className="p-5 space-y-4">
                      {/* Grid for parameters */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

                        {/* Customer / Owner */}
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Customer / Owner *</label>
                          <input
                            type="text"
                            value={item.customer}
                            onChange={e => updateItem(item.id, 'customer', e.target.value)}
                            placeholder="ABC Motors Pty Ltd"
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white font-semibold text-gray-850 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                          />
                        </div>

                        {/* Pickup Stop Link */}
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Pickup Stop *</label>
                          <div className="relative">
                            <select
                              value={item.pickupStop}
                              onChange={e => updateItem(item.id, 'pickupStop', Number(e.target.value))}
                              className="w-full pl-3 pr-8 py-2 border border-gray-200 rounded-xl text-xs bg-white appearance-none cursor-pointer font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                            >
                              {stops.map((s, i) => (
                                <option key={s.id} value={s.id}>Stop #{i + 1} - {s.type === 'Pickup' ? 'Pickup' : 'Drop-off'} ({s.address.slice(0, 20)}...)</option>
                              ))}
                            </select>
                            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Drop-off Stop Link */}
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Drop-off Stop *</label>
                          <div className="relative">
                            <select
                              value={item.dropStop}
                              onChange={e => updateItem(item.id, 'dropStop', Number(e.target.value))}
                              className="w-full pl-3 pr-8 py-2 border border-gray-200 rounded-xl text-xs bg-white appearance-none cursor-pointer font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                            >
                              {stops.map((s, i) => (
                                <option key={s.id} value={s.id}>Stop #{i + 1} - {s.type === 'Pickup' ? 'Pickup' : 'Drop-off'} ({s.address.slice(0, 20)}...)</option>
                              ))}
                            </select>
                            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Rego */}
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Rego *</label>
                          <div className="relative">
                            <input
                              type="text"
                              value={item.rego}
                              onChange={e => updateItem(item.id, 'rego', e.target.value)}
                              placeholder="1ABC234"
                              className="w-full pl-3 pr-9 py-2 border border-gray-200 rounded-xl text-xs bg-white font-semibold text-gray-850 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                            />
                            <button
                              type="button"
                              onClick={() => handleRegoVinAutofill(item.id)}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-md text-slate-500 transition-colors cursor-pointer"
                              title="Database Autofill Search"
                            >
                              <Search size={14} />
                            </button>
                          </div>
                        </div>

                        {/* VIN */}
                        <div className="flex flex-col gap-1 font-mono">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide font-sans">VIN / Chassis Number *</label>
                          <div className="relative">
                            <input
                              type="text"
                              value={item.vin}
                              onChange={e => updateItem(item.id, 'vin', e.target.value)}
                              placeholder="JHMZE2H77AS000123"
                              className="w-full pl-3 pr-9 py-2 border border-gray-200 rounded-xl text-xs bg-white font-semibold text-gray-850 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                            />
                            <button
                              type="button"
                              onClick={() => handleRegoVinAutofill(item.id)}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-md text-slate-500 transition-colors cursor-pointer"
                              title="Database Autofill Search"
                            >
                              <Search size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Stock / Ref No. */}
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Stock / Ref No.</label>
                          <input
                            type="text"
                            value={item.stockRef}
                            onChange={e => updateItem(item.id, 'stockRef', e.target.value)}
                            placeholder="STK-7990"
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white text-gray-850 font-semibold focus:outline-none focus:ring-1 focus:ring-yellow-400"
                          />
                        </div>

                        {/* Make */}
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Make</label>
                          <div className="relative">
                            <select
                              value={item.make}
                              onChange={e => updateItem(item.id, 'make', e.target.value)}
                              className="w-full pl-3 pr-8 py-2 border border-gray-200 rounded-xl text-xs bg-white appearance-none cursor-pointer text-gray-800 focus:outline-none focus:ring-1 focus:ring-yellow-400 font-semibold"
                            >
                              <option value="Toyota">Toyota</option>
                              <option value="Ford">Ford</option>
                              <option value="Holden">Holden</option>
                              <option value="Tesla">Tesla</option>
                            </select>
                            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Model */}
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Model</label>
                          <div className="relative">
                            <select
                              value={item.model}
                              onChange={e => updateItem(item.id, 'model', e.target.value)}
                              className="w-full pl-3 pr-8 py-2 border border-gray-200 rounded-xl text-xs bg-white appearance-none cursor-pointer text-gray-800 focus:outline-none focus:ring-1 focus:ring-yellow-400 font-semibold"
                            >
                              <option value="Hilux">Hilux</option>
                              <option value="Ranger">Ranger</option>
                              <option value="Camry">Camry</option>
                              <option value="Model Y">Model Y</option>
                            </select>
                            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Year */}
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Year</label>
                          <div className="relative">
                            <select
                              value={item.year}
                              onChange={e => updateItem(item.id, 'year', e.target.value)}
                              className="w-full pl-3 pr-8 py-2 border border-gray-200 rounded-xl text-xs bg-white appearance-none cursor-pointer text-gray-800 focus:outline-none focus:ring-1 focus:ring-yellow-400 font-semibold"
                            >
                              <option value="2025">2025</option>
                              <option value="2024">2024</option>
                              <option value="2023">2023</option>
                              <option value="2022">2022</option>
                            </select>
                            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Colour */}
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Colour</label>
                          <div className="relative">
                            <select
                              value={item.colour}
                              onChange={e => updateItem(item.id, 'colour', e.target.value)}
                              className="w-full pl-3 pr-8 py-2 border border-gray-200 rounded-xl text-xs bg-white appearance-none cursor-pointer text-gray-800 focus:outline-none focus:ring-1 focus:ring-yellow-400 font-semibold"
                            >
                              <option value="White">White</option>
                              <option value="Black">Black</option>
                              <option value="Silver">Silver</option>
                              <option value="Blue">Blue</option>
                            </select>
                            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      {/* Autofill Blue Notice Banner */}
                      <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-3 flex items-start gap-2.5 text-xs text-blue-700 font-semibold text-left">
                        <Info size={15} className="text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>Vehicle details auto-filled from Rego/VIN. Please verify and edit if needed.</span>
                      </div>

                      {/* Dimensions Grid Block */}
                      <div className="bg-slate-50/50 rounded-xl border border-gray-200 overflow-hidden text-xs">
                        <div className="grid grid-cols-2 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-gray-200">

                          <div className="p-3 text-center flex flex-col gap-1">
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Length (mm)</span>
                            <input
                              type="text"
                              value={item.length}
                              onChange={e => updateItem(item.id, 'length', e.target.value)}
                              className="w-full text-center bg-transparent border-none p-0 focus:ring-0 focus:outline-none font-bold text-gray-800"
                            />
                          </div>

                          <div className="p-3 text-center flex flex-col gap-1">
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Width (mm)</span>
                            <input
                              type="text"
                              value={item.width}
                              onChange={e => updateItem(item.id, 'width', e.target.value)}
                              className="w-full text-center bg-transparent border-none p-0 focus:ring-0 focus:outline-none font-bold text-gray-800"
                            />
                          </div>

                          <div className="p-3 text-center flex flex-col gap-1">
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Height (mm)</span>
                            <input
                              type="text"
                              value={item.height}
                              onChange={e => updateItem(item.id, 'height', e.target.value)}
                              className="w-full text-center bg-transparent border-none p-0 focus:ring-0 focus:outline-none font-bold text-gray-800"
                            />
                          </div>

                          <div className="p-3 text-center flex flex-col gap-1">
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Weight (kg)</span>
                            <input
                              type="text"
                              value={item.weight}
                              onChange={e => updateItem(item.id, 'weight', e.target.value)}
                              className="w-full text-center bg-transparent border-none p-0 focus:ring-0 focus:outline-none font-bold text-gray-800"
                            />
                          </div>

                          <div className="p-3 text-center flex flex-col gap-1 col-span-2 md:col-span-1">
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Vehicle Type</span>
                            <input
                              type="text"
                              value={item.type}
                              onChange={e => updateItem(item.id, 'type', e.target.value)}
                              className="w-full text-center bg-transparent border-none p-0 focus:ring-0 focus:outline-none font-bold text-gray-850"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Keys / Damage Report / Additional Notes */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Keys</label>
                          <div className="relative">
                            <select
                              value={item.keys}
                              onChange={e => updateItem(item.id, 'keys', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white text-green-600 font-extrabold appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-yellow-400"
                            >
                              <option value="Yes">Yes</option>
                              <option value="No">No</option>
                            </select>
                            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Damage Report Required</label>
                          <div className="relative">
                            <select
                              value={item.damageReport}
                              onChange={e => updateItem(item.id, 'damageReport', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white text-green-600 font-extrabold appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-yellow-400"
                            >
                              <option value="Yes">Yes</option>
                              <option value="No">No</option>
                            </select>
                            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-wide">Additional Notes</label>
                          <input
                            type="text"
                            value={item.notes}
                            onChange={e => updateItem(item.id, 'notes', e.target.value)}
                            placeholder="Any special notes about this vehicle..."
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-yellow-400 font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addItem}
                  className="w-full py-3 border-2 border-dashed border-gray-300 hover:border-[#7C3AED] hover:bg-purple-50/10 text-[#7C3AED] rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Plus size={15} /> Add Another Item
                </button>
              </div>

              {/* Right Side: Photos & Checklist Panel (Col Span 4) */}
              <div className="xl:col-span-4 bg-white border border-[#FDBA74] rounded-2xl p-5 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-[#FFF7ED] text-[#C2410C] rounded-lg">
                      <Camera size={14} />
                    </span>
                    <h3 className="text-xs font-black text-[#C2410C] uppercase tracking-wider">Proof Photos (Mandatory)</h3>
                  </div>
                  <Info size={14} className="text-slate-400" />
                </div>
                <p className="text-[11px] text-gray-500 text-left font-semibold leading-relaxed">
                  Drivers must take photos at the two stages below.
                </p>

                <div className="space-y-3 pt-1">
                  {/* Photo Section 1 */}
                  <div className="border border-purple-100 rounded-xl p-4 bg-purple-50/30 flex items-center justify-between gap-3 text-left">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#7C3AED]">
                        <Camera size={12} />
                        <span>Pickup Photos (Before Loading)</span>
                      </div>
                      <ul className="list-disc pl-3 text-[10px] text-slate-500 space-y-0.5">
                        <li>Record condition before transport</li>
                        <li>Capture any existing damage</li>
                      </ul>
                    </div>
                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => incrementPhoto('pickup')}
                        className="px-3 py-1.5 bg-white border border-purple-200 hover:bg-purple-50 text-[#7C3AED] rounded-lg text-[10px] font-black transition-colors cursor-pointer shadow-2xs"
                      >
                        + Add Photos
                      </button>
                      <span className="text-[9px] text-gray-400 font-semibold">{photosCount.pickup} files</span>
                    </div>
                  </div>

                  {/* Photo Section 2 */}
                  <div className="border border-blue-100 rounded-xl p-4 bg-blue-50/30 flex items-center justify-between gap-3 text-left">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-600">
                        <Truck size={12} />
                        <span>Loading Photos (CoR)</span>
                      </div>
                      <ul className="list-disc pl-3 text-[10px] text-slate-500 space-y-0.5">
                        <li>Confirm vehicle loaded correctly</li>
                        <li>Confirm all restraints / straps</li>
                      </ul>
                    </div>
                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => incrementPhoto('loading')}
                        className="px-3 py-1.5 bg-white border border-blue-200 hover:bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black transition-colors cursor-pointer shadow-2xs"
                      >
                        + Add Photos
                      </button>
                      <span className="text-[9px] text-gray-400 font-semibold">{photosCount.loading} files</span>
                    </div>
                  </div>

                  {/* Photo Section 3 */}
                  <div className="border border-green-150 rounded-xl p-4 bg-emerald-50/20 flex items-center justify-between gap-3 text-left">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-650">
                        <CheckCircle2 size={12} />
                        <span>Delivery Photos (After Delivery)</span>
                      </div>
                      <ul className="list-disc pl-3 text-[10px] text-slate-500 space-y-0.5">
                        <li>Record final condition after unloading</li>
                        <li>Proof of delivery before handover</li>
                      </ul>
                    </div>
                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => incrementPhoto('delivery')}
                        className="px-3 py-1.5 bg-white border border-green-200 hover:bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black transition-colors cursor-pointer shadow-2xs"
                      >
                        + Add Photos
                      </button>
                      <span className="text-[9px] text-gray-400 font-semibold">{photosCount.delivery} files</span>
                    </div>
                  </div>
                </div>

                {/* CoR Yellow Warning block */}
                <div className="bg-[#FFFBEB] border border-[#FCD34D]/60 rounded-xl p-3.5 text-[10px] text-[#92400E] leading-relaxed font-semibold text-left flex items-start gap-2">
                  <span className="text-emerald-600 text-sm mt-0.5 flex-shrink-0">✔</span>
                  <span>
                    All photos are timestamped and GPS-stamped as part of the Chain of Responsibility (CoR). Photos are mandatory unless disabled by company settings.
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* 4. ASSIGN TRUCK & DRIVER */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-8">
          <div className="bg-white border-b border-gray-150 px-6 py-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EA580C] text-white flex items-center justify-center font-bold text-sm">
              4
            </div>
            <h2 className="text-base font-bold text-gray-900 tracking-wide">Assign Truck & Driver</h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

              {/* Truck Dropdown */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Truck *</label>
                <div className="relative">
                  <select
                    value={assignment.truck}
                    onChange={e => setAssignment(prev => ({ ...prev, truck: e.target.value }))}
                    className="w-full pl-9 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white appearance-none cursor-pointer font-semibold text-gray-800"
                  >
                    <option value="TRK-101 | Volvo FH 540">TRK-101 | Volvo FH 540</option>
                    <option value="TRK-205 | Kenworth T610">TRK-205 | Kenworth T610</option>
                    <option value="TRK-310 | Scania R500">TRK-310 | Scania R500</option>
                  </select>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <Truck size={14} />
                  </div>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Trailer Dropdown */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Trailer (Optional)</label>
                <div className="relative">
                  <select
                    value={assignment.trailer}
                    onChange={e => setAssignment(prev => ({ ...prev, trailer: e.target.value }))}
                    className="w-full pl-9 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white appearance-none cursor-pointer font-semibold text-gray-800"
                  >
                    <option value="TRL-201 | 8 Car Carrier">TRL-201 | 8 Car Carrier</option>
                    <option value="TRL-44 | Flatbed Flat">TRL-44 | Flatbed Flat</option>
                    <option value="None">None</option>
                  </select>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <Truck size={14} />
                  </div>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Driver Dropdown */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Driver *</label>
                <div className="relative flex items-center">
                  <select
                    value={assignment.driver}
                    onChange={e => setAssignment(prev => ({ ...prev, driver: e.target.value }))}
                    className="w-full pl-9 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white appearance-none cursor-pointer font-semibold text-gray-855"
                  >
                    <option value="Mike Thompson (DRV001)">Mike Thompson (DRV001)</option>
                    <option value="John Smith (DRV002)">John Smith (DRV002)</option>
                    <option value="David Wilson (DRV003)">David Wilson (DRV003)</option>
                  </select>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full overflow-hidden pointer-events-none bg-slate-100 flex items-center justify-center text-[9px] text-[#7C3AED] border border-[#7C3AED]/20 font-bold">
                    MT
                  </div>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Load Notes (Driver View) */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Load Notes (Driver View)</label>
                <input
                  type="text"
                  value={assignment.driverNotes}
                  onChange={e => setAssignment(prev => ({ ...prev, driverNotes: e.target.value }))}
                  placeholder="Notes visible to driver..."
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white text-gray-800"
                />
              </div>

            </div>
          </div>
        </div>

      </div>

      {toastMsg && (
        <div className="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold z-[200] animate-fade-in flex items-center gap-2 border border-slate-700" style={{ color: '#ffffff' }}>
          <Check className="text-emerald-400 w-4 h-4" />
          {toastMsg}
        </div>
      )}
    </div>
  );
};

// ===== VEHICLES & FLEET DASHBOARD VIEW =====
const VehiclesDashboardView = () => {
  const [vehicles, setVehicles] = React.useState([
    { id: 'TRK-102', reg: 'XQG-984', branch: 'SYDNEY', driver: 'Jack Taylor', driverImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60', type: 'HEAVY TRUCK', payload: 'PAYLOAD: 20T', status: 'ACTIVE', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=60' },
    { id: 'VAN-08', reg: 'BZX-441', branch: 'MELBOURNE', driver: 'Oliver Brown', driverImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60', type: 'DELIVERY VAN', payload: 'PAYLOAD: 2.5T', status: 'MAINTENANCE', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=60' },
    { id: 'TRL-44', reg: 'T-9921', branch: 'BRISBANE', driver: 'Noah Williams', driverImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60', type: 'TRAILER FLATBED', payload: 'PAYLOAD: 40T', status: 'ACTIVE', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=60' },
    { id: 'TRK-09', reg: 'XYY-112', branch: 'SYDNEY', driver: 'Liam Smith', driverImg: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=60', type: 'HEAVY TRUCK', payload: 'PAYLOAD: 20T', status: 'INBOUND', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=60' },
  ]);

  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('ALL');
  const [sortBy, setSortBy] = React.useState('id');
  const [viewMode, setViewMode] = React.useState('list'); // 'list' | 'grid'

  // Add/Edit Modals state
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [managingVehicle, setManagingVehicle] = React.useState(null);
  const [newVehicle, setNewVehicle] = React.useState({
    id: '', reg: '', branch: 'SYDNEY', driver: '', type: 'HEAVY TRUCK', payload: 'PAYLOAD: 20T', status: 'ACTIVE'
  });

  const handleAddVehicle = (e) => {
    e.preventDefault();
    if (!newVehicle.id || !newVehicle.reg) return;

    const randomAvatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60',
    ];

    const randomTrucks = [
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=60'
    ];

    const entry = {
      ...newVehicle,
      id: newVehicle.id.toUpperCase(),
      reg: newVehicle.reg.toUpperCase(),
      driver: newVehicle.driver || 'Unassigned Driver',
      driverImg: randomAvatars[Math.floor(Math.random() * randomAvatars.length)],
      img: randomTrucks[Math.floor(Math.random() * randomTrucks.length)]
    };

    setVehicles(prev => [entry, ...prev]);
    setShowAddModal(false);
    setNewVehicle({ id: '', reg: '', branch: 'SYDNEY', driver: '', type: 'HEAVY TRUCK', payload: 'PAYLOAD: 20T', status: 'ACTIVE' });
  };

  const deleteVehicle = (id) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
  };

  const filteredVehicles = vehicles.filter(v => {
    const matchesSearch = v.id.toLowerCase().includes(search.toLowerCase()) ||
      v.reg.toLowerCase().includes(search.toLowerCase()) ||
      v.branch.toLowerCase().includes(search.toLowerCase()) ||
      v.driver.toLowerCase().includes(search.toLowerCase());

    if (statusFilter === 'ALL') return matchesSearch;
    return matchesSearch && v.status === statusFilter;
  });

  if (managingVehicle) {
    return (
      <div className="p-2 sm:p-6 text-left animate-in fade-in duration-200 bg-[#F9FAFB] min-h-screen">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => setManagingVehicle(null)} className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors shadow-xs cursor-pointer">
              <ArrowLeft size={18} />
            </button>
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-0.5">Fleet Asset / {managingVehicle.id}</p>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-gray-900 tracking-tight">Kenworth T610</h1>
                <p className="text-sm font-semibold text-gray-400 ml-1">{managingVehicle.reg} · 2023</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-4 py-1.5 bg-green-50 text-green-600 rounded-xl text-xs font-bold border border-green-100 flex items-center gap-1.5 shadow-sm">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              Active
            </span>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-[#121824] hover:bg-black text-white rounded-xl text-sm font-bold transition-all shadow-md cursor-pointer">
              <Edit size={16} /> Edit
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="bg-[#0B0F17] rounded-3xl p-6 relative aspect-video flex items-start overflow-hidden shadow-xl border border-gray-800">
              {managingVehicle.img && <img src={managingVehicle.img} alt="Vehicle" className="absolute inset-0 w-full h-full object-cover opacity-60" />}
              <div className="absolute top-6 left-6 z-10 bg-black/40 p-2 rounded-xl backdrop-blur-md">
                <p className="text-orange-500 text-[10px] font-black uppercase tracking-widest mb-0.5">VIN</p>
                <p className="text-white text-sm font-bold tracking-wider">1XKDP4TXBEJ123456</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {[1, 2, 3, 4].map(num => (
                <div key={num} className={`w-16 h-12 rounded-lg overflow-hidden border-2 cursor-pointer ${num === 2 ? 'border-yellow-400' : 'border-gray-200'}`}>
                  {num === 2 && managingVehicle.img ? <img src={managingVehicle.img} alt="Thumb" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300"><ImageIcon size={16} /></div>}
                </div>
              ))}
              <div className="w-16 h-12 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
                <Plus size={16} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-[#121824] rounded-2xl p-5 text-white flex flex-col justify-between shadow-lg border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs text-gray-400 font-bold tracking-wide">Current Driver</p>
                <button className="bg-yellow-400 text-black text-[10px] font-black px-3 py-1 rounded-lg hover:bg-yellow-500 transition-colors cursor-pointer">Change Driver</button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={managingVehicle.driverImg} alt="Driver" className="w-12 h-12 rounded-full border-2 border-gray-700 object-cover" />
                  <div>
                    <p className="font-bold text-sm">{managingVehicle.driver}</p>
                    <p className="text-[10px] text-gray-400 font-semibold mt-0.5">DRV-102 • On Shift</p>
                  </div>
                </div>
                <button className="text-xs text-gray-400 hover:text-white transition-colors flex items-center gap-1 font-semibold cursor-pointer">
                  View <ArrowRight size={12} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-gray-400 mb-2">
                  <Gauge size={14} />
                  <span className="text-[10px] font-black uppercase tracking-wider">ODOMETER</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-black text-gray-900">184,220</h3>
                  <span className="text-xs font-bold text-gray-400">km</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-gray-400 mb-2">
                  <Activity size={14} />
                  <span className="text-[10px] font-black uppercase tracking-wider">AVG EFFICIENCY</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-black text-gray-900">18.4</h3>
                  <span className="text-xs font-bold text-gray-400">L/100km</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-gray-400 mb-2">
                  <Droplet size={14} />
                  <span className="text-[10px] font-black uppercase tracking-wider">FUEL LEVEL</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-black text-gray-900">68</h3>
                  <span className="text-xs font-bold text-gray-400">%</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-gray-400 mb-2">
                  <Clock size={14} />
                  <span className="text-[10px] font-black uppercase tracking-wider">ENGINE HOURS</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-black text-gray-900">4,120</h3>
                  <span className="text-xs font-bold text-gray-400">hrs</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b border-gray-50 flex items-center gap-3">
                <div className="p-2 bg-gray-50 rounded-xl text-gray-400"><MapPin size={16} /></div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">HOME DEPOT</p>
                  <p className="text-sm font-bold text-gray-900">Sydney Central Depot</p>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-50 rounded-xl text-gray-400"><Clock size={16} /></div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">NEXT SERVICE</p>
                    <p className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                      In 4,500 km <span className="text-gray-400 font-semibold">(~188,720 km)</span>
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-green-600">On Track</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-2">
          <div className="flex items-center gap-6 px-4 py-3 border-b border-gray-100">
            <button className="text-xs font-black text-gray-900 border-b-2 border-black pb-3 uppercase tracking-wider cursor-pointer">OVERVIEW</button>
            <button className="text-xs font-bold text-gray-400 pb-3 hover:text-gray-600 transition-colors uppercase tracking-wider cursor-pointer">SPECS</button>
            <button className="text-xs font-bold text-gray-400 pb-3 hover:text-gray-600 transition-colors uppercase tracking-wider cursor-pointer">MAINTENANCE</button>
            <button className="text-xs font-bold text-gray-400 pb-3 hover:text-gray-600 transition-colors uppercase tracking-wider cursor-pointer">LOGS</button>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Settings size={14} className="text-gray-400" />
                  <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">SPECIFICATIONS</h3>
                </div>
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500 font-medium">Make</span><span className="font-bold text-gray-900">Kenworth</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500 font-medium">Model</span><span className="font-bold text-gray-900">T610</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500 font-medium">Year</span><span className="font-bold text-gray-900">2023</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500 font-medium">Engine</span><span className="font-bold text-gray-900">PACCAR MX-13</span></div>
                  <div className="flex justify-between pb-2"><span className="text-gray-500 font-medium">Transmission</span><span className="font-bold text-gray-900">Eaton Fuller</span></div>
                  <div className="flex justify-between pb-2"><span className="text-gray-500 font-medium">VIN</span><span className="font-bold text-gray-900">1XKDP4TXBEJ123456</span></div>
                </div>
              </div>

              <div className="border border-gray-100 rounded-xl p-5 shadow-xs bg-white">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Package size={14} className="text-gray-400" />
                    <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">Active Load</h3>
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded text-[10px]">In Transit</span>
                </div>
                <div className="flex items-center gap-2 mb-3 text-sm font-bold text-gray-900">
                  <MapPin size={14} className="text-gray-400" />
                  Sydney Port <ArrowRight size={14} className="text-gray-300" /> Blacktown DC
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                    <span>Route progress</span>
                    <span className="text-green-600">65%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <List size={14} className="text-gray-400" />
                  <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">NOTES</h3>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <p className="text-sm text-gray-600 font-medium">Vehicle primarily used for long-haul routes. No smoking in cabin.</p>
                </div>
              </div>

            </div>

            <div>
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">RECENT ACTIVITY</h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-gray-200 before:via-gray-200 before:to-transparent">

                <div className="relative flex items-start gap-4">
                  <div className="absolute left-0 w-4 h-4 rounded-full border-[3px] border-white bg-gray-300 shadow-sm z-10 mt-1"></div>
                  <div className="pl-8">
                    <h4 className="text-sm font-bold text-gray-900">Telematics Pulse</h4>
                    <p className="text-xs text-gray-400 mt-0.5 font-medium">Today 14:20 - Optimal</p>
                  </div>
                </div>

                <div className="relative flex items-start gap-4">
                  <div className="absolute left-0 w-4 h-4 rounded-full border-[3px] border-white bg-gray-300 shadow-sm z-10 mt-1"></div>
                  <div className="pl-8">
                    <h4 className="text-sm font-bold text-gray-900">Refueled</h4>
                    <p className="text-xs text-gray-400 mt-0.5 font-medium">Yesterday - 240L Added</p>
                  </div>
                </div>

                <div className="relative flex items-start gap-4">
                  <div className="absolute left-0 w-4 h-4 rounded-full border-[3px] border-white bg-gray-300 shadow-sm z-10 mt-1"></div>
                  <div className="pl-8">
                    <h4 className="text-sm font-bold text-gray-900">Driver Swap</h4>
                    <p className="text-xs text-gray-400 mt-0.5 font-medium">Oct 24 - Mitchell AM</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showAddModal) {
    return (
      <form onSubmit={handleAddVehicle} className="p-2 sm:p-6 text-left animate-in fade-in duration-200">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-6">
          <div className="flex items-center">
            <button type="button" onClick={() => setShowAddModal(false)} className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 mr-4 cursor-pointer shadow-xs transition-colors">
              <ArrowLeft size={18} />
            </button>
            <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Add Vehicle</h2>
              <p className="text-sm text-gray-500 mt-0.5 font-medium">Register a new truck, trailer or van to the global fleet.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs">
              Cancel
            </button>
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs">
              <Save size={16} strokeWidth={2.5} /> Save Vehicle
            </button>
          </div>
        </div>

        {/* Plan Limit Alert */}
        <div className="bg-red-50 border border-red-100/60 rounded-xl p-4 flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100/50 text-red-500 rounded-lg"><ShieldAlert size={20} /></div>
            <div>
              <h4 className="text-sm font-bold text-red-900">Plan Limit Reached (10/10)</h4>
              <p className="text-xs text-red-700 font-bold mt-0.5">Your 'Starter Fleet' plan does not allow more vehicles. Additional assets will not be saved.</p>
            </div>
          </div>
          <button type="button" className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-xs font-bold tracking-wider uppercase transition-colors shadow-sm cursor-pointer">
            UPGRADE PLAN
          </button>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left Column (2 spans) */}
          <div className="lg:col-span-2 space-y-6">

            {/* Vehicle Identification */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <TruckIcon className="w-5 h-5 text-yellow-500" />
                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">VEHICLE IDENTIFICATION</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">REG / NUMBER PLATE</label>
                  <input required type="text" placeholder="e.g. XQG-984" value={newVehicle.reg} onChange={e => setNewVehicle(p => ({ ...p, reg: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">VEHICLE CATEGORY</label>
                  <select value={newVehicle.type} onChange={e => setNewVehicle(p => ({ ...p, type: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-bold bg-white focus:outline-none cursor-pointer">
                    <option value="HEAVY TRUCK">Heavy Truck (Semi)</option>
                    <option value="DELIVERY VAN">Delivery Van</option>
                    <option value="TRAILER FLATBED">Trailer Flatbed</option>
                  </select>
                </div>
              </div>
              <div className="mb-5">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">VIN / CHASSIS NUMBER</label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input required type="text" placeholder="17-digit identification" value={newVehicle.id} onChange={e => setNewVehicle(p => ({ ...p, id: e.target.value }))} className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm font-mono font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">MAKE & MODEL</label>
                  <input type="text" placeholder="e.g. Kenworth T610" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">YEAR OF MANUFACTURE</label>
                  <input type="text" placeholder="2024" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
              </div>
            </div>

            {/* Specs & Metrics */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <Settings className="w-5 h-5 text-gray-400" />
                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">SPECS & METRICS</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">PAYLOAD CAPACITY (TONNES)</label>
                  <input type="text" placeholder="e.g. 22" value={newVehicle.payload} onChange={e => setNewVehicle(p => ({ ...p, payload: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">INITIAL ODOMETER (KM)</label>
                  <div className="relative">
                    <Gauge className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                    <input type="text" placeholder="12500" className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">FUEL TYPE / POWERTRAIN</label>
                <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-bold bg-white focus:outline-none cursor-pointer">
                  <option value="Diesel Engine">Diesel Engine</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">

            {/* Vehicle Photo & Notes */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs">
              <h3 className="text-[10px] font-black text-gray-800 uppercase tracking-widest text-center mb-4">VEHICLE PHOTO</h3>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-50 transition-colors mb-6">
                <div className="p-3 bg-gray-50 rounded-xl mb-3 border border-gray-100">
                  <ImageIcon className="w-6 h-6 text-gray-400" />
                </div>
                <p className="text-sm font-bold text-gray-700">Upload Asset Photo</p>
                <p className="text-[10px] text-gray-400 font-bold tracking-wide uppercase mt-1">JPEG, PNG up to 5MB</p>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">ADDITIONAL NOTES</label>
                <textarea rows="4" placeholder="Special requirements or history..." className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"></textarea>
              </div>
            </div>

            {/* Initial Status Setup */}
            <div className="bg-[#121824] rounded-2xl p-6 shadow-lg border border-gray-800/50">
              <div className="flex items-center gap-2 mb-6">
                <TruckIcon className="w-4 h-4 text-gray-400" />
                <h3 className="text-xs font-black text-white uppercase tracking-widest">INITIAL STATUS SETUP</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5">INITIAL STATUS</label>
                  <select value={newVehicle.status} onChange={e => setNewVehicle(p => ({ ...p, status: e.target.value }))} className="w-full px-4 py-3 border border-gray-700 bg-gray-800/50 rounded-xl text-sm font-bold text-white focus:outline-none focus:border-yellow-400 cursor-pointer">
                    <option value="ACTIVE">Active / Available</option>
                    <option value="MAINTENANCE">Maintenance</option>
                    <option value="INBOUND">Inbound</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <MapPin className="w-3 h-3 text-gray-500" />
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest">DEFAULT DEPOT</label>
                  </div>
                  <select value={newVehicle.branch} onChange={e => setNewVehicle(p => ({ ...p, branch: e.target.value }))} className="w-full px-4 py-3 border border-gray-700 bg-gray-800/50 rounded-xl text-sm font-bold text-white focus:outline-none focus:border-yellow-400 cursor-pointer">
                    <option value="SYDNEY">Sydney Central Depot</option>
                    <option value="MELBOURNE">Melbourne Depot</option>
                    <option value="BRISBANE">Brisbane Port Branch</option>
                    <option value="PERTH">Perth Hub</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

        </div>
      </form>
    );
  }

  return (
    <div className="p-2 sm:p-6 text-left">
      {/* Header section */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gray-100 rounded-xl text-gray-800">
            <Truck size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Vehicles & Fleet</h1>
            <p className="text-gray-500 text-sm mt-0.5">Manage trucks, vans, and trailers across all branches.</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-extrabold py-2.5 px-5 rounded-xl transition-colors flex items-center gap-2 text-sm cursor-pointer"
        >
          <Plus size={16} strokeWidth={2.5} />
          Add Vehicle
        </button>
      </div>

      {/* KPI Cards section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        {/* Fleet Usage */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-28 hover:border-yellow-400 hover:shadow-md cursor-pointer transition-all duration-200 shadow-sm">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Fleet Usage</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">84%</h3>
          </div>
          <div className="p-3 rounded-xl bg-blue-50 text-blue-500">
            <Activity size={20} />
          </div>
        </div>

        {/* Needs Maintenance */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-28 hover:border-yellow-400 hover:shadow-md cursor-pointer transition-all duration-200 shadow-sm">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Needs Maintenance</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">08 Trucks</h3>
          </div>
          <div className="p-3 rounded-xl bg-red-50 text-red-500">
            <Wrench size={20} />
          </div>
        </div>

        {/* Safety Check */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-28 hover:border-yellow-400 hover:shadow-md cursor-pointer transition-all duration-200 shadow-sm">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Safety Check</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">100%</h3>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-500">
            <Shield size={20} />
          </div>
        </div>

        {/* Fuel Cost */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-28 hover:border-yellow-400 hover:shadow-md cursor-pointer transition-all duration-200 shadow-sm">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Fuel Cost</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">$1.42/km</h3>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 text-amber-500">
            <Droplet size={20} />
          </div>
        </div>
      </div>

      {/* Filters row */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input
              type="text"
              placeholder="Search Reg, ID or Branch..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs w-full focus:outline-none focus:ring-1 focus:ring-yellow-400"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <div className="flex border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 cursor-pointer ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-400'}`}
              >
                <List size={16} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 cursor-pointer ${viewMode === 'grid' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-400'}`}
              >
                <Grid size={16} />
              </button>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-white cursor-pointer focus:outline-none"
            >
              <option value="ALL">Filter Status</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="MAINTENANCE">MAINTENANCE</option>
              <option value="INBOUND">INBOUND</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-white cursor-pointer focus:outline-none"
            >
              <option value="id">SORT BY: ID</option>
              <option value="branch">SORT BY: BRANCH</option>
              <option value="status">SORT BY: STATUS</option>
            </select>
          </div>
        </div>

        {/* View content layout */}
        {filteredVehicles.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm font-medium">No vehicles found.</div>
        ) : viewMode === 'list' ? (
          <div className="overflow-x-auto min-w-0 mt-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <th className="py-3 pl-3 w-10 font-normal"><input type="checkbox" className="rounded border-gray-300" /></th>
                  <th className="py-3 px-4 font-medium">Vehicle Details</th>
                  <th className="py-3 px-4 font-medium">Branch</th>
                  <th className="py-3 px-4 font-medium">Assigned Driver</th>
                  <th className="py-3 px-4 font-medium">Type</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredVehicles.map(v => (
                  <tr key={v.id} className="text-xs hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 pl-3"><input type="checkbox" className="rounded border-gray-300" /></td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img src={v.img} alt={v.id} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                        <div>
                          <div className="text-sm font-medium text-gray-900 block">{v.id}</div>
                          <span className="text-[10px] text-gray-400 font-normal mt-0.5 block">{v.reg}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium text-gray-600 tracking-wide uppercase">{v.branch}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <img src={v.driverImg} alt={v.driver} className="w-6 h-6 rounded-full object-cover border border-gray-100" />
                        <span className="font-medium text-gray-600">{v.driver}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="block text-gray-900 uppercase font-medium">{v.type}</div>
                      <span className="text-[9px] text-gray-400 block mt-0.5 font-normal">{v.payload}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2.5 py-1 text-[10px] font-medium rounded-lg tracking-wider border ${v.status === 'ACTIVE'
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                        : v.status === 'MAINTENANCE'
                          ? 'bg-red-50 text-red-600 border-red-200'
                          : 'bg-blue-50 text-blue-600 border-blue-200'
                        }`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => setManagingVehicle(v)}
                        className="px-4 py-1.5 border border-gray-200 hover:bg-gray-50 hover:border-gray-900 rounded-lg text-xs font-semibold text-gray-800 hover:text-black transition-all cursor-pointer"
                      >
                        MANAGE
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {filteredVehicles.map(v => {
              return (
                <div key={v.id} className="bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-xs hover:border-yellow-400 hover:shadow-yellow-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between">

                  {/* Top card block with image background */}
                  <div className="relative h-44 p-5 flex flex-col justify-between" style={{ backgroundImage: `url(${v.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    {/* Dark overlay for readability on image backgrounds */}
                    <div className="absolute inset-0 bg-black/35 z-0" />

                    {/* Checkbox and Badge Row */}
                    <div className="flex justify-between items-center z-10 relative">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-400 cursor-pointer bg-white"
                      />
                      <span className={`px-2 py-0.5 text-[9px] font-black rounded uppercase tracking-wider ${v.status === 'ACTIVE' ? 'bg-emerald-500 text-white' :
                        v.status === 'MAINTENANCE' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
                        }`}>{v.status}</span>
                    </div>

                    {/* ID & Registration Details */}
                    <div className="z-10 relative text-left">
                      <h4 className="text-lg font-black text-white tracking-tight">{v.id}</h4>
                      <p className="text-[10px] text-gray-300 font-bold uppercase tracking-wider mt-0.5">{v.reg}</p>
                    </div>
                  </div>

                  {/* Bottom details block */}
                  <div className="p-5 text-left flex flex-col justify-between flex-grow">
                    {/* Branch & Payload details row */}
                    <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-4 mb-4">
                      <div>
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Assigned Branch</span>
                        <strong className="text-sm font-black text-gray-800 uppercase block mt-1">{v.branch}</strong>
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Payload</span>
                        <strong className="text-sm font-black text-gray-800 uppercase block mt-1">{v.payload.replace('PAYLOAD: ', '').toLowerCase()}</strong>
                      </div>
                    </div>

                    {/* Driver details row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={v.driverImg} alt={v.driver} className="w-8 h-8 rounded-full object-cover border border-gray-100 shadow-xs" />
                        <div className="text-left">
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Driver</span>
                          <strong className="text-xs font-bold text-gray-800 block mt-0.5">{v.driver}</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setManagingVehicle(v)}
                        className="p-2 bg-gray-50 text-gray-700 hover:text-yellow-600 rounded-lg hover:bg-yellow-50 transition-colors border border-gray-100 cursor-pointer shadow-xs"
                      >
                        <Activity size={14} />
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};

// ===== OPERATIONS: BRANCHES DASHBOARD VIEW =====
const BranchesDashboardView = () => {
  const [branches, setBranches] = React.useState([
    { id: 'SYD-CENTRAL', name: 'Sydney Central Depot', type: 'PRIMARY DEPOT', status: 'Online', score: '98% Score', address: 'STRATHFIELD, NSW 2135', phone: '+61 2 9111 2222', hours: '24/7', leadInitials: 'MA', leadName: 'MICHAEL ADAMS', staff: 42, vehicles: 18, storage: 92, storageLabel: 'Full', progressColor: 'bg-red-500' },
    { id: 'MEL-DEPOT', name: 'Melbourne Depot', type: 'PRIMARY DEPOT', status: 'Online', score: '84% Score', address: 'TULLAMARINE, VIC 3043', phone: '+61 3 9222 3333', hours: '24/7', leadInitials: 'SM', leadName: 'SARAH MITCHELL', staff: 14, vehicles: 6, storage: 45, storageLabel: 'Ok', progressColor: 'bg-yellow-400' },
    { id: 'BNE-PORT', name: 'Brisbane Port Branch', type: 'LOCAL BRANCH', status: 'Maintenance', score: '72% Score', address: 'LYTTON, QLD 4178', phone: '+61 7 3444 5555', hours: '12/6', leadInitials: 'LS', leadName: 'LIAM SMITH', staff: 28, vehicles: 12, storage: 78, storageLabel: 'Ok', progressColor: 'bg-yellow-400' }
  ]);
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [selectedBranch, setSelectedBranch] = React.useState(null);
  const [search, setSearch] = React.useState('');
  const [newBranch, setNewBranch] = React.useState({
    id: '',
    name: '',
    type: 'Local Branch',
    address: '',
    managerName: '',
    phone: '',
    workingHours: '08:00 - 18:00',
    storageSpace: '1000'
  });

  const handleAddBranch = (e) => {
    e.preventDefault();
    const initials = newBranch.managerName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'XX';
    const storagePercent = Math.min(Math.max(Math.floor((parseInt(newBranch.storageSpace) || 1000) / 20), 10), 95);
    const newObj = {
      id: newBranch.id.toUpperCase() || 'NEW-DEPOT',
      name: newBranch.name || 'New Logistics Depot',
      type: newBranch.type.toUpperCase(),
      status: 'Online',
      score: '100% Score',
      address: newBranch.address || 'UNKNOWN REGION',
      phone: newBranch.phone || '+61 2 9000 0000',
      hours: newBranch.workingHours || '24/7',
      leadInitials: initials,
      leadName: newBranch.managerName || 'Staff Lead',
      staff: 15,
      vehicles: 8,
      storage: storagePercent,
      storageLabel: storagePercent > 85 ? 'Full' : 'Ok',
      progressColor: storagePercent > 85 ? 'bg-red-500' : 'bg-yellow-400'
    };
    setBranches([...branches, newObj]);
    setShowAddForm(false);
    setNewBranch({ id: '', name: '', type: 'Local Branch', address: '', managerName: '', phone: '', workingHours: '08:00 - 18:00', storageSpace: '1000' });
  };

  const filtered = branches.filter(b => b.name.toLowerCase().includes(search.toLowerCase()) || b.id.toLowerCase().includes(search.toLowerCase()));

  const [cockpitTab, setCockpitTab] = React.useState('Overview');
  const [branchOnline, setBranchOnline] = React.useState(true);
  const [showAddStaffInline, setShowAddStaffInline] = React.useState(false);
  const [roster, setRoster] = React.useState([
    { name: 'Michael Adams', role: 'Branch Manager', init: 'MA' },
    { name: 'Sarah Mitchell', role: 'Dispatcher', init: 'SM' },
    { name: 'Emma Thompson', role: 'Dispatcher', init: 'ET' },
    { name: 'Chris Lee', role: 'Accounts', init: 'CL' }
  ]);
  const [newStaffName, setNewStaffName] = React.useState('');
  const [newStaffRole, setNewStaffRole] = React.useState('Dispatcher');

  const handleAddStaffSubmit = (e) => {
    e.preventDefault();
    if (!newStaffName) return;
    const initials = newStaffName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'ST';
    setRoster([...roster, { name: newStaffName, role: newStaffRole, init: initials }]);
    setNewStaffName('');
    setShowAddStaffInline(false);
  };

  // Render 1: Manage Specific Branch Details Page
  if (selectedBranch) {
    const tabsList = ['Overview', `Authority (${roster.length})`, 'Drivers (4)', 'Fleet (5)', 'Recent Jobs'];

    return (
      <div className="p-2 sm:p-6 text-left bg-gray-50/50 min-h-screen">
        {/* Header Cockpit */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-gray-200 pb-5">
          <div className="flex items-start gap-3.5">
            <button
              onClick={() => {
                setSelectedBranch(null);
                setCockpitTab('Overview');
              }}
              className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors text-gray-600 cursor-pointer shadow-xs mt-1"
            >
              <ChevronLeft size={16} />
            </button>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-black text-gray-900 tracking-tight">{selectedBranch.name}</h1>
                <span className="px-2 py-0.5 text-[9px] font-black bg-yellow-100 text-yellow-800 rounded">{selectedBranch.type}</span>
                <span className={`px-2 py-0.5 text-[9px] font-black rounded ${branchOnline ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                  }`}>
                  {branchOnline ? 'ONLINE' : 'OFFLINE'}
                </span>
              </div>
              <p className="text-[11px] text-gray-400 font-bold mt-1 tracking-wider uppercase">
                📍 {selectedBranch.address} &nbsp;·&nbsp; 📞 {selectedBranch.phone} &nbsp;·&nbsp; 🕒 {selectedBranch.hours}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setCockpitTab(`Authority (${roster.length})`);
                setShowAddStaffInline(true);
              }}
              className="px-4 py-2 border border-gray-200 bg-white hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              <Plus size={14} /> Add Staff
            </button>
            <button className="px-4 py-2 border border-gray-200 bg-white hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 transition-all cursor-pointer flex items-center gap-1.5 shadow-xs">
              <Wrench size={14} /> Configure
            </button>
          </div>
        </div>

        {/* Cockpit KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Total Staff</span>
            <strong className="text-xl font-black text-gray-900 block mt-1">{selectedBranch.staff + roster.length - 4}</strong>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Drivers</span>
            <strong className="text-xl font-black text-gray-900 block mt-1">{selectedBranch.vehicles}</strong>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Fleet Assets</span>
            <strong className="text-xl font-black text-gray-900 block mt-1">24</strong>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Active Jobs</span>
            <strong className="text-xl font-black text-gray-900 block mt-1">18</strong>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Delivered Today</span>
            <strong className="text-xl font-black text-gray-900 block mt-1">412</strong>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block text-red-500">Issues</span>
            <strong className="text-xl font-black text-red-500 block mt-1">3</strong>
          </div>
        </div>

        {/* Dock capacity indicator */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 mb-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex-grow w-full">
            <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
              <span>Dock Capacity</span>
              <span>{selectedBranch.storage}%</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-red-500" style={{ width: `${selectedBranch.storage}%` }} />
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-xs font-black text-gray-900">18 Active Docks</div>
            <span className="text-[10px] text-red-500 font-extrabold flex items-center gap-1 mt-0.5 justify-end">
              ⚠️ Near Capacity
            </span>
          </div>
        </div>

        {/* Main Tabbed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 columns: Branch profile details and loads table */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="flex gap-2 border-b border-gray-200 pb-1.5 overflow-x-auto">
              {tabsList.map((tab) => {
                const isActive = cockpitTab.split(' ')[0] === tab.split(' ')[0];
                return (
                  <button
                    key={tab}
                    onClick={() => setCockpitTab(tab)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all whitespace-nowrap ${isActive ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-400 hover:text-gray-700'
                      }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Overview */}
            {cockpitTab.startsWith('Overview') && (
              <>
                {/* Profile Card */}
                <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
                  <div className="flex items-center gap-2 mb-6 text-gray-800">
                    <Store size={15} />
                    <h4 className="text-xs font-black uppercase tracking-wider">Branch Profile</h4>
                  </div>

                  <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs">
                    <div>
                      <span className="text-gray-400 font-medium block">Branch Manager</span>
                      <strong className="text-gray-900 font-semibold block mt-1">{selectedBranch.leadName}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 font-medium block">Contact Phone</span>
                      <strong className="text-gray-900 font-semibold block mt-1">{selectedBranch.phone}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 font-medium block">Operating Hours</span>
                      <strong className="text-gray-900 font-semibold block mt-1">{selectedBranch.hours}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 font-medium block">Facility Type</span>
                      <strong className="text-gray-900 font-semibold block mt-1">{selectedBranch.type === 'PRIMARY DEPOT' ? 'Primary Depot' : 'Local Branch'}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 font-medium block">Location</span>
                      <strong className="text-gray-900 font-semibold block mt-1">{selectedBranch.address}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 font-medium block">Branch ID</span>
                      <strong className="text-gray-900 font-semibold block mt-1 font-mono">{selectedBranch.id}</strong>
                    </div>
                  </div>
                </div>

                {/* Recent Loads Table */}
                <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
                  <div className="flex justify-between items-center mb-5">
                    <h4 className="text-xs font-black uppercase tracking-wider text-gray-800">Recent Loads</h4>
                    <button className="text-[10px] text-gray-400 hover:text-yellow-500 font-black tracking-wider uppercase cursor-pointer">
                      View All &gt;
                    </button>
                  </div>

                  <div className="overflow-x-auto min-w-0">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-gray-100 font-medium text-gray-400 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Load</th>
                          <th className="py-2.5 px-3">Status</th>
                          <th className="py-2.5 px-3">Driver</th>
                          <th className="py-2.5 px-3">ETA</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50 text-xs">
                        <tr>
                          <td className="py-3 px-3">
                            <strong className="text-gray-900 font-semibold block">SHP-9042</strong>
                            <span className="text-[10px] text-gray-400 block mt-0.5">Acme Corp</span>
                          </td>
                          <td className="py-3 px-3"><span className="px-2 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-blue-600 border border-blue-200">IN TRANSIT</span></td>
                          <td className="py-3 px-3 font-semibold text-gray-700">Jack Taylor</td>
                          <td className="py-3 px-3 font-semibold text-gray-600">14:30</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3">
                            <strong className="text-gray-900 font-semibold block">SHP-9055</strong>
                            <span className="text-[10px] text-gray-400 block mt-0.5">Acme Freight</span>
                          </td>
                          <td className="py-3 px-3"><span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-600 border border-amber-200">UNASSIGNED</span></td>
                          <td className="py-3 px-3 text-gray-400">—</td>
                          <td className="py-3 px-3 text-gray-400">—</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3">
                            <strong className="text-gray-900 font-semibold block">SHP-9039</strong>
                            <span className="text-[10px] text-gray-400 block mt-0.5">Global Traders</span>
                          </td>
                          <td className="py-3 px-3"><span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">RECEIVED</span></td>
                          <td className="py-3 px-3 font-semibold text-gray-700">Liam Smith</td>
                          <td className="py-3 px-3 font-semibold text-gray-600">Done</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3">
                            <strong className="text-gray-900 font-semibold block">SHP-9041</strong>
                            <span className="text-[10px] text-gray-400 block mt-0.5">Tech Solutions</span>
                          </td>
                          <td className="py-3 px-3"><span className="px-2 py-0.5 rounded text-[9px] font-bold bg-red-50 text-red-600 border border-red-200">ISSUE</span></td>
                          <td className="py-3 px-3 font-semibold text-gray-700">Lucas Jones</td>
                          <td className="py-3 px-3 font-semibold text-gray-600">Delayed</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* Tab 2: Roster / Authority details */}
            {cockpitTab.startsWith('Authority') && (
              <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
                <div className="flex justify-between items-center mb-5">
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-800">Complete Branch Authority</h4>
                  <button
                    onClick={() => setShowAddStaffInline(!showAddStaffInline)}
                    className="text-xs font-bold text-yellow-600 hover:underline cursor-pointer"
                  >
                    {showAddStaffInline ? 'Cancel' : '+ Add New Staff Member'}
                  </button>
                </div>

                {showAddStaffInline && (
                  <form onSubmit={handleAddStaffSubmit} className="bg-gray-50 p-4 rounded-xl mb-5 space-y-3 border border-gray-100">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Staff Member Name</label>
                        <input
                          type="text" required placeholder="e.g. John Doe"
                          value={newStaffName} onChange={(e) => setNewStaffName(e.target.value)}
                          className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-1 focus:ring-yellow-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Company Role</label>
                        <select
                          value={newStaffRole} onChange={(e) => setNewStaffRole(e.target.value)}
                          className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none"
                        >
                          <option>Dispatcher</option>
                          <option>Branch Manager</option>
                          <option>Accounts Officer</option>
                          <option>Operations Auditor</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="submit"
                      style={{ color: '#000000', backgroundColor: '#facc15' }}
                      className="w-full font-black text-xs py-2 rounded-lg hover:bg-yellow-500 cursor-pointer"
                    >
                      ADD TO ROSTER
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {roster.map(staff => (
                    <div key={staff.name} className="flex justify-between items-center p-3 border border-gray-100 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div
                          style={{ color: '#ffffff', backgroundColor: '#141414' }}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black"
                        >
                          {staff.init}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-gray-900 block">{staff.name}</span>
                          <span className="text-[10px] text-gray-400 block mt-0.5">{staff.role}</span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 text-[8px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 rounded">ACTIVE</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Drivers list */}
            {cockpitTab.startsWith('Drivers') && (
              <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-800 mb-4">Assigned Drivers</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'Jack Taylor', license: 'MC Heavy Double', phone: '+61 400 111 222', state: 'In Transit' },
                    { name: 'Liam Smith', license: 'HC Heavy Rigid', phone: '+61 400 222 333', state: 'At Depot' },
                    { name: 'Lucas Jones', license: 'MC Heavy Double', phone: '+61 400 333 444', state: 'Rest Period' },
                    { name: 'Sarah Connor', license: 'HR Heavy Vehicle', phone: '+61 400 444 555', state: 'At Depot' }
                  ].map(drv => (
                    <div key={drv.name} className="p-4 border border-gray-100 rounded-xl text-xs space-y-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-extrabold text-gray-900">{drv.name}</span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${drv.state === 'In Transit' ? 'bg-blue-50 text-blue-600 border border-blue-200' :
                          drv.state === 'Rest Period' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
                            'bg-emerald-50 text-emerald-600 border border-emerald-200'
                          }`}>{drv.state}</span>
                      </div>
                      <div className="text-[10px] text-gray-400">Class: {drv.license}</div>
                      <div className="text-[10px] text-gray-500">Phone: {drv.phone}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 4: Fleet list */}
            {cockpitTab.startsWith('Fleet') && (
              <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-800 mb-4">Assigned Fleet Vehicles</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: '2022 Toyota Camry', plate: 'ABC 123', status: 'IN DEPOT', type: 'Sedan' },
                    { name: '2023 Honda CR-V', plate: 'XYZ 987', status: 'IN TRANSIT', type: 'SUV' },
                    { name: '2024 Tesla Model S', plate: 'EV 0001', status: 'DELIVERED', type: 'Electric Sedan' },
                    { name: '2021 Ford Ranger', plate: 'TRK 444', status: 'AWAITING LOAD', type: 'Ute' },
                    { name: '2022 Nissan X-Trail', plate: 'NIS 202', status: 'IN DEPOT', type: 'SUV' }
                  ].map(v => (
                    <div key={v.plate} className="p-4 border border-gray-100 rounded-xl text-xs space-y-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-extrabold text-gray-900">{v.name}</span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${v.status === 'IN TRANSIT' ? 'bg-blue-50 text-blue-600' :
                          v.status === 'DELIVERED' ? 'bg-emerald-50 text-emerald-600' :
                            v.status === 'AWAITING LOAD' ? 'bg-amber-50 text-amber-600' :
                              'bg-gray-100 text-gray-600'
                          }`}>{v.status}</span>
                      </div>
                      <div className="text-[10px] text-gray-400">Plate: {v.plate} &nbsp;·&nbsp; Body: {v.type}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 5: Recent Jobs list */}
            {cockpitTab.startsWith('Recent Jobs') && (
              <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-800 mb-4">Cargo Log Book</h4>
                <div className="space-y-4">
                  {[
                    { load: 'SHP-9042', client: 'Acme Corp', route: 'Sydney Central ➔ Brisbane Port', cargo: 'Automotive Parts (1.5 tons)' },
                    { load: 'SHP-9055', client: 'Acme Freight', route: 'Melbourne Depot ➔ Sydney Central', cargo: 'Retail Stock (800 kg)' },
                    { load: 'SHP-9039', client: 'Global Traders', route: 'Brisbane Port ➔ Melbourne Depot', cargo: 'Electronics (2.1 tons)' }
                  ].map(job => (
                    <div key={job.load} className="p-3 border border-gray-100 rounded-xl text-xs">
                      <div className="flex justify-between font-extrabold text-gray-950 mb-1">
                        <span>{job.load}</span>
                        <span className="text-gray-400 font-medium text-[10px]">{job.client}</span>
                      </div>
                      <div className="text-gray-600 font-medium text-[11px]">{job.route}</div>
                      <div className="text-gray-400 text-[10px] mt-1">Cargo: {job.cargo}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column: Operations Control and Authority list */}
          <div className="space-y-6">
            {/* Operations Control Panel */}
            <div
              style={{ backgroundColor: '#0B0B0B' }}
              className="rounded-2xl p-5 border border-white/5 shadow-md text-left"
            >
              <div className="flex items-center gap-2 mb-6" style={{ color: '#facc15' }}>
                <Settings size={15} className="animate-spin-slow" />
                <h4 className="text-[10px] font-black uppercase tracking-wider">Operations Control</h4>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setBranchOnline(!branchOnline)}
                  style={{
                    color: branchOnline ? '#f87171' : '#34d399',
                    backgroundColor: branchOnline ? 'rgba(239, 68, 68, 0.05)' : 'rgba(52, 211, 153, 0.05)',
                    borderColor: branchOnline ? 'rgba(239, 68, 68, 0.3)' : 'rgba(52, 211, 153, 0.3)'
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-black border cursor-pointer transition-all flex items-center justify-center gap-2 tracking-wider"
                >
                  <Power size={13} /> {branchOnline ? 'FORCE OFFLINE' : 'FORCE ONLINE'}
                </button>
                <button
                  onClick={() => setCockpitTab(`Authority (${roster.length})`)}
                  style={{ color: '#ffffff', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.1)' }}
                  className="w-full py-2.5 rounded-xl text-xs font-black border hover:bg-white/10 cursor-pointer transition-all flex items-center justify-center gap-2 tracking-wider"
                >
                  <Shield size={13} /> VIEW AUTHORITY ROSTER
                </button>
                <button
                  onClick={() => {
                    setCockpitTab(`Authority (${roster.length})`);
                    setShowAddStaffInline(true);
                  }}
                  style={{ color: '#facc15', backgroundColor: 'rgba(250, 204, 21, 0.05)', borderColor: 'rgba(250, 204, 21, 0.2)' }}
                  className="w-full py-2.5 rounded-xl text-xs font-black border hover:bg-yellow-400/10 cursor-pointer transition-all flex items-center justify-center gap-2 tracking-wider"
                >
                  <UserPlus size={13} /> ADD STAFF TO BRANCH
                </button>
              </div>
            </div>

            {/* Authority List (Sticky Roster Sidebar) */}
            <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-800">Authority</h4>
                <button
                  onClick={() => setCockpitTab(`Authority (${roster.length})`)}
                  className="text-[9px] text-gray-400 hover:text-yellow-600 font-extrabold uppercase"
                >
                  Details
                </button>
              </div>
              <div className="space-y-4">
                {roster.slice(0, 4).map(staff => (
                  <div key={staff.name} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div
                        style={{ color: '#ffffff', backgroundColor: '#141414' }}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black"
                      >
                        {staff.init}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-gray-900 block">{staff.name}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">{staff.role}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 text-[8px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 rounded">ACTIVE</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render 2: Add New Branch Form Builder
  if (showAddForm) {
    return (
      <div className="p-4 sm:p-8 text-left bg-gray-50/50 min-h-screen">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setShowAddForm(false)}
            className="p-1 hover:bg-gray-200 rounded-lg text-gray-500 transition-colors cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Admin Portal</span>
          <span className="text-gray-300">/</span>
          <span className="text-xs font-bold text-gray-500">Add New Branch</span>
        </div>

        <form onSubmit={handleAddBranch} className="max-w-4xl mx-auto space-y-6">
          {/* Card 1: Branch Details */}
          <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-1.5 bg-yellow-50 text-yellow-500 rounded-lg"><Store size={16} /></div>
              <h3 className="text-xs font-black text-gray-800 uppercase tracking-wider">Branch Details</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Branch Name</label>
                <input
                  type="text" required placeholder="e.g. Sydney West Depot"
                  value={newBranch.name} onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Branch Type</label>
                <select
                  value={newBranch.type} onChange={(e) => setNewBranch({ ...newBranch, type: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                >
                  <option>Primary Depot</option>
                  <option>Local Branch</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <input
                    type="text" required placeholder="123 Industrial Dr, Suburb, VIC 3000"
                    value={newBranch.address} onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Branch Code / ID</label>
                <input
                  type="text" required placeholder="e.g. SYD-WEST"
                  value={newBranch.id} onChange={(e) => setNewBranch({ ...newBranch, id: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bottom Grid for Management and Capacity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 2: Management */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-1.5 bg-blue-50 text-blue-500 rounded-lg"><Users size={16} /></div>
                <h3 className="text-xs font-black text-gray-800 uppercase tracking-wider">Management</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Manager Name</label>
                  <input
                    type="text" required placeholder="Enter full name"
                    value={newBranch.managerName} onChange={(e) => setNewBranch({ ...newBranch, managerName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input
                      type="text" required placeholder="+61 400 000 000"
                      value={newBranch.phone} onChange={(e) => setNewBranch({ ...newBranch, phone: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Capacity & Hours */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-1.5 bg-emerald-50 text-emerald-500 rounded-lg"><Clock size={16} /></div>
                <h3 className="text-xs font-black text-gray-800 uppercase tracking-wider">Capacity & Hours</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Working Hours</label>
                  <input
                    type="text" required placeholder="08:00 - 18:00"
                    value={newBranch.workingHours} onChange={(e) => setNewBranch({ ...newBranch, workingHours: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Storage Space (SQM)</label>
                  <input
                    type="number" required placeholder="1000"
                    value={newBranch.storageSpace} onChange={(e) => setNewBranch({ ...newBranch, storageSpace: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer Form Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-6 py-2.5 hover:bg-gray-100 rounded-xl text-xs font-bold text-gray-500 transition-all cursor-pointer"
            >
              CANCEL
            </button>
            <button
              type="submit"
              style={{ color: '#000000', backgroundColor: '#eab308' }}
              className="px-6 py-2.5 text-gray-900 font-extrabold rounded-xl text-xs hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer shadow-md hover:shadow-yellow-500/10"
            >
              <CheckCircle2 size={14} />
              SAVE BRANCH
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Render 3: Main List of Branches
  return (
    <div className="p-2 sm:p-6 text-left">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gray-100 rounded-xl text-gray-800 shadow-xs">
            <Store size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Branch List</h1>
            <p className="text-gray-500 text-sm mt-0.5">Manage Depots and delivery centers across your area.</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          style={{ color: '#ffffff', backgroundColor: '#eab308' }}
          className="hover:scale-[1.02] active:scale-[0.98] text-gray-900 font-extrabold py-2.5 px-5 rounded-xl transition-all flex items-center gap-2 text-sm cursor-pointer shadow-md hover:shadow-yellow-500/20"
        >
          <Plus size={16} strokeWidth={2.5} />
          Add New Branch
        </button>
      </div>

      {/* Search and KPI Cards */}
      <div className="mb-6 flex gap-4 max-w-md relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
        <input
          type="text"
          placeholder="Filter branches by name or code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs w-full focus:outline-none focus:ring-1 focus:ring-yellow-400"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">System Status</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">98.4%</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-500"><Grid size={18} /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Staff</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">1,240</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-500"><Users size={18} /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Vehicles</p>
            <h3 className="text-2xl font-bold mt-1" style={{ color: '#d97706' }}>840</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-500"><TruckIcon size={18} /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">System Online</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">99.9%</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-500"><Globe size={18} /></div>
        </div>
      </div>

      {/* Grid of branch cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((b, index) => {
          const isHQ = index === 0;
          const isSecondary = index === 1;

          return (
            <div
              key={b.id}
              className={`bg-white rounded-2xl p-6 flex flex-col justify-between shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${isHQ
                ? 'border-2 border-yellow-400 shadow-yellow-500/10'
                : isSecondary
                  ? 'border-t-[4px] border-yellow-400 border-x border-b border-gray-100 hover:border-yellow-400 hover:shadow-yellow-500/10'
                  : 'border border-gray-100 hover:border-yellow-400 hover:shadow-yellow-500/10'
                }`}
            >
              <div>
                {/* Header tags */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded tracking-wide ${b.type === 'PRIMARY DEPOT' ? 'bg-[#FEF08A] text-[#713F12]' : 'bg-gray-100 text-gray-800'
                      }`}>{b.type}</span>
                    <span className="text-[10px] text-gray-400 font-medium">{b.status}</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{b.score}</span>
                </div>

                {/* Title & Address */}
                <h3 className={`text-lg font-bold tracking-tight ${isHQ ? 'text-yellow-400' : 'text-gray-900'}`}>{b.name}</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1 flex items-center gap-1">
                  <MapPin size={10} /> {b.address}
                </p>

                {/* Lead details */}
                <div className="flex items-center gap-2.5 mt-5 mb-6">
                  <div
                    style={{ color: '#ffffff', backgroundColor: '#141414' }}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  >
                    {b.leadInitials}
                  </div>
                  <div className="text-xs font-semibold text-gray-600">LEAD: {b.leadName}</div>
                </div>

                {/* Staff & Vehicle grid info */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Staff Count</span>
                    <strong className="text-xl font-bold text-gray-900 block mt-1">{b.staff}</strong>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Vehicles</span>
                    <strong className="text-xl font-bold text-gray-900 block mt-1">{b.vehicles}</strong>
                  </div>
                </div>
              </div>

              {/* Storage usage details */}
              <div className={`pt-4 mt-auto ${isHQ ? '' : 'border-t border-gray-100'}`}>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
                  <span className="text-gray-400">Storage Usage</span>
                  <span className={b.storageLabel === 'Full' ? 'text-red-500' : 'text-emerald-500'}>
                    {b.storageLabel} {b.storage}%
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-5">
                  <div className={`h-full ${b.progressColor}`} style={{ width: `${b.storage}%` }} />
                </div>

                {/* Card footer */}
                <div className={
                  isHQ
                    ? "bg-[#141414] -mx-6 -mb-6 p-5 sm:px-6 rounded-b-2xl flex justify-between items-center text-[10px] font-bold tracking-wider mt-2"
                    : "flex justify-between items-center text-[10px] font-bold tracking-wider pt-2 border-t border-gray-50"
                }>
                  <span className={isHQ ? "text-yellow-400 uppercase" : "text-gray-400 uppercase"}>{b.id}</span>
                  <button
                    onClick={() => setSelectedBranch(b)}
                    className={`${isHQ ? 'text-white' : 'text-gray-800'} hover:text-yellow-500 cursor-pointer flex items-center gap-1 font-bold`}
                  >
                    MANAGE BRANCH ↗
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const DriversDashboardView = () => {
  const [selectedDriver, setSelectedDriver] = React.useState(null);
  const [isEditingProfile, setIsEditingProfile] = React.useState(false);
  const [drivers, setDrivers] = React.useState([
    { id: 'DRV-102', name: 'Jack Taylor', phone: '+61 412 888 456', license: 'NSW - HC Class', licenseCode: 'BGT-221', region: 'Melbourne SE', status: 'ON TRIP', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60' },
    { id: 'DRV-104', name: 'Liam Smith', phone: '+61 412 888 000', license: 'NSW - HC Class', licenseCode: 'KLY-004', region: 'Adelaide Depot', status: 'ACTIVE', img: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=60' },
    { id: 'DRV-101', name: 'Noah Williams', phone: '+61 412 888 123', license: 'NSW - MC Class', licenseCode: 'XQG-984', region: 'Sydney Metro', status: 'ACTIVE', badge: 'EDITOR', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60' },
    { id: 'DRV-103', name: 'Oliver Brown', phone: '+61 412 888 789', license: 'NSW - HR Class', licenseCode: 'NONE', region: 'Brisbane NW', status: 'OFFLINE', badge: 'EDITOR', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60' }
  ]);
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const [newDriver, setNewDriver] = React.useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    nationalId: '',
    address: '',
    licenseClass: 'NSW - HC (Heavy Combination)',
    licenseNumber: '',
    licenseExpiry: '',
    medicalExpiry: '',
    experience: '',
    msic: false,
    dg: false,
    whitecard: false,
    emergencyName: '',
    emergencyRelationship: 'Spouse',
    emergencyPhone: '',
    emergencyEmail: '',
    depot: 'Sydney Central Depot',
    employmentType: 'Full-time Permanent',
    shift: 'Morning (06:00 - 14:00)',
    startDate: '',
    canEditLoads: false,
    bankName: '',
    bsb: '',
    accountNumber: '',
    confirmed: false
  });

  const handleAddDriver = (e) => {
    e.preventDefault();
    if (!newDriver.confirmed) {
      alert('Please confirm all details are correct.');
      return;
    }
    const newObj = {
      id: `DRV-${100 + drivers.length + 1}`,
      name: newDriver.name || 'Anonymous Driver',
      phone: newDriver.phone || '+61 400 000 000',
      license: newDriver.licenseClass,
      licenseCode: newDriver.licenseNumber.toUpperCase() || 'REG-999',
      region: newDriver.depot.split(' ')[0] || 'Sydney Metro',
      status: 'ACTIVE',
      img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=60'
    };
    setDrivers([newObj, ...drivers]);
    setShowAddForm(false);
    setNewDriver({
      name: '', email: '', phone: '', dob: '', nationalId: '', address: '',
      licenseClass: 'NSW - HC (Heavy Combination)', licenseNumber: '', licenseExpiry: '',
      medicalExpiry: '', experience: '', msic: false, dg: false, whitecard: false,
      emergencyName: '', emergencyRelationship: 'Spouse', emergencyPhone: '', emergencyEmail: '',
      depot: 'Sydney Central Depot', employmentType: 'Full-time Permanent', shift: 'Morning (06:00 - 14:00)',
      startDate: '', canEditLoads: false, bankName: '', bsb: '', accountNumber: '', confirmed: false
    });
  };

  const filtered = drivers.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.region.toLowerCase().includes(search.toLowerCase()) ||
    d.id.toLowerCase().includes(search.toLowerCase())
  );

  // Render Full Screen Driver Form Builder
  if (selectedDriver) {
    return (
      <div className="p-4 sm:p-8 text-left bg-gray-50/50 min-h-screen">
        {/* Header cockpit */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-gray-200 pb-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setSelectedDriver(null);
                setIsEditingProfile(false);
              }}
              className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors text-gray-600 cursor-pointer shadow-xs"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-4">
              <img src={selectedDriver.img} alt={selectedDriver.name} className="w-16 h-16 rounded-xl object-cover border-2 border-white shadow-sm" />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-gray-900 tracking-tight">{selectedDriver.name}</h1>
                  <span className={`px-2 py-0.5 text-[10px] font-black rounded tracking-wider uppercase ${selectedDriver.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-800' :
                    selectedDriver.status === 'ON TRIP' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                    }`}>{selectedDriver.status}</span>
                </div>
                <p className="text-gray-500 text-xs mt-1 font-semibold uppercase tracking-wider">{selectedDriver.id} - {selectedDriver.license.includes('HC') || selectedDriver.license.includes('MC') ? 'HEAVY TRUCK' : 'LIGHT VEHICLE'} - {selectedDriver.region.toUpperCase()}</p>
                <div className="flex items-center gap-1 mt-1 text-yellow-500 text-xs font-bold">
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" className="opacity-50" />
                  <span className="text-gray-400 ml-1">4.8 Rating</span>
                </div>
              </div>
            </div>
          </div>
          {isEditingProfile ? (
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditingProfile(false)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsEditingProfile(false)}
                className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 rounded-xl text-xs font-bold text-gray-900 transition-colors shadow-xs flex items-center gap-2 cursor-pointer"
              >
                <Save size={14} /> Save Changes
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsEditingProfile(true)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-xs flex items-center gap-2 cursor-pointer"
            >
              <Edit size={14} /> Edit Profile
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* CONTACT DETAILS */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <FileText size={14} className="text-gray-400" />
                <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-800">Contact Details</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Full Name</label>
                  {isEditingProfile ? (
                    <input type="text" defaultValue={selectedDriver.name} className="w-full text-sm font-semibold text-gray-900 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-gray-400 transition-colors" />
                  ) : (
                    <p className="text-sm font-semibold text-gray-900">{selectedDriver.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Phone</label>
                  {isEditingProfile ? (
                    <input type="text" defaultValue={selectedDriver.phone} className="w-full text-sm font-semibold text-gray-900 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-gray-400 transition-colors" />
                  ) : (
                    <p className="text-sm font-semibold text-gray-900">{selectedDriver.phone}</p>
                  )}
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Email</label>
                  {isEditingProfile ? (
                    <input type="text" defaultValue={`${selectedDriver.name.split(' ')[0].toLowerCase()}.${selectedDriver.name.split(' ')[1]?.toLowerCase() || 'driver'}@hero.com`} className="w-full text-sm font-semibold text-gray-900 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-gray-400 transition-colors" />
                  ) : (
                    <p className="text-sm font-semibold text-gray-900">{selectedDriver.name.split(' ')[0].toLowerCase()}.{selectedDriver.name.split(' ')[1]?.toLowerCase() || 'driver'}@hero.com</p>
                  )}
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Address</label>
                  {isEditingProfile ? (
                    <input type="text" defaultValue="14 Parramatta Rd, Strathfield NSW 2135" className="w-full text-sm font-semibold text-gray-900 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-gray-400 transition-colors" />
                  ) : (
                    <p className="text-sm font-semibold text-gray-900">14 Parramatta Rd, Strathfield NSW 2135</p>
                  )}
                </div>
              </div>
            </div>

            {/* OPERATIONAL ASSIGNMENT */}
            <div style={{ backgroundColor: '#141414' }} className="rounded-2xl p-6 border border-gray-800 shadow-md">
              <div className="flex items-center gap-2 mb-6">
                <Wrench size={14} className="text-yellow-500" />
                <h4 className="text-[10px] font-black uppercase tracking-wider text-yellow-500">Operational Assignment</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <label style={{ color: '#ffffff' }} className="block text-[9px] font-bold uppercase tracking-widest mb-1">Assigned Depot</label>
                  {isEditingProfile ? (
                    <div className="relative">
                      <select className="w-full bg-[#141414] text-white text-sm font-semibold border border-gray-700 rounded-lg px-3 py-2 outline-none focus:border-gray-500 appearance-none cursor-pointer">
                        <option>{selectedDriver.region}</option>
                        <option>Sydney Central Depot</option>
                        <option>Melbourne SE</option>
                        <option>Brisbane North</option>
                        <option>Adelaide Depot</option>
                        <option>Perth Central</option>
                      </select>
                      <ChevronDownIcon size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  ) : (
                    <p style={{ color: '#ffffff' }} className="text-sm font-semibold">{selectedDriver.region}</p>
                  )}
                </div>
                <div>
                  <label style={{ color: '#ffffff' }} className="block text-[9px] font-bold uppercase tracking-widest mb-1">Shift Type</label>
                  {isEditingProfile ? (
                    <div className="relative">
                      <select className="w-full bg-[#141414] text-white text-sm font-semibold border border-gray-700 rounded-lg px-3 py-2 outline-none focus:border-gray-500 appearance-none cursor-pointer">
                        <option>Full-time Permanent</option>
                        <option>Part-time</option>
                        <option>Casual</option>
                        <option>Contractor</option>
                      </select>
                      <ChevronDownIcon size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  ) : (
                    <p style={{ color: '#ffffff' }} className="text-sm font-semibold">Full-time Permanent</p>
                  )}
                </div>
                <div>
                  <label style={{ color: '#ffffff' }} className="block text-[9px] font-bold uppercase tracking-widest mb-1">Asset Pairing</label>
                  <div className="flex items-center justify-between bg-black/50 border border-gray-700 rounded-lg p-3 mt-1">
                    <span style={{ color: '#ffffff' }} className="text-xs font-bold tracking-wider">TRK-102 <span style={{ color: '#94a3b8' }} className="font-medium ml-1">XQG-984</span></span>
                    <span className="text-[10px] font-bold text-yellow-500 cursor-pointer hover:text-yellow-400">VIEW</span>
                  </div>
                </div>
              </div>
            </div>

            {/* LEGAL & COMPLIANCE */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <Shield size={14} className="text-gray-400" />
                <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-800">Legal & Compliance</h4>
              </div>

              <div className="space-y-3">
                <div className="border border-emerald-200 bg-emerald-50/30 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h5 className="text-[10px] font-black text-emerald-800 uppercase tracking-wider">Driver's License</h5>
                      <p className="text-sm font-bold text-gray-900 mt-1">{selectedDriver.license}</p>
                      <p className="text-xs text-gray-500 font-medium">{selectedDriver.licenseCode}</p>
                    </div>
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-emerald-200/50">
                    <span className="text-[9px] font-bold text-emerald-700/70 uppercase tracking-widest">Expiration</span>
                    <span className="text-xs font-bold text-emerald-900">12 Sep 2028</span>
                  </div>
                </div>

                <div className="border border-emerald-200 bg-emerald-50/30 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h5 className="text-[10px] font-black text-emerald-800 uppercase tracking-wider">Medical Certificate</h5>
                      <p className="text-sm font-bold text-gray-900 mt-1">Fitness for Duty</p>
                      <p className="text-xs text-gray-500 font-medium">Dept. Transport</p>
                    </div>
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-emerald-200/50">
                    <span className="text-[9px] font-bold text-emerald-700/70 uppercase tracking-widest">Expiration</span>
                    <span className="text-xs font-bold text-emerald-900">15 Oct 2026</span>
                  </div>
                </div>

                <div className="pt-2">
                  <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Special Certifications</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center border border-gray-150 rounded-lg p-3">
                      <span className="text-xs font-semibold text-gray-700">MSIC Access</span>
                      <span className="px-2 py-0.5 text-[9px] font-black bg-emerald-100 text-emerald-800 rounded">ACTIVE</span>
                    </div>
                    <div className="flex justify-between items-center border border-gray-150 rounded-lg p-3">
                      <span className="text-xs font-semibold text-gray-700">Dangerous Goods (DG)</span>
                      <span className="px-2 py-0.5 text-[9px] font-black bg-emerald-100 text-emerald-800 rounded">ACTIVE</span>
                    </div>
                    <div className="flex justify-between items-center border border-gray-150 rounded-lg p-3">
                      <span className="text-xs font-semibold text-gray-700">Construction White Card</span>
                      <span className="px-2 py-0.5 text-[9px] font-black bg-emerald-100 text-emerald-800 rounded">ACTIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PERMISSION SETTINGS */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <Shield size={14} className="text-gray-400" />
                <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-800">Permission Settings</h4>
              </div>
              <div className="bg-purple-50/50 border border-purple-100 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <h5 className="text-sm font-bold text-gray-900">Can Edit Loads</h5>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">Allows driver to modify<br />load items and details</p>
                </div>
                <span className="px-2 py-1 text-[9px] font-black bg-purple-100 text-purple-700 rounded uppercase tracking-wider">AUTHORIZED</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* KPI Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-150 text-center shadow-xs">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Delivered</p>
                <p className="text-2xl font-black text-gray-900">284</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-150 text-center shadow-xs">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">On-Time</p>
                <p className="text-2xl font-black text-emerald-600">96.2%</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-150 text-center shadow-xs">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Rating</p>
                <p className="text-2xl font-black text-yellow-500">4.8 <Star size={14} className="inline mb-1" fill="currentColor" /></p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-150 text-center shadow-xs">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Delays</p>
                <p className="text-2xl font-black text-red-500">11</p>
              </div>
            </div>

            {/* LIVE ASSIGNMENT */}
            <div className="bg-white rounded-2xl border border-emerald-400 p-6 shadow-md relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-400"></div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <TruckIcon size={14} className="text-emerald-500" />
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-emerald-700">Live Assignment</h4>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-black bg-emerald-50 text-emerald-600 rounded border border-emerald-200 tracking-wider">ACTIVE</span>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Load Reference</p>
                  <p className="text-xl font-black text-gray-900">SHP-20481</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Current ETA</p>
                  <p className="text-xl font-black text-gray-900 flex items-center justify-end gap-1"><Clock size={16} className="text-yellow-500" /> 3:45 PM</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5 mb-6 border border-gray-100">
                <div className="flex items-start gap-4 mb-4">
                  <MapPin size={16} className="text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Route Path</p>
                    <p className="text-sm font-bold text-gray-800">Sydney Port <ChevronRight size={12} className="inline mx-1 text-gray-400" /> Blacktown DC</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-4 h-4 rounded-full border-2 border-yellow-400 flex items-center justify-center mt-0.5"><div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div></div>
                  <div>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Payload Measurement</p>
                    <p className="text-sm font-bold text-gray-800">18.4t</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Route Progress</p>
                  <p className="text-[10px] font-black text-emerald-600">85% COMPLETE</p>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>

            {/* JOB HISTORY */}
            <div className="bg-white rounded-2xl border border-gray-150 shadow-xs">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Activity size={14} className="text-gray-400" />
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-800">Job History</h4>
                </div>
                <button className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer">VIEW ALL</button>
              </div>
              <div className="divide-y divide-gray-50">
                <div className="p-4 sm:px-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-black text-gray-900">SHP-20481</p>
                    <p className="text-xs text-gray-500 mt-0.5 font-medium">Sydney Port <ChevronRight size={10} className="inline mx-1 text-gray-400" /> Blacktown DC</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-orange-600 tracking-wider">IN TRANSIT</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-0.5 uppercase">TODAY</p>
                  </div>
                </div>
                <div className="p-4 sm:px-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-black text-gray-900">SHP-20477</p>
                    <p className="text-xs text-gray-500 mt-0.5 font-medium">Chullora DC <ChevronRight size={10} className="inline mx-1 text-gray-400" /> Richmond Depot</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-emerald-600 tracking-wider">DELIVERED</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-0.5 uppercase">YESTERDAY</p>
                  </div>
                </div>
                <div className="p-4 sm:px-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-black text-gray-900">SHP-20469</p>
                    <p className="text-xs text-gray-500 mt-0.5 font-medium">Port Botany <ChevronRight size={10} className="inline mx-1 text-gray-400" /> Penrith Depot</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-emerald-600 tracking-wider">DELIVERED</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-0.5 uppercase">05 APR</p>
                  </div>
                </div>
                <div className="p-4 sm:px-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-black text-gray-900">SHP-20461</p>
                    <p className="text-xs text-gray-500 mt-0.5 font-medium">Blacktown DC <ChevronRight size={10} className="inline mx-1 text-gray-400" /> Newcastle Depot</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-emerald-600 tracking-wider">DELIVERED</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-0.5 uppercase">04 APR</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showAddForm) {
    return (
      <div className="p-4 sm:p-8 text-left bg-gray-50/50 min-h-screen">
        {/* Header cockpit */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-gray-200 pb-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors text-gray-600 cursor-pointer shadow-xs"
            >
              <ChevronLeft size={16} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-gray-900 tracking-tight">Add New Driver</h1>
                <span className="px-2 py-0.5 text-[9px] font-black bg-emerald-100 text-emerald-800 rounded">NEW</span>
              </div>
              <p className="text-gray-500 text-xs mt-0.5">Register a new fleet operator with full profile, documents, and work setup.</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-5 py-2.5 border border-gray-200 bg-white hover:bg-gray-50 rounded-xl text-xs font-extrabold text-gray-500 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddDriver}
              style={{ color: '#000000', backgroundColor: '#eab308' }}
              className="px-5 py-2.5 text-gray-950 font-black rounded-xl text-xs hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer shadow-md hover:shadow-yellow-500/10"
            >
              <CheckCircle2 size={14} />
              Save Driver
            </button>
          </div>
        </div>

        <form onSubmit={handleAddDriver} className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {/* Left Column: Personal, License, Emergency Contacts */}
          <div className="lg:col-span-2 space-y-6">
            {/* PERSONAL INFORMATION Card */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-1.5 bg-yellow-50 text-yellow-500 rounded-lg"><Users size={16} /></div>
                <div>
                  <h3 className="text-xs font-black text-gray-800 uppercase tracking-wider">Personal Information</h3>
                  <span className="text-[10px] text-gray-400 block mt-0.5">BASIC IDENTITY AND CONTACT DETAILS</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Full Legal Name *</label>
                  <div className="relative">
                    <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input
                      type="text" required placeholder="e.g. Jack Taylor"
                      value={newDriver.name} onChange={(e) => setNewDriver({ ...newDriver, name: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address *</label>
                    <div className="relative">
                      <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input
                        type="email" required placeholder="driver@company.com"
                        value={newDriver.email} onChange={(e) => setNewDriver({ ...newDriver, email: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Mobile Phone *</label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input
                        type="text" required placeholder="+61 412 000 000"
                        value={newDriver.phone} onChange={(e) => setNewDriver({ ...newDriver, phone: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Date of Birth *</label>
                    <input
                      type="date" required
                      value={newDriver.dob} onChange={(e) => setNewDriver({ ...newDriver, dob: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-yellow-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">National ID / Passport</label>
                    <input
                      type="text" placeholder="ID or passport number"
                      value={newDriver.nationalId} onChange={(e) => setNewDriver({ ...newDriver, nationalId: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Home Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input
                      type="text" placeholder="Full residential address"
                      value={newDriver.address} onChange={(e) => setNewDriver({ ...newDriver, address: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* LICENSE & CERTIFICATIONS Card */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-1.5 bg-blue-50 text-blue-500 rounded-lg"><FileText size={16} /></div>
                <div>
                  <h3 className="text-xs font-black text-gray-800 uppercase tracking-wider">License & Certifications</h3>
                  <span className="text-[10px] text-gray-400 block mt-0.5">DRIVING CREDENTIALS AND COMPLIANCE DOCUMENTS</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">License Class *</label>
                  <select
                    value={newDriver.licenseClass} onChange={(e) => setNewDriver({ ...newDriver, licenseClass: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                  >
                    <option>NSW - HC (Heavy Combination)</option>
                    <option>NSW - MC (Multi Combination)</option>
                    <option>VIC - HR (Heavy Rigid)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">License Number *</label>
                    <input
                      type="text" required placeholder="e.g. HR-4412"
                      value={newDriver.licenseNumber} onChange={(e) => setNewDriver({ ...newDriver, licenseNumber: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">License Expiry Date *</label>
                    <input
                      type="date" required
                      value={newDriver.licenseExpiry} onChange={(e) => setNewDriver({ ...newDriver, licenseExpiry: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Medical Certificate Expiry</label>
                    <input
                      type="date"
                      value={newDriver.medicalExpiry} onChange={(e) => setNewDriver({ ...newDriver, medicalExpiry: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Years of Experience</label>
                    <input
                      type="number" placeholder="e.g. 5"
                      value={newDriver.experience} onChange={(e) => setNewDriver({ ...newDriver, experience: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">Special Certifications & Access</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                      <input
                        type="checkbox" checked={newDriver.msic} onChange={(e) => setNewDriver({ ...newDriver, msic: e.target.checked })}
                        className="rounded text-yellow-400 focus:ring-yellow-400"
                      />
                      <span>MSIC Access (Maritime Security Identification Card)</span>
                    </label>
                    <label className="flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                      <input
                        type="checkbox" checked={newDriver.dg} onChange={(e) => setNewDriver({ ...newDriver, dg: e.target.checked })}
                        className="rounded text-yellow-400 focus:ring-yellow-400"
                      />
                      <span>Dangerous Goods (DG) Certificate</span>
                    </label>
                    <label className="flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                      <input
                        type="checkbox" checked={newDriver.whitecard} onChange={(e) => setNewDriver({ ...newDriver, whitecard: e.target.checked })}
                        className="rounded text-yellow-400 focus:ring-yellow-400"
                      />
                      <span>Construction White Card (General Construction Induction)</span>
                    </label>
                  </div>
                </div>

                {/* Upload Buttons */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2">ID / License — Front</span>
                    <button type="button" className="w-full py-2 bg-gray-50 border border-dashed border-gray-300 hover:bg-gray-100 rounded-xl text-xs font-bold text-gray-500 cursor-pointer flex items-center justify-center gap-1.5 transition-colors">
                      <Upload size={13} /> Upload front scan
                    </button>
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2">ID / License — Back</span>
                    <button type="button" className="w-full py-2 bg-gray-50 border border-dashed border-gray-300 hover:bg-gray-100 rounded-xl text-xs font-bold text-gray-500 cursor-pointer flex items-center justify-center gap-1.5 transition-colors">
                      <Upload size={13} /> Upload back scan
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* EMERGENCY CONTACT Card */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-1.5 bg-red-50 text-red-500 rounded-lg">❤️</div>
                <div>
                  <h3 className="text-xs font-black text-gray-800 uppercase tracking-wider">Emergency Contact</h3>
                  <span className="text-[10px] text-gray-400 block mt-0.5">NEXT OF KIN OR EMERGENCY PERSON</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Contact Name *</label>
                    <div className="relative">
                      <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input
                        type="text" required placeholder="Full name"
                        value={newDriver.emergencyName} onChange={(e) => setNewDriver({ ...newDriver, emergencyName: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Relationship</label>
                    <select
                      value={newDriver.emergencyRelationship} onChange={(e) => setNewDriver({ ...newDriver, emergencyRelationship: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                    >
                      <option>Spouse</option>
                      <option>Parent</option>
                      <option>Sibling</option>
                      <option>Friend</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Contact Phone *</label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input
                        type="text" required placeholder="+61 400 000 000"
                        value={newDriver.emergencyPhone} onChange={(e) => setNewDriver({ ...newDriver, emergencyPhone: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Contact Email</label>
                    <div className="relative">
                      <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input
                        type="email" placeholder="email@example.com"
                        value={newDriver.emergencyEmail} onChange={(e) => setNewDriver({ ...newDriver, emergencyEmail: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Photo, Setup, Permissions, Banking */}
          <div className="space-y-6">
            {/* PROFILE PHOTO Card */}
            <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs text-center">
              <div className="flex items-center gap-2 mb-6">
                <Camera size={14} className="text-gray-400" />
                <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-800">Profile Photo</h4>
              </div>

              <div className="border-2 border-dashed border-gray-200 hover:border-yellow-400 transition-colors rounded-2xl p-6 bg-gray-50/50 flex flex-col items-center justify-center cursor-pointer">
                <Camera size={28} className="text-gray-300 mb-2" />
                <span className="text-xs font-bold text-gray-700 block">Upload Driver Photo</span>
                <span className="text-[9px] text-gray-400 block mt-1">JPEG OR PNG — MAX 5MB</span>
              </div>
            </div>

            {/* WORK SETUP Card */}
            <div
              style={{ backgroundColor: '#0B0B0B' }}
              className="rounded-2xl p-5 border border-white/5 shadow-md text-left"
            >
              <div className="flex items-center gap-2 mb-6 text-yellow-500">
                <Wrench size={14} />
                <h4 className="text-[10px] font-black uppercase tracking-wider">Work Setup</h4>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Assigned Depot *</label>
                  <select
                    value={newDriver.depot} onChange={(e) => setNewDriver({ ...newDriver, depot: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-xs focus:outline-none"
                  >
                    <option className="bg-gray-950">Sydney Central Depot</option>
                    <option className="bg-gray-950">Melbourne Depot</option>
                    <option className="bg-gray-950">Brisbane Port Branch</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Employment Type</label>
                  <select
                    value={newDriver.employmentType} onChange={(e) => setNewDriver({ ...newDriver, employmentType: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-xs focus:outline-none"
                  >
                    <option className="bg-gray-950">Full-time Permanent</option>
                    <option className="bg-gray-950">Contractor</option>
                    <option className="bg-gray-950">Casual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Default Shift</label>
                  <select
                    value={newDriver.shift} onChange={(e) => setNewDriver({ ...newDriver, shift: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-xs focus:outline-none"
                  >
                    <option className="bg-gray-950">Morning (06:00 - 14:00)</option>
                    <option className="bg-gray-950">Afternoon (14:00 - 22:00)</option>
                    <option className="bg-gray-950">Night (22:00 - 06:00)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Start Date</label>
                  <input
                    type="date"
                    value={newDriver.startDate} onChange={(e) => setNewDriver({ ...newDriver, startDate: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-xs focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* APP & PERMISSIONS Card */}
            <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs text-left">
              <div className="flex items-center gap-2 mb-6 text-gray-800">
                <Shield size={14} className="text-gray-400" />
                <h4 className="text-[10px] font-black uppercase tracking-wider">App & Permissions</h4>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <strong className="text-xs font-bold text-gray-900 block">Can Edit Loads</strong>
                    <span className="text-[10px] text-gray-400 block mt-0.5 leading-relaxed">
                      Granting this allows the driver to modify vehicle details, stock numbers, and cargo items in active loads.
                    </span>
                  </div>
                  <input
                    type="checkbox" checked={newDriver.canEditLoads} onChange={(e) => setNewDriver({ ...newDriver, canEditLoads: e.target.checked })}
                    className="rounded text-yellow-400 focus:ring-yellow-400 w-4 h-4 cursor-pointer mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-50">
                  <button
                    type="button"
                    style={{ color: '#000000', backgroundColor: '#facc15' }}
                    className="py-1.5 rounded-lg text-[10px] font-black cursor-pointer hover:bg-yellow-500 transition-colors"
                  >
                    SMS Invite
                  </button>
                  <button type="button" className="py-1.5 border border-gray-200 rounded-lg text-[10px] font-extrabold text-gray-500 hover:bg-gray-50 transition-colors">
                    Email Invite
                  </button>
                </div>
              </div>
            </div>

            {/* BANK & PAYROLL Card */}
            <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs text-left">
              <div className="flex items-center gap-2 mb-6 text-gray-800">
                <Building size={14} className="text-gray-400" />
                <h4 className="text-[10px] font-black uppercase tracking-wider">Bank & Payroll</h4>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Bank Name</label>
                  <input
                    type="text" placeholder="e.g. Commonwealth Bank"
                    value={newDriver.bankName} onChange={(e) => setNewDriver({ ...newDriver, bankName: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">BSB Number</label>
                    <input
                      type="text" placeholder="062-000"
                      value={newDriver.bsb} onChange={(e) => setNewDriver({ ...newDriver, bsb: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Account Number</label>
                    <input
                      type="text" placeholder="1234 5678"
                      value={newDriver.accountNumber} onChange={(e) => setNewDriver({ ...newDriver, accountNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance Footer Warning */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-[10px] text-yellow-800 space-y-1">
              <strong className="block">⚠️ Compliance Notice</strong>
              <p className="leading-relaxed">All driver profiles are subject to verification. Documents will be reviewed within 24-48 hours before activation.</p>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-gray-700 font-bold justify-start py-2">
              <input
                type="checkbox" required checked={newDriver.confirmed} onChange={(e) => setNewDriver({ ...newDriver, confirmed: e.target.checked })}
                className="rounded text-yellow-400 focus:ring-yellow-400 cursor-pointer"
              />
              <span>I CONFIRM ALL DETAILS ARE CORRECT AND VERIFIED</span>
            </label>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="p-2 sm:p-6 text-left">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gray-100 rounded-xl text-gray-800 shadow-xs">
            <Users size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Drivers</h1>
            <p className="text-gray-500 text-sm mt-0.5">Manage fleet vehicle operators, credentials, and deployment zones.</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          style={{ color: '#ffffff', backgroundColor: '#eab308' }}
          className="hover:scale-[1.02] active:scale-[0.98] text-gray-900 font-extrabold py-2.5 px-5 rounded-xl transition-all flex items-center gap-2 text-sm cursor-pointer shadow-md hover:shadow-yellow-500/20"
        >
          <Plus size={16} strokeWidth={2.5} />
          New Driver
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-gray-150 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">On Duty Now</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">18</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-500"><UserPlus size={18} /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-150 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Active Trips</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">12</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-500"><TruckIcon size={18} /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-150 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Avg Rating</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">4.85 ★</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-500"><Star size={18} /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-150 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Alerts</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">02</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-red-50 text-red-500"><AlertCircle size={18} /></div>
        </div>
      </div>

      {/* Filters & Table */}
      <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input
              type="text"
              placeholder="Search drivers or regions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs w-full focus:outline-none focus:ring-1 focus:ring-yellow-400"
            />
          </div>
          <select className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-white focus:outline-none cursor-pointer">
            <option>Sort: Driver Name</option>
          </select>
        </div>

        <div className="overflow-x-auto min-w-0">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-xs font-medium text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4 font-medium">Identity & ID</th>
                <th className="py-3 px-4 font-medium">Credentials</th>
                <th className="py-3 px-4 font-medium">Primary Region</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(d => (
                <tr key={d.id} className="text-xs hover:bg-gray-50/50 transition-colors duration-200 group">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img src={d.img} alt={d.name} className="w-9 h-9 rounded-lg object-cover border border-gray-200" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-gray-900 group-hover:text-yellow-600 transition-colors">{d.name}</span>
                          {d.badge && (
                            <span className="px-1.5 py-0.5 text-[8px] font-black text-indigo-600 bg-indigo-50 border border-indigo-200 rounded tracking-wider">{d.badge}</span>
                          )}
                        </div>
                        <span className="text-[10px] text-gray-400 font-medium mt-0.5 block">{d.id} · {d.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <strong className="block text-gray-900 font-semibold">{d.license}</strong>
                    <span className="text-[10px] text-gray-400 font-medium block mt-0.5">{d.licenseCode}</span>
                  </td>
                  <td className="py-4 px-4 font-semibold text-gray-700">{d.region}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded border ${d.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                      d.status === 'ON TRIP' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                        'bg-red-50 text-red-600 border-red-200'
                      }`}>{d.status}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button onClick={() => setSelectedDriver(d)} className="px-4 py-1.5 border border-gray-200 hover:bg-gray-100 rounded-lg text-xs font-semibold text-gray-800 transition-colors cursor-pointer">
                      MANAGE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ===== OPERATIONS: CUSTOMERS DASHBOARD VIEW =====
const CustomersDashboardView = () => {
  const [isAddCustomerOpen, setIsAddCustomerOpen] = React.useState(false);
  const [isImportOpen, setIsImportOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState(null);

  // Filter States
  const [selectedCustomer, setSelectedCustomer] = React.useState(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('All Status');
  const [typeFilter, setTypeFilter] = React.useState('All Types');
  const [moduleFilter, setModuleFilter] = React.useState('All Modules');
  const [termsFilter, setTermsFilter] = React.useState('All Terms');
  const [managerFilter, setManagerFilter] = React.useState('All Managers');

  const toggleDropdown = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const initialCustomersData = [
    { id: 10, name: 'FreightCo', abn: '68 961 770 797', type: 'Business', typeColor: 'blue', contactName: 'Casey Davis', email: 'casey.davis@example.com', phone: '0415 166 693', modules: [<Truck size={18} />, <Box size={18} />, ], moduleList: ["General Freight","Warehousing"], moduleExtra: '', terms: '14 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '95', rev: '$669,590', icon: 'FR' },
    { id: 11, name: 'Speedy Logistics', abn: '35 903 976 656', type: 'Corporate', typeColor: 'indigo', contactName: 'Morgan Brown', email: 'morgan.brown@example.com', phone: '0483 561 533', modules: [<Truck size={18} />, <Box size={18} />, ], moduleList: ["General Freight","Warehousing"], moduleExtra: '', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '25', rev: '$895,429', icon: 'SP' },
    { id: 12, name: 'Apex Transport', abn: '15 285 448 181', type: 'Business', typeColor: 'blue', contactName: 'Casey Doe', email: 'casey.doe@example.com', phone: '0478 711 869', modules: [<Car size={18} />, ], moduleList: ["Car Carrying"], moduleExtra: '', terms: '7 Days EOM', manager: 'Sarah Mitchell', status: 'Inactive', statusColor: 'rose', loads: '97', rev: '$393,663', icon: 'AP' },
    { id: 13, name: 'BlueWave Lines', abn: '39 310 255 839', type: 'Business', typeColor: 'blue', contactName: 'Alex Brown', email: 'alex.brown@example.com', phone: '0466 545 768', modules: [<AlertTriangle size={18} />, ], moduleList: ["Dangerous Goods"], moduleExtra: '', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Suspended', statusColor: 'amber', loads: '80', rev: '$108,685', icon: 'BL' },
    { id: 14, name: 'Continental Movers', abn: '18 460 423 451', type: 'Corporate', typeColor: 'indigo', contactName: 'Casey Brown', email: 'casey.brown@example.com', phone: '0452 192 690', modules: [<AlertTriangle size={18} />, <Box size={18} />, ], moduleList: ["Dangerous Goods","Warehousing"], moduleExtra: '', terms: '14 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '11', rev: '$174,726', icon: 'CO' },
    { id: 15, name: 'Dynamic Hauling', abn: '56 177 771 113', type: 'Corporate', typeColor: 'indigo', contactName: 'Chris Jackson', email: 'chris.jackson@example.com', phone: '0493 502 999', modules: [<Car size={18} />, <AlertTriangle size={18} />, <Box size={18} />, ], moduleList: ["Car Carrying","Warehousing","Dangerous Goods"], moduleExtra: '', terms: '7 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '0', rev: '$504,446', icon: 'DY' },
    { id: 16, name: 'EcoTransit', abn: '35 775 179 507', type: 'Business', typeColor: 'blue', contactName: 'John Doe', email: 'john.doe@example.com', phone: '0448 611 973', modules: [<Car size={18} />, <Truck size={18} />, ], moduleList: ["Car Carrying","General Freight"], moduleExtra: '', terms: '7 Days EOM', manager: 'Sarah Mitchell', status: 'Suspended', statusColor: 'amber', loads: '22', rev: '$580,275', icon: 'EC' },
    { id: 17, name: 'FastTrack Carriers', abn: '67 400 545 831', type: 'Corporate', typeColor: 'indigo', contactName: 'Chris Wilson', email: 'chris.wilson@example.com', phone: '0457 755 899', modules: [<Car size={18} />, <Truck size={18} />, <Box size={18} />, ], moduleList: ["Warehousing","Car Carrying","General Freight"], moduleExtra: '', terms: '14 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '37', rev: '$613,902', icon: 'FA' },
    { id: 18, name: 'GreenLine Supply', abn: '70 754 284 117', type: 'Business', typeColor: 'blue', contactName: 'Chris Brown', email: 'chris.brown@example.com', phone: '0414 639 235', modules: [<Car size={18} />, ], moduleList: ["Car Carrying"], moduleExtra: '', terms: '14 Days EOM', manager: 'Mike Thompson', status: 'Suspended', statusColor: 'amber', loads: '85', rev: '$185,976', icon: 'GR' },
    { id: 19, name: 'Horizon Freight', abn: '83 625 833 230', type: 'Business', typeColor: 'blue', contactName: 'Morgan Jackson', email: 'morgan.jackson@example.com', phone: '0466 643 262', modules: [<Car size={18} />, <Truck size={18} />, <Box size={18} />, ], moduleList: ["General Freight","Car Carrying","Warehousing"], moduleExtra: '', terms: '30 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '14', rev: '$908,465', icon: 'HO' },
    { id: 20, name: 'InterCity Express', abn: '79 369 629 421', type: 'Business', typeColor: 'blue', contactName: 'Jordan Doe', email: 'jordan.doe@example.com', phone: '0448 839 948', modules: [<Car size={18} />, ], moduleList: ["Car Carrying"], moduleExtra: '', terms: '30 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '98', rev: '$977,576', icon: 'IN' },
    { id: 21, name: 'JetStream Logistics', abn: '35 756 110 302', type: 'Corporate', typeColor: 'indigo', contactName: 'Sam Smith', email: 'sam.smith@example.com', phone: '0442 478 567', modules: [<Car size={18} />, ], moduleList: ["Car Carrying"], moduleExtra: '', terms: '7 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '72', rev: '$177,886', icon: 'JE' },
    { id: 22, name: 'Keystone Transport', abn: '85 720 750 870', type: 'Corporate', typeColor: 'indigo', contactName: 'Jane Moore', email: 'jane.moore@example.com', phone: '0460 100 720', modules: [<Car size={18} />, ], moduleList: ["Car Carrying"], moduleExtra: '', terms: '30 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '6', rev: '$726,526', icon: 'KE' },
    { id: 23, name: 'Liberty Haulage', abn: '86 181 354 562', type: 'Corporate', typeColor: 'indigo', contactName: 'Taylor Anderson', email: 'taylor.anderson@example.com', phone: '0447 468 317', modules: [<Car size={18} />, <Truck size={18} />, ], moduleList: ["Car Carrying","General Freight"], moduleExtra: '', terms: '30 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '28', rev: '$170,542', icon: 'LI' },
    { id: 24, name: 'Metro Transit', abn: '51 416 780 201', type: 'Business', typeColor: 'blue', contactName: 'Pat Thomas', email: 'pat.thomas@example.com', phone: '0486 254 192', modules: [<Truck size={18} />, ], moduleList: ["General Freight"], moduleExtra: '', terms: '30 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '38', rev: '$897,762', icon: 'ME' },
    { id: 25, name: 'NextGen Logistics', abn: '12 743 642 971', type: 'Business', typeColor: 'blue', contactName: 'Chris Taylor', email: 'chris.taylor@example.com', phone: '0465 780 590', modules: [<Car size={18} />, ], moduleList: ["Car Carrying"], moduleExtra: '', terms: '14 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '62', rev: '$923,669', icon: 'NE' },
    { id: 26, name: 'Omega Freight', abn: '16 721 861 158', type: 'Business', typeColor: 'blue', contactName: 'John Doe', email: 'john.doe@example.com', phone: '0438 126 806', modules: [<Car size={18} />, <Truck size={18} />, <AlertTriangle size={18} />, ], moduleList: ["Dangerous Goods","Car Carrying","General Freight"], moduleExtra: '', terms: '14 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '51', rev: '$975,339', icon: 'OM' },
    { id: 27, name: 'Prime Carriers', abn: '45 761 648 958', type: 'Business', typeColor: 'blue', contactName: 'Taylor Taylor', email: 'taylor.taylor@example.com', phone: '0449 533 388', modules: [<Car size={18} />, <AlertTriangle size={18} />, <Box size={18} />, ], moduleList: ["Dangerous Goods","Warehousing","Car Carrying"], moduleExtra: '', terms: '7 Days EOM', manager: 'David Wilson', status: 'Inactive', statusColor: 'rose', loads: '68', rev: '$762,180', icon: 'PR' },
    { id: 28, name: 'Quest Logistics', abn: '97 204 782 699', type: 'Corporate', typeColor: 'indigo', contactName: 'Pat Smith', email: 'pat.smith@example.com', phone: '0410 926 337', modules: [<Truck size={18} />, ], moduleList: ["General Freight"], moduleExtra: '', terms: '14 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '82', rev: '$618,947', icon: 'QU' },
    { id: 29, name: 'Rapid Transit Co', abn: '60 581 651 343', type: 'Corporate', typeColor: 'indigo', contactName: 'Pat Anderson', email: 'pat.anderson@example.com', phone: '0432 498 839', modules: [<AlertTriangle size={18} />, ], moduleList: ["Dangerous Goods"], moduleExtra: '', terms: '7 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '64', rev: '$106,869', icon: 'RA' },
    { id: 30, name: 'StarLine Freight', abn: '50 759 215 325', type: 'Corporate', typeColor: 'indigo', contactName: 'Pat Smith', email: 'pat.smith@example.com', phone: '0456 513 548', modules: [<AlertTriangle size={18} />, <Box size={18} />, ], moduleList: ["Dangerous Goods","Warehousing"], moduleExtra: '', terms: '14 Days EOM', manager: 'Mike Thompson', status: 'Suspended', statusColor: 'amber', loads: '50', rev: '$107,220', icon: 'ST' },
    { id: 31, name: 'TopGear Logistics', abn: '12 440 996 424', type: 'Corporate', typeColor: 'indigo', contactName: 'Taylor Davis', email: 'taylor.davis@example.com', phone: '0412 342 638', modules: [<AlertTriangle size={18} />, ], moduleList: ["Dangerous Goods"], moduleExtra: '', terms: '14 Days EOM', manager: 'Mike Thompson', status: 'Suspended', statusColor: 'amber', loads: '26', rev: '$490,438', icon: 'TO' },
    { id: 32, name: 'Universal Hauling', abn: '63 645 976 873', type: 'Business', typeColor: 'blue', contactName: 'John Brown', email: 'john.brown@example.com', phone: '0493 189 376', modules: [<Car size={18} />, ], moduleList: ["Car Carrying"], moduleExtra: '', terms: '7 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '51', rev: '$597,184', icon: 'UN' },
    { id: 33, name: 'Vanguard Transport', abn: '70 822 267 766', type: 'Corporate', typeColor: 'indigo', contactName: 'Chris Brown', email: 'chris.brown@example.com', phone: '0469 122 400', modules: [<Car size={18} />, <Truck size={18} />, <AlertTriangle size={18} />, ], moduleList: ["Dangerous Goods","General Freight","Car Carrying"], moduleExtra: '', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '89', rev: '$760,227', icon: 'VA' },
    { id: 34, name: 'WestCoast Express', abn: '99 556 114 847', type: 'Business', typeColor: 'blue', contactName: 'Jordan Wilson', email: 'jordan.wilson@example.com', phone: '0414 108 497', modules: [<Box size={18} />, ], moduleList: ["Warehousing"], moduleExtra: '', terms: '14 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '20', rev: '$880,578', icon: 'WE' },
    { id: 35, name: 'Xpress Logistics', abn: '54 305 770 181', type: 'Corporate', typeColor: 'indigo', contactName: 'Casey Moore', email: 'casey.moore@example.com', phone: '0454 675 345', modules: [<Truck size={18} />, <AlertTriangle size={18} />, ], moduleList: ["General Freight","Dangerous Goods"], moduleExtra: '', terms: '7 Days EOM', manager: 'Sarah Mitchell', status: 'Inactive', statusColor: 'rose', loads: '58', rev: '$540,320', icon: 'XP' },
    { id: 36, name: 'Yellow Cab Freight', abn: '98 207 388 691', type: 'Business', typeColor: 'blue', contactName: 'Taylor Doe', email: 'taylor.doe@example.com', phone: '0488 349 229', modules: [<Truck size={18} />, <Box size={18} />, ], moduleList: ["Warehousing","General Freight"], moduleExtra: '', terms: '30 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '98', rev: '$838,512', icon: 'YE' },
    { id: 37, name: 'Zenith Logistics', abn: '28 662 869 744', type: 'Business', typeColor: 'blue', contactName: 'Sam Moore', email: 'sam.moore@example.com', phone: '0487 149 150', modules: [<Truck size={18} />, <AlertTriangle size={18} />, ], moduleList: ["Dangerous Goods","General Freight"], moduleExtra: '', terms: '14 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '3', rev: '$302,695', icon: 'ZE' },
    { id: 38, name: 'Aero Freight', abn: '30 104 562 257', type: 'Corporate', typeColor: 'indigo', contactName: 'Morgan Thomas', email: 'morgan.thomas@example.com', phone: '0452 901 887', modules: [<Car size={18} />, ], moduleList: ["Car Carrying"], moduleExtra: '', terms: '7 Days EOM', manager: 'David Wilson', status: 'Inactive', statusColor: 'rose', loads: '93', rev: '$713,500', icon: 'AE' },
    { id: 39, name: 'Alpha Carriers', abn: '25 904 896 984', type: 'Corporate', typeColor: 'indigo', contactName: 'Sam Doe', email: 'sam.doe@example.com', phone: '0450 783 428', modules: [<Truck size={18} />, <Box size={18} />, ], moduleList: ["General Freight","Warehousing"], moduleExtra: '', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Suspended', statusColor: 'amber', loads: '98', rev: '$522,629', icon: 'AL' },
    { id: 1, name: 'ABC Motors Pty Ltd', abn: '12 345 678 901', type: 'Corporate', typeColor: 'indigo', contactName: 'John Smith', email: 'john.smith@abcmotors.com.au', phone: '0401 234 567', modules: [<Car size={18} />, <Truck size={18} />, <ArrowDownRight size={18} />], moduleList: ['Car Carrying', 'General Freight'], moduleExtra: '+1', terms: '30 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '42', rev: '$2,480,650', icon: 'MC' },
    { id: 2, name: 'Global Retail Group', abn: '98 765 432 109', type: 'Corporate', typeColor: 'indigo', contactName: 'Michael Chen', email: 'michael.chen@globalretail.com', phone: '0412 345 678', modules: [<Truck size={18} />, <ArrowDownRight size={18} />], moduleList: ['General Freight'], moduleExtra: '+2', terms: '14 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '35', rev: '$1,560,200', icon: <Globe size={18} /> },
    { id: 3, name: 'Luxury Auto Imports', abn: '11 222 333 444', type: 'Business', typeColor: 'blue', contactName: 'Emma Davis', email: 'emma@luxuryauto.com.au', phone: '0403 456 789', modules: [<Car size={18} />], moduleList: ['Car Carrying'], moduleExtra: '', terms: '30 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '28', rev: '$980,500', icon: <Car size={18} /> },
    { id: 4, name: 'BuildCo Supplies', abn: '67 890 123 456', type: 'Corporate', typeColor: 'indigo', contactName: 'Robert Brown', email: 'robert.brown@buildco.com.au', phone: '0415 567 890', modules: [<Car size={18} />, <Truck size={18} />, <ArrowDownRight size={18} />], moduleList: ['Car Carrying', 'General Freight'], moduleExtra: '+1', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '24', rev: '$875,430', icon: <Box size={18} /> },
    { id: 5, name: 'ChemSafe Solutions', abn: '55 666 777 888', type: 'Business', typeColor: 'blue', contactName: 'Linda White', email: 'linda@chemsafe.com.au', phone: '0416 678 901', modules: [<AlertTriangle size={18} />], moduleList: ['Dangerous Goods'], moduleExtra: '', terms: '7 Days EOM', manager: 'David Wilson', status: 'Active', statusColor: 'emerald', loads: '18', rev: '$630,120', icon: <AlertTriangle size={18} /> },
    { id: 6, name: 'Premium Motors', abn: '44 555 666 777', type: 'Business', typeColor: 'blue', contactName: 'James Wilson', email: 'james@premiummotors.com.au', phone: '0402 789 012', modules: [<Car size={18} />, <Truck size={18} />, <ArrowDownRight size={18} />], moduleList: ['Car Carrying', 'General Freight'], moduleExtra: '', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Inactive', statusColor: 'rose', loads: '6', rev: '$210,300', icon: <AlertCircle size={18} /> },
    { id: 7, name: 'National Foods', abn: '33 222 111 000', type: 'Corporate', typeColor: 'indigo', contactName: 'Daniel Lee', email: 'daniel.lee@nationalfoods.com', phone: '0417 890 123', modules: [<Car size={18} />, <Truck size={18} />, <ArrowDownRight size={18} />], moduleList: ['Car Carrying', 'General Freight'], moduleExtra: '+1', terms: '14 Days EOM', manager: 'Sarah Mitchell', status: 'Active', statusColor: 'emerald', loads: '16', rev: '$525,800', icon: <Box size={18} /> },
    { id: 8, name: 'Sunshine Car Rentals', abn: '29 888 777 666', type: 'Business', typeColor: 'blue', contactName: 'Olivia Green', email: 'olivia@sunshinecars.com.au', phone: '0418 901 234', modules: [<Car size={18} />], moduleList: ['Car Carrying'], moduleExtra: '', terms: '30 Days EOM', manager: 'Mike Thompson', status: 'Active', statusColor: 'emerald', loads: '14', rev: '$410,600', icon: <Car size={18} /> },
  ];

  const filteredCustomers = initialCustomersData.filter(cust => {
    let match = true;
    if (searchQuery) {
      match = match && (cust.name.toLowerCase().includes(searchQuery.toLowerCase()) || cust.abn.includes(searchQuery));
    }
    if (statusFilter !== 'All Status') {
      match = match && cust.status === statusFilter;
    }
    if (typeFilter !== 'All Types') {
      match = match && cust.type === typeFilter;
    }
    if (moduleFilter !== 'All Modules') {
      match = match && cust.moduleList.includes(moduleFilter);
    }
    if (termsFilter !== 'All Terms') {
      match = match && cust.terms === termsFilter;
    }
    if (managerFilter !== 'All Managers') {
      match = match && cust.manager === managerFilter;
    }
    return match;
  });

  if (selectedCustomer) {
    return <CustomerDetailsView customer={selectedCustomer} onBack={() => setSelectedCustomer(null)} />;
  }

  return (
    <div className="p-4 sm:p-8 text-left min-h-screen bg-slate-50/50">
      
      {/* Modals */}
      <SimpleModal isOpen={isAddCustomerOpen} onClose={() => setIsAddCustomerOpen(false)} title="Add New Customer">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Company Name *</label>
            <input type="text" className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Enter company name" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ABN / ACN</label>
              <input type="text" className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="e.g. 12 345 678 901" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Customer Type</label>
              <select className="w-full p-2 border border-slate-300 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none">
                <option>Corporate</option>
                <option>Business</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <button onClick={() => setIsAddCustomerOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200">Cancel</button>
            <button onClick={() => setIsAddCustomerOpen(false)} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700">Save Customer</button>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal isOpen={isImportOpen} onClose={() => setIsImportOpen(false)} title="Import Customers">
        <div className="text-center p-6 border-2 border-dashed border-slate-300 rounded-lg">
          <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <p className="text-sm text-slate-600 mb-2">Drag and drop your CSV or Excel file here</p>
          <button className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-md hover:bg-indigo-100">Browse Files</button>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button onClick={() => setIsImportOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200">Cancel</button>
        </div>
      </SimpleModal>

      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            Customers
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage your customers, contacts, billing rules and history.</p>
        </div>
        <div className="flex items-center gap-3 relative">
          <button onClick={() => setIsAddCustomerOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-5 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
            <Plus size={16} /> Add Customer
          </button>
          <button onClick={() => setIsImportOpen(true)} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
            Import
          </button>
          <button onClick={() => alert('Exporting customer list to CSV...')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-sm transition-colors">
            Export
          </button>
          <button onClick={() => toggleDropdown('main-actions')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 font-bold py-2 px-3 rounded-lg flex items-center justify-center shadow-sm transition-colors">
            <MoreVertical size={16} />
          </button>
          {activeDropdown === 'main-actions' && (
            <div className="absolute top-12 right-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Manage Billing Rules</button>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">View Permissions</button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Main Content */}
        <div className="xl:col-span-9 space-y-6">
          
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0"><Users size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Total<br/>Customers</p>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-none mb-1">156</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">All time</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0"><CheckCircle size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Active<br/>Customers</p>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-none mb-1">128</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">81.5% of total</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600 shrink-0"><UserPlus size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Customers<br/>(This Month)</p>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-none mb-1">12</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">Newly added</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500 shrink-0"><AlertCircle size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Inactive<br/>Customers</p>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-none mb-1">28</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">17.9% of total</p>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-center transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0"><Award size={18} /></div>
                <p className="text-sm text-slate-500 font-bold leading-tight">Top Customer<br/>(YTD)</p>
              </div>
              <h3 className="text-sm font-bold text-slate-900 leading-tight mb-1 truncate">ABC Motors Pty</h3>
              <p className="text-xs text-slate-500 font-medium mt-1">$2.48M (24.6%)</p>
            </div>
          </div>

          {/* Filters Section */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Search Customers</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="text" placeholder="Search by name, ABN..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-slate-50" />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Status</label>
                <div className="relative">
                  <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 bg-slate-50 appearance-none">
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Suspended</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Customer Type</label>
                <div className="relative">
                  <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 bg-slate-50 appearance-none">
                    <option>All Types</option>
                    <option>Corporate</option>
                    <option>Business</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Transport Modules</label>
                <div className="relative">
                  <select value={moduleFilter} onChange={e => setModuleFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 bg-slate-50 appearance-none">
                    <option>All Modules</option>
                    <option>Car Carrying</option>
                    <option>General Freight</option>
                    <option>Dangerous Goods</option>
                    <option>Warehousing</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Account Manager</label>
                <div className="relative">
                  <select value={managerFilter} onChange={e => setManagerFilter(e.target.value)} className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 bg-slate-50 appearance-none">
                    <option>All Managers</option>
                    <option>Sarah Mitchell</option>
                    <option>David Wilson</option>
                    <option>Mike Thompson</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap items-end gap-4 border-t border-slate-100 pt-4">
              <div className="w-48">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">State</label>
                <div className="relative">
                  <select className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none bg-slate-50 appearance-none">
                    <option>All States</option>
                    <option>NSW</option>
                    <option>VIC</option>
                    <option>QLD</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="w-64">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Created Date</label>
                <div className="relative flex items-center border border-slate-200 rounded-lg text-sm px-3 py-2 bg-slate-50">
                  <span className="text-slate-400 mr-2 text-xs">Start date</span>
                  <span className="text-slate-300 mx-2">&rarr;</span>
                  <span className="text-slate-400 ml-2 text-xs">End date</span>
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>
              <div className="ml-auto">
                <button onClick={() => alert('Opening advanced filters panel...')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 text-sm shadow-sm transition-colors">
                  <Filter size={16} /> More Filters
                </button>
              </div>
            </div>
          </div>

          {/* Customers Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between bg-slate-50/50">
              <h2 className="text-sm font-bold text-slate-800">{filteredCustomers.length} customers found</h2>
              <div className="flex items-center gap-3 relative mt-2 sm:mt-0">
                <button onClick={() => toggleDropdown('columns')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-sm shadow-sm transition-colors">
                  <Columns size={14} /> Columns
                </button>
                {activeDropdown === 'columns' && (
                  <div className="absolute top-10 left-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
                    <div className="px-4 py-2 text-xs font-bold text-slate-400">TOGGLE COLUMNS</div>
                    <label className="flex items-center px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> ABN</label>
                    <label className="flex items-center px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> Email</label>
                    <label className="flex items-center px-4 py-1.5 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"><input type="checkbox" defaultChecked className="mr-2" /> Phone</label>
                  </div>
                )}
                
                <button onClick={() => toggleDropdown('groupby')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-sm shadow-sm transition-colors">
                  <List size={14} /> Group By
                </button>
                {activeDropdown === 'groupby' && (
                  <div className="absolute top-10 left-24 w-40 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1">
                    <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Customer Type</button>
                    <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">State</button>
                    <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Account Manager</button>
                  </div>
                )}
                
                <button onClick={() => alert('Sorting by Created Date...')} className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-1.5 px-3 rounded-md flex items-center gap-2 text-sm shadow-sm transition-colors">
                  <ArrowUpDown size={14} /> Sort by: Created Date
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto min-w-0">
              <table className="w-full text-left border-collapse whitespace-nowrap min-h-[150px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    <th className="py-4 px-5 w-10"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /></th>
                    <th className="py-4 px-5">Customer <ArrowUpDown size={12} className="inline ml-1 opacity-50" /></th>
                    <th className="py-4 px-5">Type</th>
                    <th className="py-4 px-5">Contact</th>
                    <th className="py-4 px-5">Transport Modules</th>
                    <th className="py-4 px-5">Billing Terms</th>
                    <th className="py-4 px-5">Account Manager</th>
                    <th className="py-4 px-5">Status</th>
                    <th className="py-4 px-5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCustomers.length === 0 ? (
                    <tr><td colSpan="9" className="text-center py-12 text-slate-500 text-sm">No customers match your filters.</td></tr>
                  ) : filteredCustomers.map((cust, i) => (
                  <tr key={cust.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-5"><input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /></td>
                    <td className="py-3 px-5 flex items-center gap-3 cursor-pointer" onClick={() => setSelectedCustomer(cust)}>
                      <div className="w-10 h-10 rounded-full border border-slate-200 text-indigo-600 flex items-center justify-center font-bold text-xs shrink-0 bg-white shadow-sm">
                        {typeof cust.icon === 'string' ? cust.icon : cust.icon}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm hover:text-indigo-600 transition-colors">{cust.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">ABN: {cust.abn}</div>
                      </div>
                    </td>
                    <td className="py-3 px-5"><span className={`px-2.5 py-1 rounded-md text-xs font-bold bg-${cust.typeColor}-50 text-${cust.typeColor}-700`}>{cust.type}</span></td>
                    <td className="py-3 px-5">
                      <div className="font-bold text-slate-800 text-sm">{cust.contactName}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{cust.email}</div>
                      <div className="text-xs text-slate-500">{cust.phone}</div>
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2 text-slate-600">
                        {cust.modules.map((mod, j) => <span key={j} className="bg-slate-100 p-1.5 rounded-md">{mod}</span>)}
                        {cust.moduleExtra && <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{cust.moduleExtra}</span>}
                      </div>
                    </td>
                    <td className="py-3 px-5">
                      <div className="font-bold text-slate-800 text-sm">{cust.terms.replace(' EOM', '')}</div>
                      <div className="text-xs text-slate-500">{cust.terms.includes('EOM') ? 'EOM' : ''}</div>
                    </td>
                    <td className="py-3 px-5 text-sm font-bold text-slate-700">{cust.manager}</td>
                    <td className="py-3 px-5"><span className={`text-${cust.statusColor}-700 bg-${cust.statusColor}-50 px-2.5 py-1 rounded-md font-bold text-xs border border-${cust.statusColor}-100`}>{cust.status}</span></td>
                    <td className="py-3 px-5 text-center relative">
                      <button onClick={() => toggleDropdown(`row-${cust.id}`)} className="text-slate-400 hover:text-slate-700 cursor-pointer p-1.5 rounded-md hover:bg-slate-100 transition-colors">
                        <MoreVertical size={18} className="mx-auto" />
                      </button>
                      {activeDropdown === `row-${cust.id}` && (
                        <div className="absolute right-10 top-0 w-44 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1.5 text-left">
                          <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"><Eye size={16} /> View Details</button>
                          <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"><Edit size={16} /> Edit Customer</button>
                          <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"><UserPlus size={16} /> Assign Manager</button>
                          <div className="h-px bg-slate-100 my-1.5"></div>
                          <button className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2"><Trash2 size={16} /> Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="p-4 border-t border-slate-200 flex flex-wrap items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-500 font-medium">Showing {filteredCustomers.length > 0 ? 1 : 0} to {Math.min(filteredCustomers.length, 20)} of {filteredCustomers.length} customers</span>
              </div>
              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <button className="w-8 h-8 rounded-md border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-white shadow-sm">&laquo;</button>
                <button className="w-8 h-8 rounded-md bg-indigo-600 text-white font-bold text-sm shadow-sm">1</button>
                <button className="w-8 h-8 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-sm shadow-sm">2</button>
                <button className="w-8 h-8 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-sm shadow-sm">3</button>
                <span className="text-slate-400 px-1">...</span>
                <button className="w-8 h-8 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-sm shadow-sm">8</button>
                <button className="w-8 h-8 rounded-md border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-white shadow-sm">&raquo;</button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Widgets */}
        <div className="xl:col-span-3 space-y-6">
          
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 text-base mb-1">Customer Overview</h3>
            <p className="text-sm text-slate-500 mb-5">Today, 15 July 2025</p>
            
            <ul className="space-y-4">
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600"><Users size={18} /></div>
                  <span className="text-slate-700 font-medium">New Customers</span>
                </div>
                <span className="text-slate-900 font-bold text-base">3</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600"><CheckCircle size={18} /></div>
                  <span className="text-slate-700 font-medium">Active Customers</span>
                </div>
                <span className="text-slate-900 font-bold text-base">128</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500"><AlertCircle size={18} /></div>
                  <span className="text-slate-700 font-medium">Inactive Customers</span>
                </div>
                <span className="text-slate-900 font-bold text-base">28</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600"><UserPlus size={18} /></div>
                  <span className="text-slate-700 font-medium">Added (This Month)</span>
                </div>
                <span className="text-slate-900 font-bold text-base">12</span>
              </li>
            </ul>
          </div>
          
          {/* Transport Modules Distribution */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 text-base mb-5">Transport Modules</h3>
            
            {/* Circle Chart Mockup */}
            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f1f5f9" strokeWidth="4"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="57.1 100"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#3b82f6" strokeWidth="4" strokeDasharray="29.5 100" strokeDashoffset="-57.1"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="9.6 100" strokeDashoffset="-86.6"></circle>
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#db2777" strokeWidth="4" strokeDasharray="3.8 100" strokeDashoffset="-96.2"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-3xl font-extrabold text-slate-800 leading-none">156</span>
                <span className="text-xs text-slate-500 font-medium mt-1">Total</span>
              </div>
            </div>
            
            <ul className="space-y-3">
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-slate-700 font-medium">Car Carrying</span></div>
                <span className="text-slate-900 font-bold">89 <span className="text-slate-400 font-normal ml-1">(57%)</span></span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div><span className="text-slate-700 font-medium">General Freight</span></div>
                <span className="text-slate-900 font-bold">46 <span className="text-slate-400 font-normal ml-1">(29%)</span></span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div><span className="text-slate-700 font-medium">Dangerous Goods</span></div>
                <span className="text-slate-900 font-bold">15 <span className="text-slate-400 font-normal ml-1">(10%)</span></span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-pink-500"></div><span className="text-slate-700 font-medium">Warehousing</span></div>
                <span className="text-slate-900 font-bold">6 <span className="text-slate-400 font-normal ml-1">(4%)</span></span>
              </li>
            </ul>
          </div>
          
        </div>
      </div>
    </div>
  );

};

const AssetInventoryDashboardView = () => {
  const [assets, setAssets] = React.useState([
    { id: '1', name: '2022 Toyota Camry', desc: 'White · Sedan · 1,450 kg', vin: '1HGCM82633A004352', plate: 'ABC 123', status: 'IN DEPOT', task: 'LD-2041', target: 'Brisbane QLD', targetSub: 'AutoDeal Pty Ltd', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=60' },
    { id: '2', name: '2023 Honda CR-V', desc: 'Black · SUV · 1,720 kg', vin: '2T1BURHE0JC034820', plate: 'XYZ 987', status: 'IN TRANSIT', task: 'LD-2039', target: 'Melbourne VIC', targetSub: 'Smith Motors', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=60' },
    { id: '3', name: '2024 Tesla Model S', desc: 'Red · Sedan · 2,162 kg', vin: '5YJSA1DG9PFJ12345', plate: 'EV 0001', status: 'DELIVERED', task: 'LD-2031', target: 'Sydney NSW', targetSub: 'EV Fleet Co', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=60' },
    { id: '4', name: '2021 Ford Ranger', desc: 'Silver · Ute · 2,030 kg', vin: '3FADP4BJ7FM123456', plate: 'TRK 444', status: 'AWAITING LOAD', task: 'Available', target: 'Perth WA', targetSub: 'WA Motors', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=60' },
    { id: '5', name: '2022 Nissan X-Trail', desc: 'Blue · SUV · 1,680 kg', vin: '1N4AL3AP7JC234567', plate: 'NIS 202', status: 'IN DEPOT', task: 'LD-2042', target: 'Adelaide SA', targetSub: 'SA Auto Group', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=60' }
  ]);
  const [search, setSearch] = React.useState('');
  const [tab, setTab] = React.useState('ALL');
  const [showModal, setShowModal] = React.useState(false);
  const [newAsset, setNewAsset] = React.useState({ name: '', desc: '', vin: '', plate: '', status: 'AWAITING LOAD', target: '', targetSub: '' });

  const handleRegisterAsset = (e) => {
    e.preventDefault();
    const newObj = {
      id: `${assets.length + 1}`,
      name: newAsset.name || 'Unnamed Asset',
      desc: newAsset.desc || 'White · Sedan · 1,500 kg',
      vin: newAsset.vin.toUpperCase() || 'VIN-TBD-00000',
      plate: newAsset.plate.toUpperCase() || 'PLATE-NEW',
      status: newAsset.status,
      task: 'Available',
      target: newAsset.target || 'Sydney NSW',
      targetSub: newAsset.targetSub || 'Central Depot',
      img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=60'
    };
    setAssets([newObj, ...assets]);
    setShowModal(false);
    setNewAsset({ name: '', desc: '', vin: '', plate: '', status: 'AWAITING LOAD', target: '', targetSub: '' });
  };

  const handleDeleteAsset = (id) => {
    setAssets(assets.filter(a => a.id !== id));
  };

  const filtered = assets.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.vin.toLowerCase().includes(search.toLowerCase());
    if (tab === 'ALL') return matchesSearch;
    return matchesSearch && a.status === tab;
  });

  const [viewMode, setViewMode] = React.useState('grid');

  return (
    <div className="p-2 sm:p-6 text-left">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Asset Inventory</h1>
          <p className="text-gray-500 text-sm mt-0.5">{assets.length} assets registered · Global VIN Search</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          style={{ color: '#ffffff', backgroundColor: '#141414' }}
          className="hover:scale-[1.02] active:scale-[0.98] font-extrabold py-2.5 px-5 rounded-xl transition-all flex items-center gap-2 text-sm cursor-pointer shadow-md hover:bg-black"
        >
          <Plus size={16} strokeWidth={2.5} />
          Register Asset
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6">
          <div className="relative w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input
              type="text"
              placeholder="Search VIN, Plate, Make, Model, Destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs w-full focus:outline-none focus:ring-1 focus:ring-yellow-400"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <div className="flex border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 cursor-pointer ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-400'}`}
              >
                <List size={16} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 cursor-pointer ${viewMode === 'grid' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-400'}`}
              >
                <Grid size={16} />
              </button>
            </div>

            <div className="flex bg-gray-100 p-1 rounded-xl">
              {['ALL', 'AWAITING LOAD', 'IN DEPOT', 'IN TRANSIT', 'DELIVERED'].map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-3 py-1.5 rounded-lg text-[9px] font-bold cursor-pointer uppercase tracking-wider transition-all duration-200 ${tab === t ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-400 hover:text-gray-700'
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* View content layout */}
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm font-medium">No assets found.</div>
        ) : viewMode === 'list' ? (
          <div className="overflow-x-auto min-w-0">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <th className="py-3 pl-3 w-10 font-normal"><input type="checkbox" className="rounded border-gray-300" /></th>
                  <th className="py-3 px-4 font-medium">Registered Asset</th>
                  <th className="py-3 px-4 font-medium">VIN / Plate</th>
                  <th className="py-3 px-4 font-medium">Operational Status</th>
                  <th className="py-3 px-4 font-medium">Current Task</th>
                  <th className="py-3 px-4 font-medium">Target</th>
                  <th className="py-3 px-4 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(a => (
                  <tr key={a.id} className="text-xs hover:bg-gray-50/50 transition-colors duration-200 group">
                    <td className="py-4 pl-3"><input type="checkbox" className="rounded border-gray-300" /></td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img src={a.img} alt={a.name} className="w-9 h-9 rounded-lg object-cover border border-gray-200" />
                        <div>
                          <span className="text-sm font-semibold text-gray-900 block group-hover:text-yellow-600 transition-colors">{a.name}</span>
                          <span className="text-[10px] text-gray-400 font-normal block mt-0.5">{a.desc}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 border border-gray-200 rounded bg-gray-50 font-mono text-[9px] block w-max">{a.vin}</span>
                      <span className="text-[10px] text-gray-600 font-bold block mt-1">{a.plate}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg tracking-wider border ${a.status === 'DELIVERED' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                        a.status === 'IN TRANSIT' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                          a.status === 'IN DEPOT' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                            'bg-gray-50 text-gray-600 border-gray-200'
                        }`}>{a.status}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`font-semibold ${a.task === 'Available' ? 'text-gray-400' : 'text-blue-600 font-extrabold hover:underline cursor-pointer'}`}>
                        {a.task}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-gray-800">{a.target}</div>
                      <span className="text-[10px] text-gray-400 block mt-0.5">{a.targetSub}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <button className="p-1.5 border border-gray-200 rounded-lg text-indigo-500 hover:bg-indigo-50 transition-colors cursor-pointer"><Edit size={14} /></button>
                        <button
                          onClick={() => handleDeleteAsset(a.id)}
                          className="p-1.5 border border-red-200 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {filtered.map(a => {
              const isDarkBg = false;
              const nameParts = a.name.split(' ');
              const yearModel = nameParts[0];
              const makeModel = nameParts.slice(1).join(' ');

              return (
                <div key={a.id} className="bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-xs hover:border-yellow-400 hover:shadow-yellow-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between">
                  {/* Top card block with image or dark solid background */}
                  <div className={`relative h-44 p-5 flex flex-col justify-between`} style={{ backgroundImage: `url(${a.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    {/* Dark overlay for readability on image backgrounds */}
                    <div className="absolute inset-0 bg-black/40 z-0" />

                    {/* Checkbox and Status Badge Row */}
                    <div className="flex justify-between items-center z-10 relative">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-400 cursor-pointer bg-white"
                      />
                      <span className={`px-2.5 py-0.5 text-[9px] font-extrabold rounded-full bg-white tracking-wider border shadow-xs ${a.status === 'DELIVERED' ? 'text-emerald-600 border-emerald-100' :
                        a.status === 'IN TRANSIT' ? 'text-amber-600 border-amber-100' :
                          a.status === 'IN DEPOT' ? 'text-blue-600 border-blue-100' :
                            'text-gray-500 border-gray-100'
                        }`}>{a.status}</span>
                    </div>

                    {/* Make & VIN details overlay */}
                    <div className="z-10 relative text-left">
                      <h4 className="text-lg font-bold text-white tracking-tight leading-tight">{yearModel} {makeModel}</h4>
                      <p className="text-[10px] text-gray-300 font-mono tracking-wider mt-0.5">{a.vin}</p>
                    </div>
                  </div>

                  {/* Bottom details block */}
                  <div className="p-5 text-left flex flex-col justify-between flex-grow">
                    {/* Destination & Plate details row */}
                    <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-4 mb-4">
                      <div>
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Target Office</span>
                        <strong className="text-xs font-bold text-gray-800 block mt-1">{a.target}</strong>
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Plate</span>
                        <strong className="text-xs font-bold text-gray-800 uppercase block mt-1">{a.plate}</strong>
                      </div>
                    </div>

                    {/* Asset Type Footer */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-500">
                        <Truck size={14} className="text-gray-400" />
                        <div className="text-left">
                          <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest block">Type</span>
                          <strong className="text-xs font-bold text-gray-800 block mt-0.5">{a.desc.split(' · ')[1] || 'Sedan'}</strong>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:text-yellow-600 hover:bg-yellow-50 hover:border-yellow-200 transition-all cursor-pointer">
                          <Edit size={12} />
                        </button>
                        <button
                          onClick={() => handleDeleteAsset(a.id)}
                          className="p-1.5 border border-gray-200 rounded-lg text-red-500 hover:bg-red-50 hover:border-red-200 transition-all cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Register Asset Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl border border-gray-100 max-w-md w-full p-6 shadow-xl text-left animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-gray-900">Register Asset</h2>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-full"><X size={18} /></button>
            </div>
            <form onSubmit={handleRegisterAsset} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Asset Model Name</label>
                <input
                  type="text" required placeholder="e.g. 2024 Tesla Model S"
                  value={newAsset.name} onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Specification / Weight</label>
                <input
                  type="text" required placeholder="e.g. Red · Sedan · 2,162 kg"
                  value={newAsset.desc} onChange={(e) => setNewAsset({ ...newAsset, desc: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">VIN Code</label>
                  <input
                    type="text" required placeholder="e.g. 5YJSA1DG9PFJ12345"
                    value={newAsset.vin} onChange={(e) => setNewAsset({ ...newAsset, vin: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Plate Number</label>
                  <input
                    type="text" required placeholder="e.g. EV 0001"
                    value={newAsset.plate} onChange={(e) => setNewAsset({ ...newAsset, plate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Target Location</label>
                  <input
                    type="text" required placeholder="e.g. Sydney NSW"
                    value={newAsset.target} onChange={(e) => setNewAsset({ ...newAsset, target: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Operator/Depot Agency</label>
                  <input
                    type="text" required placeholder="e.g. EV Fleet Co"
                    value={newAsset.targetSub} onChange={(e) => setNewAsset({ ...newAsset, targetSub: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Operational Status</label>
                <select
                  value={newAsset.status} onChange={(e) => setNewAsset({ ...newAsset, status: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none bg-white"
                >
                  <option>AWAITING LOAD</option>
                  <option>IN DEPOT</option>
                  <option>IN TRANSIT</option>
                  <option>DELIVERED</option>
                </select>
              </div>
              <button
                type="submit"
                style={{ color: '#ffffff', backgroundColor: '#141414' }}
                className="w-full font-extrabold py-2.5 rounded-xl text-xs mt-2 hover:bg-black cursor-pointer transition-colors"
              >
                SUBMIT & REGISTER ASSET
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ===== OPERATIONS: SAFETY CHECKLISTS DASHBOARD VIEW =====
const SafetyChecklistsDashboardView = () => {
  const [checklists, setChecklists] = React.useState([
    { id: 'CL-001', name: 'Standard Pre-Trip', status: 'ACTIVE', enforce: 'STRICT EXECUTION', users: 'All Drivers', schedule: 'Every Trip', items: '6 items · 5 required' },
    { id: 'CL-002', name: 'Dangerous Goods Check', status: 'ACTIVE', enforce: 'STRICT EXECUTION', users: 'DG Certified Drivers', schedule: 'DG Loads Only', items: '5 items · 5 required' },
    { id: 'CL-003', name: 'Cold Chain Monitoring', status: 'INACTIVE', enforce: 'STRICT EXECUTION', users: 'Reefer Vehicle Drivers', schedule: 'Cold Chain Loads', items: '3 items · 3 required' }
  ]);
  const [showModal, setShowModal] = React.useState(false);
  const [newChecklist, setNewChecklist] = React.useState({ name: '', users: 'All Drivers', schedule: 'Every Trip', items: '5 items · 4 required' });

  const handleAddChecklist = (e) => {
    e.preventDefault();
    const newObj = {
      id: `CL-00${checklists.length + 1}`,
      name: newChecklist.name || 'Custom Safety Inspection',
      status: 'ACTIVE',
      enforce: 'STRICT EXECUTION',
      users: newChecklist.users,
      schedule: newChecklist.schedule,
      items: newChecklist.items
    };
    setChecklists([...checklists, newObj]);
    setShowModal(false);
    setNewChecklist({ name: '', users: 'All Drivers', schedule: 'Every Trip', items: '5 items · 4 required' });
  };

  const toggleChecklist = (id) => {
    setChecklists(checklists.map(c => c.id === id ? { ...c, status: c.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' } : c));
  };

  const deleteChecklist = (id) => {
    setChecklists(checklists.filter(c => c.id !== id));
  };

  return (
    <div className="p-2 sm:p-6 text-left">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gray-100 rounded-xl text-gray-800 shadow-xs">
            <Shield size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Safety Checklists</h1>
            <p className="text-gray-500 text-sm mt-0.5">Build and manage pre-trip safety checklists. Active checklists block drivers from starting trips.</p>
          </div>
        </div>
        <button
          onClick={() => setShowModal(true)}
          style={{ color: '#ffffff', backgroundColor: '#eab308' }}
          className="hover:scale-[1.02] active:scale-[0.98] text-gray-900 font-extrabold py-2.5 px-5 rounded-xl transition-all flex items-center gap-2 text-sm cursor-pointer shadow-md hover:shadow-yellow-500/20"
        >
          <Plus size={16} strokeWidth={2.5} />
          New Checklist
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Checklists</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">{checklists.length}</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-gray-50 text-gray-500"><Clipboard size={18} /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Active & Enforced</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">
              {checklists.filter(c => c.status === 'ACTIVE').length}
            </h3>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-500"><Zap size={18} /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center h-24 shadow-xs">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Trips Blocked Today</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1 text-red-500">3</h3>
          </div>
          <div className="p-2.5 rounded-xl bg-red-50 text-red-500"><AlertCircle size={18} /></div>
        </div>
      </div>

      {/* Alert Banner */}
      <div
        style={{ color: '#ffffff', backgroundColor: '#141414' }}
        className="p-4 rounded-xl flex items-center justify-between mb-8 animate-pulse shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-yellow-400/10 text-yellow-400 rounded-lg"><ShieldAlert size={20} /></div>
          <div>
            <h4 className="text-xs font-black text-yellow-400 uppercase tracking-wider">Trip Block Enforcement Active</h4>
            <p style={{ color: '#d1d5db' }} className="text-[11px] mt-0.5">Drivers cannot start a trip until all required checklist items are completed. {checklists.filter(c => c.status === 'ACTIVE').length} checklists currently enforced.</p>
          </div>
        </div>
        <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase px-2 py-0.5 bg-emerald-500/10 rounded">Live</span>
      </div>

      {/* List cards */}
      <div className="space-y-4">
        {checklists.map(c => (
          <div key={c.id} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center justify-between shadow-xs transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 text-gray-400 rounded-xl"><Clipboard size={20} /></div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-gray-900">{c.name}</span>
                  <span className="text-[10px] text-gray-400 font-bold">{c.id}</span>
                  <span className={`px-1.5 py-0.5 text-[8px] font-black rounded ${c.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-gray-50 text-gray-400 border border-gray-200'
                    }`}>{c.status}</span>
                  <span className="px-1.5 py-0.5 text-[8px] font-black bg-red-50 text-red-600 border border-red-200 rounded">{c.enforce}</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium mt-1.5">
                  <span>👤 {c.users}</span>
                  <span>⚡ {c.schedule}</span>
                  <span>📊 {c.items}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-3.5 py-1.5 text-xs text-gray-500 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">Preview</button>
              <button className="p-1.5 text-gray-400 hover:bg-gray-50 rounded-lg cursor-pointer"><Edit size={14} /></button>
              <button
                onClick={() => toggleChecklist(c.id)}
                className={`px-4 py-1.5 border rounded-lg text-xs font-semibold cursor-pointer transition-all ${c.status === 'ACTIVE'
                  ? 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                  : 'border-gray-200 text-gray-400 hover:bg-gray-50'
                  }`}
              >
                {c.status === 'ACTIVE' ? 'Disable' : 'Enable'}
              </button>
              <button onClick={() => deleteChecklist(c.id)} className="p-1.5 text-gray-300 hover:text-red-500 cursor-pointer transition-colors">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create safety checklist modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl border border-gray-100 max-w-md w-full p-6 shadow-xl text-left animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-gray-900">Create Safety Checklist</h2>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-full"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddChecklist} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Checklist Title</label>
                <input
                  type="text" required placeholder="e.g. Hazardous Materials Check"
                  value={newChecklist.name} onChange={(e) => setNewChecklist({ ...newChecklist, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Target Operators</label>
                <input
                  type="text" required placeholder="e.g. DG Certified Drivers"
                  value={newChecklist.users} onChange={(e) => setNewChecklist({ ...newChecklist, users: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Enforcement Schedule</label>
                  <input
                    type="text" required placeholder="e.g. Every DG Load"
                    value={newChecklist.schedule} onChange={(e) => setNewChecklist({ ...newChecklist, schedule: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-1">Items Count</label>
                  <input
                    type="text" required placeholder="e.g. 5 items · 5 required"
                    value={newChecklist.items} onChange={(e) => setNewChecklist({ ...newChecklist, items: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                style={{ color: '#000000', backgroundColor: '#fbbf24' }}
                className="w-full font-extrabold py-2.5 rounded-xl text-xs mt-2 hover:bg-yellow-500 cursor-pointer transition-colors"
              >
                CREATE & ACTIVATE CHECKLIST
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ===== OPERATIONS: EXCEPTIONS DASHBOARD VIEW =====
const ExceptionsDashboardView = () => {
  const [exceptions, setExceptions] = React.useState([
    {
      id: 'EXP-101',
      loadId: 'SHP-9039',
      time: '14 mins ago',
      type: 'Location Problem',
      severity: 'HIGH',
      source: 'GPS',
      reportedBy: 'Liam Smith',
      desc: 'The driver is in the wrong place for this drop-off.',
      status: 'UNRESOLVED',
      iconType: 'pin'
    },
    {
      id: 'EXP-102',
      loadId: 'SHP-9011',
      time: '41 mins ago',
      type: 'Temperature Alert',
      severity: 'CRITICAL',
      source: 'Sensor',
      reportedBy: 'Oliver Brown',
      desc: 'The truck storage is too warm for the items.',
      status: 'UNRESOLVED',
      iconType: 'sensor'
    },
    {
      id: 'EXP-103',
      loadId: 'SHP-8992',
      time: '2 hrs ago',
      type: 'Customer Refusal',
      severity: 'MEDIUM',
      source: 'Customer',
      reportedBy: 'Noah Williams',
      desc: 'The client did not want to take the items today.',
      status: 'UNRESOLVED',
      iconType: 'customer'
    }
  ]);

  const [activeDropdownId, setActiveDropdownId] = React.useState(null);

  const updateExceptionStatus = (id, newStatus) => {
    setExceptions(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e));
    setActiveDropdownId(null);
  };

  return (
    <div className="p-2 sm:p-6 text-left max-w-5xl mx-auto">
      {/* Exceptions Card List */}
      <div className="space-y-4 mb-6">
        {exceptions.map(e => {
          const isDropdownOpen = activeDropdownId === e.id;

          return (
            <div
              key={e.id}
              className="bg-white rounded-2xl border border-gray-150 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs relative"
            >
              {/* Left Column: Time & Shipment ID */}
              <div className="flex items-center gap-4 sm:w-48 shrink-0">
                <div className="text-left">
                  <span className="text-xs font-semibold text-gray-400 block">{e.time}</span>
                  <span className="text-sm font-bold text-gray-800 hover:text-yellow-600 transition-colors cursor-pointer mt-1 block flex items-center gap-1">
                    {e.loadId} <span className="text-gray-300">›</span>
                  </span>
                </div>

                {/* Left Status Icon Circle */}
                <div className={`p-2.5 rounded-full shrink-0 ${e.iconType === 'pin' ? 'bg-red-50 text-red-500' :
                  e.iconType === 'sensor' ? 'bg-amber-50 text-amber-500' :
                    'bg-blue-50 text-blue-500'
                  }`}>
                  {e.iconType === 'pin' ? <MapPin size={18} /> :
                    e.iconType === 'sensor' ? <TruckIcon size={18} /> :
                      <User size={18} />}
                </div>
              </div>

              {/* Middle Column: Details, Priority & Status badges */}
              <div className="flex-grow text-left">
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className={`px-2 py-0.5 text-[9px] font-black rounded uppercase tracking-wider ${e.severity === 'CRITICAL' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-700'
                    }`}>{e.severity}</span>
                  <span className="text-[10px] font-bold text-gray-400 italic">{e.source}</span>
                  {e.status !== 'UNRESOLVED' && (
                    <span className={`px-2 py-0.5 text-[9px] font-black rounded border uppercase ${e.status === 'RESOLVED' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                      e.status === 'DELIVER AGAIN' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                        e.status === 'RETURN TO DEPOT' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                          'bg-red-50 text-red-600 border-red-200'
                      }`}>{e.status}</span>
                  )}
                </div>
                <h4 className="text-sm font-bold text-gray-900 leading-tight">{e.type}</h4>
                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                  {e.desc} <span className="text-gray-300 mx-1.5">•</span> Driver: <strong className="font-bold text-gray-700">{e.reportedBy}</strong>
                </p>
              </div>

              {/* Right Column: Interactive Dropdown Action */}
              <div className="relative shrink-0 sm:text-right">
                <button
                  type="button"
                  onClick={() => setActiveDropdownId(isDropdownOpen ? null : e.id)}
                  style={{ color: '#000000', backgroundColor: '#fbbf24' }}
                  className="hover:bg-yellow-500 text-xs font-bold py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                >
                  UPDATE STATUS
                  <SlidersHorizontal size={12} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-90' : ''}`} />
                </button>

                {/* Dropdown Options Box */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 bg-white border border-gray-150 rounded-2xl shadow-xl z-50 p-2 w-64 text-left animate-in fade-in slide-in-from-top-1 duration-150">
                    <button
                      type="button"
                      onClick={() => updateExceptionStatus(e.id, 'RESOLVED')}
                      className="w-full p-2.5 rounded-xl hover:bg-gray-50 flex items-start gap-3 transition-colors cursor-pointer text-left"
                    >
                      <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-full shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <div>
                        <strong className="block text-xs font-bold text-gray-800">MARK RESOLVED</strong>
                        <span className="text-[10px] text-gray-400 font-medium">Issue is fully fixed</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateExceptionStatus(e.id, 'DELIVER AGAIN')}
                      className="w-full p-2.5 rounded-xl hover:bg-gray-50 flex items-start gap-3 transition-colors cursor-pointer text-left"
                    >
                      <div className="p-1.5 bg-blue-50 text-blue-600 rounded-full shrink-0">
                        <RefreshCw size={12} strokeWidth={3} />
                      </div>
                      <div>
                        <strong className="block text-xs font-bold text-gray-800">DELIVER AGAIN</strong>
                        <span className="text-[10px] text-gray-400 font-medium">Retry delivery attempt</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateExceptionStatus(e.id, 'RETURN TO DEPOT')}
                      className="w-full p-2.5 rounded-xl hover:bg-gray-50 flex items-start gap-3 transition-colors cursor-pointer text-left"
                    >
                      <div className="p-1.5 bg-amber-50 text-amber-600 rounded-full shrink-0">
                        <RotateCcw size={12} strokeWidth={3} />
                      </div>
                      <div>
                        <strong className="block text-xs font-bold text-gray-800">RETURN TO DEPOT</strong>
                        <span className="text-[10px] text-gray-400 font-medium">Bring back to branch</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateExceptionStatus(e.id, 'DAMAGED')}
                      className="w-full p-2.5 rounded-xl hover:bg-gray-50 flex items-start gap-3 transition-colors cursor-pointer text-left"
                    >
                      <div className="p-1.5 bg-red-50 text-red-600 rounded-full shrink-0">
                        <Box size={12} strokeWidth={3} />
                      </div>
                      <div>
                        <strong className="block text-xs font-bold text-gray-800">MARK DAMAGED</strong>
                        <span className="text-[10px] text-gray-400 font-medium">Report items broken</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Notice Info Banner */}
      <div className="bg-[#0a0f1d] text-gray-300 rounded-2xl p-4 flex items-center gap-3 shadow-xs">
        <div className="p-2 bg-yellow-400/10 text-yellow-400 rounded-full shrink-0">
          <AlertCircle size={18} />
        </div>
        <p className="text-[11px] leading-relaxed text-left">
          Issues now display their status in the middle column next to the priority. Track and clear resolved issues using the status logs.
        </p>
      </div>
    </div>
  );
};

const FinanceDashboardView = () => {
  const [activeSubTab, setActiveSubTab] = React.useState('pl-breakdown');
  const [timeFilter, setTimeFilter] = React.useState('This Quarter');
  const [toastMsg, setToastMsg] = React.useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const financeKPIs = [
    {
      title: 'Total Revenue',
      value: '$60,200',
      change: '+14.2%',
      subtitle: 'Collected (Paid)',
      icon: (
        <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-500 flex items-center justify-center">
          <TrendingUp className="w-5 h-5" />
        </span>
      ),
      badgeColor: 'bg-emerald-50 text-emerald-600'
    },
    {
      title: 'Pending / Owed',
      value: '$192,000',
      change: '+2.1%',
      subtitle: 'Unpaid + Overdue',
      icon: (
        <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center">
          <AlertCircle className="w-5 h-5" />
        </span>
      ),
      badgeColor: 'bg-amber-50 text-amber-600'
    },
    {
      title: 'Total Expenses',
      value: '$858,200',
      change: '+4.1%',
      subtitle: 'Operational Costs',
      icon: (
        <span className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center">
          <TrendingDown className="w-5 h-5" />
        </span>
      ),
      badgeColor: 'bg-red-50 text-red-600'
    },
    {
      title: 'Net Profit',
      value: '$0',
      change: '+9.8%',
      subtitle: '-1325.6% Margin',
      icon: (
        <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
          <DollarSign className="w-5 h-5" />
        </span>
      ),
      badgeColor: 'bg-emerald-50 text-emerald-600'
    }
  ];

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl animate-fade-in">{toastMsg}</div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight animate-fade-in">Finance & P&L</h2>
          <p className="text-sm text-gray-500 mt-0.5">Revenue, expenses & profitability dashboard</p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="bg-white border border-gray-200 text-gray-700 py-2.5 px-4 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-400 cursor-pointer shadow-xs"
          >
            <option value="This Quarter">This Quarter</option>
            <option value="Last Quarter">Last Quarter</option>
            <option value="This Year">This Year</option>
          </select>
          <button
            onClick={() => triggerToast('Opening invoice creation form...')}
            style={{ color: '#ffffff' }}
            className="flex items-center gap-2 px-5 py-2.5 bg-black hover:bg-slate-900 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs whitespace-nowrap"
          >
            <Plus className="h-4 w-4" style={{ color: '#ffffff' }} /> New Invoice
          </button>
        </div>
      </div>

      {/* KPI Cards (4 columns layout) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {financeKPIs.map((kpi, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              {kpi.icon}
              <span className={`text-xs font-black px-2.5 py-1 rounded-full ${kpi.badgeColor}`}>{kpi.change}</span>
            </div>
            <div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{kpi.title}</div>
              <div className="text-2xl font-black text-gray-900">{kpi.value}</div>
              <div className="text-[11px] text-gray-400 mt-1 font-semibold">{kpi.subtitle}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab Selector */}
      <div className="flex gap-1 bg-gray-100/80 rounded-xl p-1 w-fit">
        {[
          { id: 'pl-breakdown', label: 'P&L Breakdown', icon: BarChart2 },
          { id: 'invoices', label: 'Invoices', icon: FileText },
          { id: 'audit-trail', label: 'Audit Trail', icon: Clock }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeSubTab === tab.id ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      {activeSubTab === 'pl-breakdown' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Revenue Breakdown */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Revenue Breakdown
                </h3>
                <div className="space-y-4">
                  {[
                    { title: 'Tech Solutions', id: 'INV-1022', loads: 2, amount: '$12,200' },
                    { title: 'Smith Motors', id: 'INV-1020', loads: 3, amount: '$28,800' },
                    { title: 'EV Fleet Co', id: 'INV-1019', loads: 2, amount: '$19,200' }
                  ].map((rev, i) => (
                    <div key={i} className="flex justify-between items-center p-4 bg-gray-50/50 rounded-xl hover:bg-gray-50 transition-colors">
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{rev.title}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{rev.id} · {rev.loads} loads</div>
                      </div>
                      <div className="text-emerald-600 font-extrabold text-sm">{rev.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center p-4 bg-emerald-500 rounded-xl text-white">
                  <span className="font-bold text-sm">Total Revenue</span>
                  <span className="font-black text-lg">$60,200</span>
                </div>
              </div>
            </div>

            {/* Expense Breakdown */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span> Expense Breakdown
                </h3>
                <div className="space-y-4">
                  {[
                    { title: 'Fuel & AdBlue', icon: Droplet, change: '+4.1%', amount: '$184,200', desc: '21% of total spend' },
                    { title: 'Driver Wages', icon: Users, change: '+2.3%', amount: '$521,000', desc: '61% of total spend' },
                    { title: 'Maintenance', icon: Wrench, change: '-1.2%', amount: '$89,400', desc: '10% of total spend' },
                    { title: 'Depot / Storage', icon: Building, change: '+0.8%', amount: '$42,000', desc: '5% of total spend' },
                    { title: 'Tolls & Levies', icon: CreditCard, change: '+1.1%', amount: '$21,600', desc: '3% of total spend' }
                  ].map((exp, i) => {
                    const ExpIcon = exp.icon;
                    return (
                      <div key={i} className="p-4 bg-gray-50/50 rounded-xl hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-center mb-1">
                          <div className="flex items-center gap-2">
                            <ExpIcon className="w-4 h-4 text-gray-400" />
                            <span className="font-bold text-gray-900 text-sm">{exp.title}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-[10px] font-bold ${exp.change.startsWith('+') ? 'text-red-500' : 'text-emerald-500'}`}>{exp.change}</span>
                            <span className="text-gray-900 font-extrabold text-sm">{exp.amount}</span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-400 font-medium">{exp.desc}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center p-4 bg-[#0F172A] rounded-xl" style={{ color: '#ffffff' }}>
                  <span className="font-bold text-sm" style={{ color: '#ffffff' }}>Total Expenses</span>
                  <span className="font-black text-lg" style={{ color: '#ffffff' }}>$858,200</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Summary Bar */}
          <div className="bg-[#0A0D14] rounded-2xl p-6 text-white flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-1 text-center md:text-left">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Net Profit (This Quarter)</div>
              <div className="text-3xl font-black text-yellow-400">$0</div>
              <div className="text-xs text-gray-500 font-semibold">-1325.6% profit margin · Revenue – Expenses</div>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-center md:text-right">
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Revenue</div>
                <div className="text-lg font-black text-emerald-400">$60,200</div>
              </div>
              <div className="h-8 w-px bg-slate-800" />
              <div className="text-center md:text-right">
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Expenses</div>
                <div className="text-lg font-black text-red-400">$858,200</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'invoices' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 text-sm">All Invoices</h3>
            <span className="text-xs font-bold text-gray-500">5 entries</span>
          </div>
          <div className="overflow-x-auto min-w-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase bg-gray-50/50">
                <th className="text-left py-3 px-4">Invoice ID</th>
                <th className="text-left py-3 px-4">Client</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-left py-3 px-4">Amount</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'INV-1022', client: 'Tech Solutions', date: '06/28/2026', amount: '$12,200', status: 'Paid' },
                { id: 'INV-1020', client: 'Smith Motors', date: '06/27/2026', amount: '$28,800', status: 'Paid' },
                { id: 'INV-1019', client: 'EV Fleet Co', date: '06/26/2026', amount: '$19,200', status: 'Paid' },
                { id: 'INV-1025', client: 'Alpha Holdings', date: '06/24/2026', amount: '$45,000', status: 'Pending' },
                { id: 'INV-1026', client: 'Logistics Group', date: '06/23/2026', amount: '$147,000', status: 'Overdue' }
              ].map((inv, idx) => (
                <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 px-4 font-bold text-gray-900 font-mono text-xs">{inv.id}</td>
                  <td className="py-3 px-4 font-semibold text-gray-700">{inv.client}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{inv.date}</td>
                  <td className="py-3 px-4 font-black text-gray-900">{inv.amount}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      inv.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        'bg-red-50 text-red-600 border-red-100'
                      }`}>{inv.status}</span>
                  </td>
                  <td className="py-3 px-4">
                    <button onClick={() => triggerToast(`Downloading PDF for ${inv.id}`)} className="text-xs text-blue-600 font-bold hover:underline cursor-pointer">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}

      {activeSubTab === 'audit-trail' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 space-y-4">
          <h3 className="font-bold text-gray-900 text-sm">Financial Activity Log</h3>
          <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-3 before:w-0.5 before:bg-gray-100">
            {[
              { title: 'Invoice INV-1022 marked as PAID', time: '10 mins ago', desc: 'Approved by Sarah Mitchell' },
              { title: 'New Invoice draft INV-1026 created', time: '1 hour ago', desc: 'Assigned to Alpha Holdings' },
              { title: 'Expense claim approved: Fuel Voucher EXP-902', time: '3 hours ago', desc: 'Approved by Accounts Dept' }
            ].map((log, idx) => (
              <div key={idx} className="relative pl-8 flex items-start gap-3">
                <span className="absolute left-2 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-white ring-2 ring-yellow-400/20 top-1.5" />
                <div>
                  <div className="text-sm font-bold text-gray-900">{log.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{log.time} &bull; {log.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// USER ROLES DASHBOARD VIEW (IDENTITY & ACCESS)
// ============================================================
const UserRolesDashboardView = () => {
  const [toastMsg, setToastMsg] = React.useState('');
  const [subView, setSubView] = React.useState('list'); // 'list' | 'invite'
  const [search, setSearch] = React.useState('');
  const [roleFilter, setRoleFilter] = React.useState('All');
  const [branchFilter, setBranchFilter] = React.useState('All');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const [operators, setOperators] = React.useState([
    { name: 'Emma Stevens', email: 'emma.s@hero.com', avatar: 'ES', img: 'https://randomuser.me/api/portraits/women/44.jpg', role: 'WAREHOUSE', branch: 'Brisbane Port', access: 'Floor Devices', lastActive: '3 days ago', status: 'OFFLINE' },
    { name: 'Jack Taylor', email: 'jack.t@hero.com', avatar: 'JT', img: 'https://randomuser.me/api/portraits/men/32.jpg', role: 'DRIVER', branch: 'Sydney Central Depot', access: 'Mobile Only', lastActive: '2 days ago', status: 'ACTIVE' },
    { name: 'Liam Smith', email: 'liam.s@hero.com', avatar: 'LS', img: 'https://randomuser.me/api/portraits/men/75.jpg', role: 'DRIVER', branch: 'Sydney Central Depot', access: 'Mobile Only', lastActive: '1 hr ago', status: 'ACTIVE' },
    { name: 'Michael Adams', email: 'mike.a@hero.com', avatar: 'MA', img: 'https://randomuser.me/api/portraits/men/52.jpg', role: 'ACCOUNTS', branch: 'All Branches', access: 'Full', lastActive: 'Now', status: 'ACTIVE' },
    { name: 'Noah Williams', email: 'noah.w@hero.com', avatar: 'NW', img: 'https://randomuser.me/api/portraits/men/22.jpg', role: 'DRIVER', branch: 'Melbourne Depot', access: 'Mobile Only', lastActive: '30 mins ago', status: 'ACTIVE' },
    { name: 'Oliver Brown', email: 'oliver.b@hero.com', avatar: 'OB', img: 'https://randomuser.me/api/portraits/men/85.jpg', role: 'DISPATCHER', branch: 'Melbourne Depot', access: 'Full', lastActive: '1 week ago', status: 'OFFLINE' },
    { name: 'Sarah Mitchell', email: 'sarah.m@hero.com', avatar: 'SM', img: 'https://randomuser.me/api/portraits/women/68.jpg', role: 'DISPATCHER', branch: 'Sydney Central Depot', access: 'Full', lastActive: '10 mins ago', status: 'ACTIVE' }
  ]);

  const roleLabels = {
    'WAREHOUSE': { color: 'text-purple-600 bg-purple-50 border-purple-100' },
    'DRIVER': { color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
    'ACCOUNTS': { color: 'text-amber-600 bg-amber-50 border-amber-100' },
    'DISPATCHER': { color: 'text-blue-600 bg-blue-50 border-blue-100' }
  };

  // State for invite operator form
  const [inviteForm, setInviteForm] = React.useState({
    fullName: '',
    email: '',
    branch: 'Sydney Central Depot',
    role: 'Dispatcher'
  });

  const rolesMatrix = [
    { id: 'Branch Admin', label: 'Branch Admin', desc: 'Full branch-level control: staff, jobs, fleet, and reports. Cannot modify platform billing or SaaS settings.', scope: 'FULL ADMIN' },
    { id: 'Dispatcher', label: 'Dispatcher', desc: 'Operational access to job creation, driver dispatching, live tracking, and exception management.', scope: 'OPERATIONS' },
    { id: 'Accounts Officer', label: 'Accounts Officer', desc: 'Access to invoices, POD review, driver settlements, and financial reports.', scope: 'FINANCE VIEW' },
    { id: 'Warehouse Staff', label: 'Warehouse Staff', desc: 'Mobile floor device access for scanning, loading, and receiving items at the dock.', scope: 'FLOOR DEVICES' },
    { id: 'Driver', label: 'Driver', desc: 'Mobile-only access to job assignments, trip navigation, POD uploads, and expense logging.', scope: 'MOBILE APP ONLY' }
  ];

  const handleSendInvite = () => {
    if (!inviteForm.fullName || !inviteForm.email) {
      triggerToast('Please fill out all user profile details.');
      return;
    }

    // Add to local state list
    const newOp = {
      name: inviteForm.fullName,
      email: inviteForm.email,
      avatar: inviteForm.fullName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2),
      role: inviteForm.role.toUpperCase(),
      branch: inviteForm.branch,
      access: inviteForm.role === 'Driver' ? 'Mobile Only' : inviteForm.role === 'Warehouse Staff' ? 'Floor Devices' : 'Full',
      lastActive: 'Never',
      status: 'ACTIVE'
    };

    setOperators(prev => [newOp, ...prev]);
    triggerToast(`Invitation sent to ${inviteForm.email}`);
    setSubView('list');
    setInviteForm({ fullName: '', email: '', branch: 'Sydney Central Depot', role: 'Dispatcher' });
  };

  if (subView === 'invite') {
    const selectedRoleData = rolesMatrix.find(r => r.id === inviteForm.role) || rolesMatrix[1];

    return (
      <div className="space-y-6">
        {toastMsg && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl animate-fade-in">{toastMsg}</div>
        )}

        {/* Action Top Bar */}
        <div className="flex justify-between items-center border-b border-gray-100 pb-5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSubView('list')}
              className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-700 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div>
              <h2 className="text-2xl font-black text-gray-900">Invite System User</h2>
              <p className="text-xs text-gray-500 mt-0.5">Send an invitation with role-based access control (RBAC) scoped to a specific branch.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSubView('list')}
              className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 cursor-pointer transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSendInvite}
              className="px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-xl text-sm font-bold cursor-pointer transition-all shadow-xs flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" /> Send Invite
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Form */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-5">
              <div className="flex items-center gap-2 text-yellow-500 pb-2 border-b border-gray-50">
                <User className="w-4 h-4" />
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">User Profile</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    value={inviteForm.fullName}
                    onChange={e => setInviteForm({ ...inviteForm, fullName: e.target.value })}
                    placeholder="e.g. Liam Smith"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Work Email</label>
                  <input
                    type="email"
                    value={inviteForm.email}
                    onChange={e => setInviteForm({ ...inviteForm, email: e.target.value })}
                    placeholder="user@company.com"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Assigned Branch</label>
                  <select
                    value={inviteForm.branch}
                    onChange={e => setInviteForm({ ...inviteForm, branch: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 cursor-pointer"
                  >
                    <option value="Sydney Central Depot">Sydney Central Depot</option>
                    <option value="Melbourne Depot">Melbourne Depot</option>
                    <option value="Brisbane Port">Brisbane Port</option>
                    <option value="Adelaide Depot">Adelaide Depot</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Role Summary block */}
            <div className="bg-black rounded-2xl p-6 text-white space-y-3">
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Selected Role</div>
              <div className="text-lg font-black text-yellow-400">{selectedRoleData.label}</div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-300">{selectedRoleData.scope}</div>
              <p className="text-xs text-gray-400 leading-relaxed pt-2">{selectedRoleData.desc}</p>
            </div>
          </div>

          {/* Right Role Access Grid */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-6">
            <div className="flex items-center gap-2 text-yellow-500 pb-2 border-b border-gray-50">
              <Shield className="w-4 h-4" />
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Role & Access Matrix</h3>
            </div>
            <p className="text-xs text-gray-500">Access is scoped to the assigned branch unless set to All Branches.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rolesMatrix.map((roleOpt) => (
                <div
                  key={roleOpt.id}
                  onClick={() => setInviteForm({ ...inviteForm, role: roleOpt.id })}
                  className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between h-40 ${inviteForm.role === roleOpt.id
                    ? 'border-yellow-400 bg-yellow-50/30'
                    : 'border-gray-100 hover:border-gray-200 bg-white'
                    }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-sm text-gray-900">{roleOpt.label}</span>
                      {inviteForm.role === roleOpt.id && <span className="w-1.5 h-8 bg-yellow-400 rounded-full" />}
                    </div>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{roleOpt.desc}</p>
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">{roleOpt.scope}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl animate-fade-in">{toastMsg}</div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-600">
            <User className="w-6 h-6" />
          </span>
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Identity & Access</h2>
            <p className="text-sm text-gray-500 mt-0.5">Manage platform operators, roles, and branch permissions.</p>
          </div>
        </div>
        <button
          onClick={() => setSubView('invite')}
          className="flex items-center gap-2 px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs"
        >
          <UserPlus className="h-4 w-4" /> Invite Operator
        </button>
      </div>

      {/* Filter Matrix Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-4 flex flex-wrap items-center gap-3 justify-between">
        <div className="flex flex-wrap gap-1">
          {['All', 'Dispatcher', 'Driver', 'Warehouse', 'Accounts'].map((tab) => (
            <button
              key={tab}
              onClick={() => setRoleFilter(tab)}
              style={roleFilter === tab ? { color: '#ffffff' } : {}}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${roleFilter === tab ? 'bg-black' : 'text-gray-500 hover:text-gray-700 bg-gray-50'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="bg-gray-50 border border-gray-100 rounded-xl p-2.5 text-xs font-bold text-gray-600 cursor-pointer focus:outline-none"
          >
            <option value="All">All Branches</option>
            <option value="Sydney Central Depot">Sydney</option>
            <option value="Melbourne Depot">Melbourne</option>
            <option value="Brisbane Port">Brisbane</option>
          </select>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by Operator or Branch..."
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-yellow-400 w-52"
            />
          </div>
        </div>
      </div>

      {/* Operators Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto min-w-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase bg-gray-50/50">
                <th className="text-left py-4 px-5">Operator</th>
                <th className="text-left py-4 px-5">Role</th>
                <th className="text-left py-4 px-5">Branch</th>
                <th className="text-left py-4 px-5">Access Level</th>
                <th className="text-left py-4 px-5">Last Activity</th>
                <th className="text-left py-4 px-5">Status</th>
                <th className="text-left py-4 px-5">Actions</th>
              </tr>
            </thead>
            <tbody>
              {operators
                .filter(op => {
                  const matchesSearch = op.name.toLowerCase().includes(search.toLowerCase()) || op.branch.toLowerCase().includes(search.toLowerCase());
                  const matchesRole = roleFilter === 'All' || op.role.toLowerCase() === roleFilter.toLowerCase();
                  const matchesBranch = branchFilter === 'All' || op.branch.toLowerCase().includes(branchFilter.replace(' Depot', '').replace(' Port', '').toLowerCase());
                  return matchesSearch && matchesRole && matchesBranch;
                })
                .map((op, idx) => (
                  <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/30 transition-colors">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        {op.img ? (
                          <img src={op.img} alt={op.name} className="w-10 h-10 rounded-xl object-cover shadow-xs" />
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-xs font-black shadow-xs">
                            {op.avatar}
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-gray-900 text-sm">{op.name}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{op.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-black border uppercase tracking-wider ${roleLabels[op.role]?.color || 'bg-gray-50 text-gray-600 border-gray-100'
                        }`}>
                        {op.role}
                      </span>
                    </td>
                    <td className="py-4 px-5 font-semibold text-gray-700 text-xs">{op.branch}</td>
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        {op.access}
                      </div>
                    </td>
                    <td className="py-4 px-5 text-gray-400 text-xs font-semibold">{op.lastActive}</td>
                    <td className="py-4 px-5">
                      <span className={`text-[10px] font-black tracking-wider flex items-center gap-1.5 ${op.status === 'ACTIVE' ? 'text-emerald-500' : 'text-gray-400'
                        }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${op.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                        {op.status}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <button
                        onClick={() => triggerToast(`Managing console for ${op.name}...`)}
                        className="px-4 py-2 border border-gray-200 hover:border-gray-900 rounded-xl text-xs font-bold text-gray-700 hover:text-black transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        MANAGE <ChevronRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// SUPPORT & HELPLINE DASHBOARD VIEW
// ============================================================
const SupportDashboardView = () => {
  const [activeTab, setActiveTab] = React.useState('internal'); // 'internal' | 'hero-support'
  const [toastMsg, setToastMsg] = React.useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const [tickets, setTickets] = React.useState([
    { id: 'TKT-104', date: 'Today, 08:30 AM', title: 'Driver App Login Issue', author: 'Mike - Driver', status: 'OPEN' },
    { id: 'TKT-103', date: 'Yesterday', title: 'Vehicle Maintenance Request', author: 'Sarah - Fleet', status: 'IN REVIEW' }
  ]);

  const [heroSupportTickets, setHeroSupportTickets] = React.useState([
    { id: 'HERO-041', date: 'Oct 12', title: 'Monthly Billing Sync Error', status: 'IN REVIEW' },
    { id: 'HERO-032', date: 'Sep 28', title: 'Feature Request: Bulk Driver Import', status: 'SOLVED' }
  ]);

  // Support Form Input State
  const [ticketForm, setTicketForm] = React.useState({
    subject: '',
    description: ''
  });

  const handleHeroTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticketForm.subject || !ticketForm.description) {
      triggerToast('Please provide a subject and a description.');
      return;
    }
    const newTicket = {
      id: `HERO-${Math.floor(100 + Math.random() * 900)}`,
      date: 'Today',
      title: ticketForm.subject,
      status: 'IN REVIEW'
    };
    setHeroSupportTickets(prev => [newTicket, ...prev]);
    triggerToast('HERO Support ticket submitted successfully.');
    setTicketForm({ subject: '', description: '' });
  };

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl animate-fade-in">{toastMsg}</div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
        <span className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-600">
          <LifeBuoy className="w-6 h-6" />
        </span>
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">Support</h2>
          <p className="text-sm text-gray-500 mt-0.5">Manage internal team issues or contact HERO platform support.</p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex gap-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('internal')}
          className={`pb-3 font-bold text-sm tracking-wide transition-all border-b-2 flex items-center gap-2 cursor-pointer ${activeTab === 'internal'
            ? 'border-slate-900 text-gray-900'
            : 'border-transparent text-gray-400 hover:text-gray-700'
            }`}
        >
          <Users className="w-4 h-4" /> Team Support (Internal)
        </button>
        <button
          onClick={() => setActiveTab('hero-support')}
          className={`pb-3 font-bold text-sm tracking-wide transition-all border-b-2 flex items-center gap-2 cursor-pointer ${activeTab === 'hero-support'
            ? 'border-slate-900 text-gray-900'
            : 'border-transparent text-gray-400 hover:text-gray-700'
            }`}
        >
          <Headphones className="w-4 h-4" /> HERO Support
        </button>
      </div>

      {activeTab === 'internal' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Tickets List */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-6">
            <h3 className="font-black text-gray-900 text-base">Manage Internal Tickets</h3>

            <div className="space-y-4">
              {tickets.map((t, i) => (
                <div key={i} className="flex justify-between items-center p-5 bg-gray-50/50 rounded-2xl hover:bg-gray-50 transition-all border border-gray-100">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black text-white bg-slate-900 px-2 py-0.5 rounded">
                        {t.id}
                      </span>
                      <span className="text-xs text-gray-400 font-semibold">{t.date}</span>
                    </div>
                    <div className="font-bold text-gray-900 text-base">{t.title}</div>
                    <div className="text-xs text-gray-500 font-semibold">👤 {t.author}</div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-black border ${t.status === 'OPEN' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ticket History Right Bar */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-xs space-y-4">
            <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider border-b border-gray-50 pb-2">Ticket History</h4>
            <div className="space-y-4">
              {tickets.map((t, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-gray-400 font-mono">{t.id}</span>
                    <span className="text-gray-500">{t.date.split(',')[0]}</span>
                  </div>
                  <div className="text-xs font-bold text-gray-800 line-clamp-1">{t.title}</div>
                  <span className="inline-block text-[10px] font-black text-gray-500 border border-gray-200 bg-gray-50 px-1.5 py-0.2 rounded uppercase">
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Support Form */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-6">
            <h3 className="font-black text-gray-900 text-base">Contact HERO Support</h3>

            <form onSubmit={handleHeroTicketSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Subject / Issue Area</label>
                <input
                  type="text"
                  value={ticketForm.subject}
                  onChange={e => setTicketForm({ ...ticketForm, subject: e.target.value })}
                  placeholder="e.g. Billing discrepancy, API error..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Detailed Description</label>
                <textarea
                  rows="5"
                  value={ticketForm.description}
                  onChange={e => setTicketForm({ ...ticketForm, description: e.target.value })}
                  placeholder="Please describe your issue in detail. Include IDs if relevant."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] font-black text-slate-600 tracking-wider">
                  SLA: <span className="text-slate-900">NEXT BUSINESS DAY</span>
                </span>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs flex items-center gap-2"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>

          {/* Right Ticket history + Direct contacts cards */}
          <div className="lg:col-span-4 space-y-6">
            {/* Ticket history */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs space-y-4">
              <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider border-b border-gray-50 pb-2">Ticket History</h4>
              <div className="space-y-4">
                {heroSupportTickets.map((t, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-gray-400 font-mono">{t.id}</span>
                      <span className="text-gray-500">{t.date}</span>
                    </div>
                    <div className="text-xs font-bold text-gray-800 line-clamp-1">{t.title}</div>
                    <span className={`inline-block text-[10px] font-black border px-1.5 py-0.2 rounded uppercase ${t.status === 'SOLVED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="bg-[#0A0D14] text-white rounded-2xl p-5 border border-gray-800 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="text-sm font-bold">Direct Contact</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-0.5">Enterprise Support</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-slate-900/50 rounded-xl flex items-center gap-3 border border-slate-800/60">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Priority Hotline</div>
                    <div className="text-xs font-bold text-slate-200">+1 (800) 555-0199</div>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/50 rounded-xl flex items-center gap-3 border border-slate-800/60">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Email Support</div>
                    <div className="text-xs font-bold text-slate-200">support@hero.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
// COMPANY SETTINGS DASHBOARD VIEW
// ============================================================
const CompanySettingsDashboardView = () => {
  const [toastMsg, setToastMsg] = React.useState('');
  const triggerToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(''), 3000); };

  const [entityName, setEntityName] = React.useState('HERO Logistics AU Pty Ltd');
  const [phone, setPhone] = React.useState('+61 1800 000 000');
  const [address, setAddress] = React.useState('Level 4, 200 George St, Sydney NSW 2000');
  const [currency, setCurrency] = React.useState('AUD');

  const [specializations, setSpecializations] = React.useState({
    general: true,
    car: true,
    dangerous: true,
    refrigerated: true
  });

  const [regions, setRegions] = React.useState({
    nsw: true,
    vic: true,
    wa: false
  });

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl animate-fade-in">{toastMsg}</div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">Company Profile Setup</h2>
          <p className="text-sm text-gray-500 mt-0.5">Configure your core SaaS organization details, business niche, and operational regions.</p>
        </div>
        <button onClick={() => triggerToast('Profile saved successfully!')} className="flex items-center gap-2 px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 rounded-xl text-sm font-bold text-gray-900 transition-all cursor-pointer shadow-xs">
          <Save className="h-4 w-4" /> Save Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Form: Profile Settings */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-gray-100 shadow-xs space-y-6">

          {/* Registered Entity Name Row */}
          <div className="flex gap-4 items-start">
            <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-slate-400 flex-shrink-0">
              <Building className="w-8 h-8" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-wide">
                <Building className="w-3.5 h-3.5" /> Registered Entity Name
              </div>
              <input
                type="text"
                value={entityName}
                onChange={e => setEntityName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-base font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <p className="text-xs text-gray-400 font-medium">Official company name used for all legal invoicing and POD documents.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Business Specializations */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Business Specializations</h4>
              <div className="space-y-2.5">
                {[
                  { label: 'General Freight', key: 'general' },
                  { label: 'Car / Vehicle Transport', key: 'car' },
                  { label: 'Dangerous Goods (DG)', key: 'dangerous' },
                  { label: 'Refrigerated / Cold Chain', key: 'refrigerated' }
                ].map((spec) => (
                  <label key={spec.key} className="flex items-center gap-2.5 cursor-pointer text-sm font-bold text-gray-800">
                    <input
                      type="checkbox"
                      checked={specializations[spec.key]}
                      onChange={e => setSpecializations({ ...specializations, [spec.key]: e.target.checked })}
                      className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-400 h-4.5 w-4.5 cursor-pointer"
                    />
                    {spec.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Support Phone Number */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Support Phone Number</h4>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Headquarters Address */}
          <div className="space-y-1.5 pt-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Headquarters Address</h4>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
              />
            </div>
          </div>

        </div>

        {/* Right Panel: Regions & Zones, System Currency */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-6">
          {/* Regions & Zones */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-900 border-b border-gray-50 pb-2">
              <Globe className="w-4 h-4 text-gray-700" />
              <h3 className="text-sm font-bold">Regions & Zones</h3>
            </div>
            <p className="text-xs text-gray-500">Specify where your fleet currently operates.</p>

            <div className="space-y-3 pt-2">
              {[
                { label: 'New South Wales', key: 'nsw' },
                { label: 'Victoria', key: 'vic' },
                { label: 'Western Australia', key: 'wa' }
              ].map((region) => (
                <div key={region.key} className="flex justify-between items-center py-2.5 px-4 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-sm font-bold text-gray-700">{region.label}</span>
                  <button
                    onClick={() => setRegions({ ...regions, [region.key]: !regions[region.key] })}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${regions[region.key] ? 'bg-yellow-400' : 'bg-gray-200'
                      }`}
                  >
                    <span
                      className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${regions[region.key] ? 'translate-x-5' : 'translate-x-0'
                        }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* System Currency */}
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 text-gray-900 pb-2">
              <Globe className="w-4 h-4 text-gray-700" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">System Currency</h3>
            </div>
            <select
              value={currency}
              onChange={e => setCurrency(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="AUD">AUD - Australian Dollar ($)</option>
              <option value="USD">USD - US Dollar ($)</option>
              <option value="GBP">GBP - British Pound (£)</option>
              <option value="EUR">EUR - Euro (€)</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
};



// ============================================================
// SUBSCRIPTION & BILLING DASHBOARD VIEW
// ============================================================
const BillingDashboardView = () => {
  const [toastMsg, setToastMsg] = React.useState('');
  const triggerToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(''), 3000); };

  const billingHistory = [
    { amount: '$12,000.00', date: '14 Sep 2025', status: 'PAID' },
    { amount: '$10,500.00', date: '14 Sep 2024', status: 'PAID' }
  ];

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl animate-fade-in">{toastMsg}</div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
        <span className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-600">
          <CreditCard className="w-6 h-6" />
        </span>
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">Subscription & Billing</h2>
          <p className="text-sm text-gray-500 mt-0.5">Manage your HERO SaaS subscription and payment methods.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Plan Details */}
        <div className="lg:col-span-8 space-y-6">
          {/* Active Plan Banner */}
          <div className="bg-slate-950 text-[#ffffff] rounded-2xl p-8 relative overflow-hidden shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="inline-block px-3 py-1 bg-yellow-400 text-slate-950 text-[10px] font-black rounded-full uppercase tracking-wider mb-3">
                  Active Plan
                </span>
                <h3 className="text-2xl font-black tracking-tight">Enterprise Fleet</h3>
                <p className="text-xs text-gray-400 font-semibold mt-1">Billed annually at $12,000/yr</p>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Next Billing Date</div>
                <div className="text-2xl font-black text-[#ffffff]">14 Sep 2026</div>
              </div>
            </div>

            <div className="border-t border-slate-800/80 mt-8 pt-8">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Plan Inclusions</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
                {[
                  'Unlimited Branches & Warehouses',
                  'Advanced Driver Routing (AI)',
                  'Predictive Fleet Maintenance',
                  '24/7 Priority Hotline Support',
                  'Dedicated Success Manager',
                  'API & ERP Access Keys'
                ].map((inc, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-semibold text-gray-300">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                    {inc}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-8 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold">
                <Clock className="w-4 h-4 text-gray-500" />
                Subscription active since Sep 2024
              </div>
              <button
                onClick={() => triggerToast('Loading plan comparison...')}
                className="text-xs font-bold text-gray-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                Compare available plans <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Cancellation Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex justify-between items-center">
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Cancellation</h4>
              <p className="text-xs text-gray-400 mt-1">You can cancel or pause your subscription at any time.</p>
            </div>
            <button
              onClick={() => triggerToast('Please contact account manager to cancel subscription.')}
              className="px-5 py-2.5 bg-white border border-gray-200 text-red-600 rounded-xl text-xs font-bold hover:bg-red-50 cursor-pointer transition-colors shadow-xs"
            >
              Cancel Plan
            </button>
          </div>
        </div>

        {/* Right Column: Payment & History */}
        <div className="lg:col-span-4 space-y-6">
          {/* Payment Method Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-5">
            <h4 className="font-bold text-gray-400 text-xs uppercase tracking-wider pb-2 border-b border-gray-50">Payment Method</h4>

            {/* Credit Card Graphic */}
            <div
              style={{ backgroundColor: '#0B0B0B', color: '#ffffff' }}
              className="rounded-2xl p-5 flex flex-col justify-between h-36 shadow-lg relative overflow-hidden"
            >
              <div className="flex justify-between items-start">
                <div className="bg-white px-2.5 py-1 rounded text-[10px] font-black text-blue-900 font-mono tracking-wider">
                  VISA
                </div>
                <div className="text-yellow-500">
                  <Shield className="w-5 h-5" fill="currentColor" style={{ color: '#eab308' }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="font-mono text-lg tracking-widest" style={{ color: '#ffffff' }}>•••• •••• •••• 4122</div>
                <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest" style={{ color: '#94a3b8' }}>
                  <span style={{ color: '#94a3b8' }}>Hero Logistics Ltd</span>
                  <span style={{ color: '#94a3b8' }}>08/28</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => triggerToast('Redirecting to Stripe Customer Portal...')}
              className="w-full py-3 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2"
            >
              Manage in Stripe <ArrowUpRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-gray-400 text-center font-medium leading-relaxed">
              Secure billing portal provided by Stripe, Inc.
            </p>
          </div>

          {/* Billing History Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
            <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider border-b border-gray-50 pb-2">Billing History</h4>
            <div className="space-y-4.5">
              {billingHistory.map((hist, i) => (
                <div key={i} className="flex justify-between items-center py-1">
                  <div>
                    <div className="text-sm font-black text-gray-900">{hist.amount}</div>
                    <div className="text-[10px] text-gray-400 font-semibold mt-0.5">{hist.date}</div>
                  </div>
                  <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-wider">
                    {hist.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// MY PROFILE DASHBOARD VIEW
// ============================================================
const MyProfileDashboardView = () => {
  const [toastMsg, setToastMsg] = React.useState('');
  const triggerToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(''), 3000); };

  const [fullName, setFullName] = React.useState('Rajiv Mehta');
  const [phone, setPhone] = React.useState('+61 412 345 678');
  const [email] = React.useState('rajiv.m@herologistics.com');
  const [passwords, setPasswords] = React.useState({ current: '', newPw: '', confirm: '' });

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl animate-fade-in">{toastMsg}</div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-600">
            <User className="w-6 h-6" />
          </span>
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">My Profile</h2>
            <p className="text-sm text-gray-500 mt-0.5">Manage your personal information and security credentials</p>
          </div>
        </div>
        <button onClick={() => triggerToast('Profile saved successfully!')} className="flex items-center gap-2 px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 rounded-xl text-sm font-bold text-gray-900 transition-all cursor-pointer shadow-xs">
          <Save className="h-4 w-4" /> Save Profile
        </button>
      </div>

      {/* PERSONAL DETAILS CARD */}
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-xs space-y-6">
        <div>
          <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Personal Details</h3>
          <p className="text-xs text-gray-400 mt-0.5">Your identity on the platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-2">
          {/* Avatar Upload Column */}
          <div className="md:col-span-3 flex flex-col items-center gap-4">
            <div className="w-32 h-32 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-slate-300">
              <Grid className="w-10 h-10" />
            </div>
            <button
              onClick={() => triggerToast('Select a photo to upload...')}
              className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 transition-colors cursor-pointer shadow-xs"
            >
              Upload Photo
            </button>
          </div>

          {/* Fields Column */}
          <div className="md:col-span-9 space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Contact Number</label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Login Email</label>
              <input
                type="email"
                value={email}
                readOnly
                className="w-full px-4 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-sm text-gray-500 cursor-not-allowed font-medium"
              />
              <p className="text-xs text-gray-400 font-medium">Account ownership transfers must go through support.</p>
            </div>
          </div>
        </div>
      </div>

      {/* SAFETY & SECURITY CARD */}
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-xs space-y-6">
        <div className="flex gap-2.5 items-start">
          <Lock className="w-5 h-5 text-gray-700 mt-0.5" />
          <div>
            <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Safety & Security</h3>
            <p className="text-xs text-gray-400 mt-0.5">Update your password and 2FA settings</p>
          </div>
        </div>

        <div className="space-y-5 max-w-xl pt-2">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Current Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={passwords.current}
              onChange={e => setPasswords({ ...passwords, current: e.target.value })}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">New Password</label>
            <input
              type="password"
              placeholder="New Password"
              value={passwords.newPw}
              onChange={e => setPasswords({ ...passwords, newPw: e.target.value })}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Confirm New Password</label>
            <input
              type="password"
              placeholder="Confirm Password"
              value={passwords.confirm}
              onChange={e => setPasswords({ ...passwords, confirm: e.target.value })}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
            />
          </div>

          <button
            onClick={() => {
              if (passwords.newPw && passwords.newPw === passwords.confirm) {
                triggerToast('Password updated successfully!');
                setPasswords({ current: '', newPw: '', confirm: '' });
              } else {
                triggerToast('Passwords do not match or are empty.');
              }
            }}
            style={{ color: '#ffffff' }}
            className="px-6 py-2.5 bg-black hover:bg-slate-900 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs"
          >
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// SYSTEM AUDIT LOGS DASHBOARD VIEW
// ============================================================
const AuditLogsDashboardView = () => {
  const [toastMsg, setToastMsg] = React.useState('');
  const triggerToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(''), 3000); };
  const [search, setSearch] = React.useState('');
  const [sortOrder, setSortOrder] = React.useState('newest');

  const logs = [
    { refId: 'LOG-4412', name: 'Michael Adams', role: 'ADMIN', action: 'Modified System Settings', time: '10 mins ago', ip: '192.168.1.44' },
    { refId: 'LOG-4411', name: 'Sarah Mitchell', role: 'DISPATCH', action: 'Created New Job', time: '22 mins ago', ip: '192.168.1.101' },
    { refId: 'LOG-4410', name: 'Jack Taylor', role: 'DRIVER', action: 'Vehicle Status Update', time: '1 hr ago', ip: '172.16.0.4' },
    { refId: 'LOG-4409', name: 'Emma Stevens', role: 'WAREHOUSE', action: 'Scanned Dispatch Cargo', time: '2 hrs ago', ip: '192.168.1.15' },
    { refId: 'LOG-4408', name: 'Liam Smith', role: 'DRIVER', action: 'Updated POD Signature', time: '3 hrs ago', ip: '172.16.0.8' }
  ];

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl animate-fade-in">{toastMsg}</div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">System Audit Logs</h2>
          <p className="text-sm text-gray-500 mt-0.5">Activity traceability including role changes, login history, and data mutations.</p>
        </div>
        <button onClick={() => triggerToast('Logs exported successfully!')} className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs">
          <Download className="h-4 w-4" /> Export Logs
        </button>
      </div>

      {/* Search & Sort bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-4 flex flex-wrap items-center gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by user or action..."
            className="pl-10 pr-4 py-2.5 w-full bg-gray-50 border border-gray-150 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="bg-white border border-gray-200 text-gray-700 py-2.5 px-4 rounded-xl text-sm font-semibold focus:outline-none cursor-pointer shadow-xs"
          >
            <option value="newest">Sort By: Newest</option>
            <option value="oldest">Sort By: Oldest</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto min-w-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase bg-gray-50/50">
                <th className="text-left py-4 px-5">Ref ID</th>
                <th className="text-left py-4 px-5">User & Role</th>
                <th className="text-left py-4 px-5">Action Taken</th>
                <th className="text-left py-4 px-5">Timestamp</th>
                <th className="text-left py-4 px-5">IP Address</th>
                <th className="text-left py-4 px-5">Details</th>
              </tr>
            </thead>
            <tbody>
              {logs
                .filter(log => {
                  const matchQuery = log.name.toLowerCase().includes(search.toLowerCase()) ||
                    log.action.toLowerCase().includes(search.toLowerCase()) ||
                    log.refId.toLowerCase().includes(search.toLowerCase());
                  return matchQuery;
                })
                .map((log, idx) => (
                  <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/30 transition-colors">
                    <td className="py-4 px-5 font-mono text-xs text-gray-400 font-bold">{log.refId}</td>
                    <td className="py-4 px-5">
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{log.name}</div>
                        <div className="text-[10px] font-black text-gray-400 mt-0.5 tracking-wider uppercase">{log.role}</div>
                      </div>
                    </td>
                    <td className="py-4 px-5 font-bold text-gray-850 text-sm">{log.action}</td>
                    <td className="py-4 px-5 text-gray-500 font-semibold text-xs">{log.time}</td>
                    <td className="py-4 px-5 text-gray-400 font-mono text-xs">{log.ip}</td>
                    <td className="py-4 px-5">
                      <button
                        onClick={() => triggerToast(`Viewing details for ${log.refId}`)}
                        className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                      >
                        VIEW
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default function CompanyAdminDashboard({ activeTab, setActiveTab }) {
  if (activeTab === 'audit') {
    return <AuditLogsDashboardView />;
  }

  if (activeTab === 'command-center' || activeTab === 'overview') {
    return <CommandCenterDashboard setActiveTab={setActiveTab} />;
  }

  if (activeTab === 'loads') {
    return <LoadsDashboardView />;
  }

  if (activeTab === 'vehicles' || activeTab === 'fleet' || activeTab === 'vehicle-registry') {
    return <VehiclesDashboardView />;
  }

  if (activeTab === 'branches') {
    return <BranchesDashboardView />;
  }

  if (activeTab === 'drivers') {
    return <DriversListDashboard />;
  }

  if (activeTab === 'customers') {
    return <CustomersDashboardView />;
  }

  if (activeTab === 'assets' || activeTab === 'asset-inventory') {
    return <AssetInventoryDashboardView />;
  }

  if (activeTab === 'live-tracking') {
    return <LiveTrackingDashboard />;
  }

  if (activeTab === 'warehouse') {
    return <WarehouseDashboard />;
  }

  if (activeTab === 'reports') {
    return <ReportsDashboard />;
  }

  if (activeTab === 'messages') {
    return <MessagesDashboard />;
  }

  if (activeTab === 'safety-checklists') {
    return <SafetyChecklistsDashboardView />;
  }

  if (activeTab === 'delivery-issues' || activeTab === 'exceptions') {
    return <ExceptionsDashboardView />;
  }

  if (activeTab === 'my-tickets') {
    return <MyTicketsDashboard />;
  }

  if (activeTab === 'open-tickets') {
    return <OpenTicketsDashboard />;
  }

  if (activeTab === 'knowledge-base') {
    return <KnowledgeBaseDashboard />;
  }

  if (activeTab === 'finance') {
    return <FinanceDashboardView />;
  }

  if (activeTab === 'user-roles' || activeTab === 'users') {
    return <UserRolesDashboardView />;
  }

  if (activeTab === 'support' || activeTab === 'helpline') {
    return <SupportDashboardView />;
  }

  if (activeTab === 'company-settings' || activeTab === 'company') {
    return <CompanySettingsDashboardView />;
  }

  if (activeTab === 'subscription-billing' || activeTab === 'billing') {
    return <BillingDashboardView />;
  }

  if (activeTab === 'my-profile') {
    return <MyProfileDashboardView />;
  }

  // Placeholder for other tabs
  return (
    <div className="flex items-center justify-center h-[70vh]">
      <div className="text-xl text-gray-500 font-semibold uppercase tracking-wider">
        {activeTab ? activeTab.replace('-', ' ') : 'Select a tab'}
      </div>
    </div>
  );
}
