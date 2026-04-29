"use client";
import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  User, 
  Search, 
  MoreVertical, 
  Filter,
  ShieldCheck,
  Plus,
  X
} from 'lucide-react';

const App = () => {
  // Local State Management
  const [tickets, setTickets] = useState([
    {
      id: "TICK-8801",
      subject: "WiFi not working in Room 302",
      sender: "Rahat Khan",
      priority: "High",
      status: "Open",
      createdAt: "2023-10-24 10:30 AM",
      category: "Technical",
      messages: [
        { role: 'guest', text: 'I am trying to connect to the WiFi but it says "No Internet". Please help.', time: '10:30 AM' }
      ]
    },
    {
      id: "TICK-8802",
      subject: "AC Maintenance Request",
      sender: "Tanvir Ahmed",
      priority: "Medium",
      status: "Resolved",
      createdAt: "2023-10-23 02:15 PM",
      category: "Maintenance",
      messages: [
        { role: 'guest', text: 'The AC is making a loud noise.', time: '02:15 PM' },
        { role: 'admin', text: 'Maintenance team has fixed the unit.', time: '04:00 PM' }
      ]
    }
  ]);

  const [activeTab, setActiveTab] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [isNewTicketModal, setIsNewTicketModal] = useState(false);
  const [newTicketData, setNewTicketData] = useState({ subject: '', category: 'General', priority: 'Medium', message: '' });

  // Filter Logic
  const filteredTickets = tickets.filter(t => 
    activeTab === 'all' ? true : t.status.toLowerCase() === activeTab
  );

  // Handle Reply
  const handleSendReply = () => {
    if (!newMessage.trim()) return;
    
    const updatedTickets = tickets.map(t => {
      if (t.id === selectedTicket.id) {
        return {
          ...t,
          status: 'Pending',
          messages: [...t.messages, { role: 'admin', text: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]
        };
      }
      return t;
    });

    setTickets(updatedTickets);
    setSelectedTicket(updatedTickets.find(t => t.id === selectedTicket.id));
    setNewMessage('');
  };

  // Handle New Ticket (Guest View Simulation)
  const handleCreateTicket = (e) => {
    e.preventDefault();
    const newTicket = {
      id: `TICK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: newTicketData.subject,
      sender: "Guest User", // Mocked
      priority: newTicketData.priority,
      status: "Open",
      createdAt: new Date().toLocaleString(),
      category: newTicketData.category,
      messages: [{ role: 'guest', text: newTicketData.message, time: 'Just now' }]
    };
    setTickets([newTicket, ...tickets]);
    setIsNewTicketModal(false);
    setNewTicketData({ subject: '', category: 'General', priority: 'Medium', message: '' });
  };

  const updateStatus = (id, newStatus) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: newStatus } : t));
    if(selectedTicket?.id === id) setSelectedTicket({...selectedTicket, status: newStatus});
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans overflow-hidden">
      
      {/* Sidebar - Ticket Navigation */}
      <div className="w-full md:w-96 bg-white border-r border-slate-100 flex flex-col">
        <div className="p-6 border-b border-slate-50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">Support Desk</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admin Assistance Only</p>
            </div>
            <button 
              onClick={() => setIsNewTicketModal(true)}
              className="p-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              placeholder="Search tickets..."
              className="w-full bg-slate-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-slate-200"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex px-6 py-4 gap-4 border-b border-slate-50 overflow-x-auto no-scrollbar">
          {['all', 'open', 'pending', 'resolved'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[10px] font-black uppercase tracking-widest whitespace-nowrap pb-2 border-b-2 transition-all ${activeTab === tab ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Ticket List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredTickets.map(ticket => (
            <div 
              key={ticket.id}
              onClick={() => setSelectedTicket(ticket)}
              className={`p-4 rounded-[24px] cursor-pointer transition-all border ${selectedTicket?.id === ticket.id ? 'bg-slate-900 border-slate-900 shadow-lg shadow-slate-200' : 'bg-white border-slate-100 hover:border-slate-200'}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-md ${selectedTicket?.id === ticket.id ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {ticket.id}
                </span>
                <span className={`flex items-center gap-1 text-[8px] font-black uppercase ${ticket.priority === 'High' ? 'text-rose-500' : 'text-amber-500'}`}>
                  <AlertCircle size={10} /> {ticket.priority}
                </span>
              </div>
              <h3 className={`text-sm font-bold truncate ${selectedTicket?.id === ticket.id ? 'text-white' : 'text-slate-900'}`}>{ticket.subject}</h3>
              <div className="flex items-center gap-2 mt-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${selectedTicket?.id === ticket.id ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-600'}`}>
                  {ticket.sender[0]}
                </div>
                <p className={`text-[10px] font-medium ${selectedTicket?.id === ticket.id ? 'text-slate-300' : 'text-slate-500'}`}>{ticket.sender}</p>
                <div className={`ml-auto w-2 h-2 rounded-full ${ticket.status === 'Open' ? 'bg-green-500' : ticket.status === 'Pending' ? 'bg-amber-500' : 'bg-slate-300'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col bg-white">
        {selectedTicket ? (
          <>
            {/* Ticket Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-50 rounded-2xl text-slate-900">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-slate-900">{selectedTicket.subject}</h2>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    <span>{selectedTicket.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-emerald-600"><ShieldCheck size={12}/> Verified Guest</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <select 
                  value={selectedTicket.status}
                  onChange={(e) => updateStatus(selectedTicket.id, e.target.value)}
                  className="bg-slate-50 border-none text-[10px] font-black uppercase tracking-widest rounded-xl px-4 py-2 focus:ring-0 cursor-pointer"
                >
                  <option value="Open">Open</option>
                  <option value="Pending">Pending</option>
                  <option value="Resolved">Resolved</option>
                </select>
                <button className="p-2 hover:bg-slate-50 rounded-xl transition-all">
                  <MoreVertical size={20} className="text-slate-400" />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30">
               <div className="flex justify-center">
                 <span className="text-[10px] font-bold text-slate-400 bg-white px-4 py-1 rounded-full border border-slate-100 uppercase tracking-widest">
                   Conversation Started {selectedTicket.createdAt}
                 </span>
               </div>

               {selectedTicket.messages.map((msg, idx) => (
                 <div key={idx} className={`flex ${msg.role === 'admin' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] space-y-1 ${msg.role === 'admin' ? 'items-end' : 'items-start'}`}>
                      <div className={`p-4 rounded-[26px] text-sm font-bold shadow-sm ${msg.role === 'admin' ? 'bg-slate-900 text-white rounded-tr-none' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'}`}>
                        {msg.text}
                      </div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">{msg.role === 'admin' ? 'Support Admin' : selectedTicket.sender} • {msg.time}</p>
                    </div>
                 </div>
               ))}
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-slate-100">
              <div className="bg-slate-50 rounded-[30px] p-2 flex items-center gap-2 border border-slate-100 focus-within:border-slate-300 transition-all">
                <input 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
                  placeholder="Type your response to guest..."
                  className="flex-1 bg-transparent border-none py-4 px-6 text-sm font-bold focus:ring-0"
                />
                <button 
                  onClick={handleSendReply}
                  className="bg-slate-900 text-white p-4 rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-[9px] font-bold text-slate-400 text-center mt-4 uppercase tracking-[0.2em]">Private Support Channel — No Owner Visibility</p>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
            <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mb-6 text-slate-200">
              <MessageSquare size={48} />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Select a Ticket</h2>
            <p className="text-slate-400 max-w-xs mx-auto text-sm mt-2 font-medium">Click on a support request from the sidebar to start assisting guests.</p>
          </div>
        )}
      </div>

      {/* New Ticket Modal (Simulating Guest Side) */}
      {isNewTicketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsNewTicketModal(false)} />
          <div className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">New Support Ticket</h2>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Direct Contact with Admin</p>
                </div>
                <button onClick={() => setIsNewTicketModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={20} className="text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleCreateTicket} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Subject</label>
                  <input 
                    required 
                    value={newTicketData.subject}
                    onChange={(e) => setNewTicketData({...newTicketData, subject: e.target.value})}
                    placeholder="Brief summary of issue"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-slate-200 font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Category</label>
                    <select 
                      value={newTicketData.category}
                      onChange={(e) => setNewTicketData({...newTicketData, category: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none font-bold appearance-none cursor-pointer"
                    >
                      <option>General</option>
                      <option>Technical</option>
                      <option>Maintenance</option>
                      <option>Billing</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Priority</label>
                    <select 
                      value={newTicketData.priority}
                      onChange={(e) => setNewTicketData({...newTicketData, priority: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none font-bold appearance-none cursor-pointer"
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Message</label>
                  <textarea 
                    required
                    value={newTicketData.message}
                    onChange={(e) => setNewTicketData({...newTicketData, message: e.target.value})}
                    rows="4"
                    placeholder="Describe your issue in detail..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-slate-200 font-bold resize-none"
                  />
                </div>

                <button className="w-full bg-slate-900 text-white py-5 rounded-[26px] font-black text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 mt-2 flex items-center justify-center gap-2">
                  <Send size={18} />
                  Submit Ticket
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;