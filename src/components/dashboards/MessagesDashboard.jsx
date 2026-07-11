import React from 'react';
import { MessageSquare, Search, Phone, Video, MoreVertical, Send, Paperclip } from 'lucide-react';

export default function MessagesDashboard() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 h-[calc(100vh-80px)] flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 flex-shrink-0">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-2xl font-extrabold text-gray-900 tracking-tight">Messages</h1>
          <p className="text-gray-500 mt-1">Unified communication for dispatch, drivers, and customers</p>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl border border-gray-100 shadow-xs flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r border-gray-100 flex flex-col bg-gray-50/50">
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {[
              { name: 'Dispatch Team', msg: 'New load L-12548 assigned to you.', time: '09:15 AM', unread: 1 },
              { name: 'John D. (Driver)', msg: 'At delivery location, waiting for gate access.', time: '10:24 AM', unread: 2 },
              { name: 'Mike T.', msg: 'Can you confirm pickup time window?', time: '08:47 AM', unread: 3 },
              { name: 'Customer Support', msg: 'Invoice INV-3021 has been generated.', time: 'Yesterday', unread: 0 },
            ].map((chat, i) => (
              <div key={i} className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${i === 1 ? 'bg-white border-l-4 border-l-yellow-400' : 'hover:bg-white'}`}>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-sm font-bold text-gray-900">{chat.name}</h4>
                  <span className="text-[10px] font-semibold text-gray-400">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500 truncate max-w-[200px]">{chat.msg}</p>
                  {chat.unread > 0 && (
                    <span className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white z-10 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                JD
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">John D. (Driver)</h3>
                <span className="text-[10px] text-green-500 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Phone className="w-4 h-4" /></button>
              <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Video className="w-4 h-4" /></button>
              <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-gray-50/30">
            {/* Dummy Chat Messages */}
            <div className="flex flex-col gap-1 items-center mb-6">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-gray-100">Today</span>
            </div>
            
            <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600 font-bold text-xs">JD</div>
              <div>
                <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none shadow-xs text-sm text-gray-700">
                  I have arrived at the Melbourne terminal.
                </div>
                <span className="text-[9px] text-gray-400 font-semibold mt-1 block">10:15 AM</span>
              </div>
            </div>

            <div className="flex gap-3 max-w-[80%] ml-auto flex-row-reverse">
              <div className="w-8 h-8 rounded-full bg-yellow-400 flex-shrink-0 flex items-center justify-center text-gray-900 font-bold text-xs">ME</div>
              <div>
                <div className="bg-[#0B0B0B] text-white p-3 rounded-2xl rounded-tr-none shadow-xs text-sm">
                  Great. Head to bay 4 for unloading.
                </div>
                <span className="text-[9px] text-gray-400 font-semibold mt-1 block text-right">10:18 AM</span>
              </div>
            </div>
            
            <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600 font-bold text-xs">JD</div>
              <div>
                <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none shadow-xs text-sm text-gray-700">
                  At delivery location, waiting for gate access.
                </div>
                <span className="text-[9px] text-gray-400 font-semibold mt-1 block">10:24 AM</span>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-100 bg-white">
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Paperclip className="w-5 h-5" /></button>
              <input 
                type="text" 
                placeholder="Type your message..." 
                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="p-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-xl transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
