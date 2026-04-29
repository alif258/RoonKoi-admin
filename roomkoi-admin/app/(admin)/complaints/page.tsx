"use client";
import React, { useState } from 'react';
import { 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Filter, 
  MessageSquare, 
  MoreVertical, 
  Search, 
  ArrowUpRight, 
  ChevronRight,
  Plus,
  Wrench,
  Zap,
  ShieldAlert,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Sample Complaint Data
  const complaints = [
    {
      id: "C-4829",
      tenant: "Arif Ahmed",
      property: "Lake View Tower - A4",
      category: "Plumbing",
      issue: "Water leakage in master bathroom",
      priority: "High",
      status: "Pending",
      date: "2 hours ago",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arif"
    },
    {
      id: "C-4830",
      tenant: "Nusrat Jahan",
      property: "Green Valley - 302",
      category: "Electrical",
      issue: "Short circuit in kitchen socket",
      priority: "Urgent",
      status: "In Progress",
      date: "5 hours ago",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nusrat"
    },
    {
      id: "C-4831",
      tenant: "Rakib Hossain",
      property: "Skyline Heights - B12",
      category: "Security",
      issue: "Main gate sensor not working",
      priority: "Medium",
      status: "Resolved",
      date: "1 day ago",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rakib"
    },
    {
      id: "C-4832",
      tenant: "Maliha Islam",
      property: "Lake View Tower - B1",
      category: "AC/HVAC",
      issue: "AC making loud noise",
      priority: "Low",
      status: "Pending",
      date: "Yesterday",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maliha"
    },
    {
      id: "C-4833",
      tenant: "Tanvir Rahman",
      property: "Blue Horizon - 10C",
      category: "Cleaning",
      issue: "Corridor needs immediate cleaning",
      priority: "Low",
      status: "Resolved",
      date: "2 days ago",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tanvir"
    }
  ];

  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'Urgent': return 'bg-rose-50 text-rose-600 border-rose-100 ring-rose-500/20';
      case 'High': return 'bg-orange-50 text-orange-600 border-orange-100 ring-orange-500/20';
      case 'Medium': return 'bg-amber-50 text-amber-600 border-amber-100 ring-amber-500/20';
      default: return 'bg-slate-50 text-slate-500 border-slate-100 ring-slate-500/10';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Resolved': return <span className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-[11px] font-bold border border-emerald-100"><CheckCircle2 size={12} /> Resolved</span>;
      case 'In Progress': return <span className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-[11px] font-bold border border-blue-100"><Clock size={12} /> In Progress</span>;
      default: return <span className="flex items-center gap-1.5 text-orange-600 bg-orange-50 px-3 py-1 rounded-full text-[11px] font-bold border border-orange-100"><AlertCircle size={12} /> Pending</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Simplified Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#5A4CFF] font-bold text-[10px] uppercase tracking-[0.2em]">
              <MessageSquare size={14} className="stroke-[3px]" />
              Property Support
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Complaints</h1>
            <p className="text-slate-500 text-sm font-medium">Monitoring and resolving tenant requests in real-time.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden md:flex -space-x-3 items-center mr-2">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=agent${i}`} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" alt="agent" />
                ))}
                <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-400">+4</div>
            </div>
            <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3.5 rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
              <Plus size={18} strokeWidth={3} />
              Add Complaint
            </button>
          </div>
        </div>

        {/* Action Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <StatCard icon={<ShieldAlert />} count="12" label="Urgent Tickets" color="rose" />
          <StatCard icon={<Wrench />} count="08" label="In Progress" color="blue" />
          <StatCard icon={<CheckCircle2 />} count="154" label="Resolved" color="emerald" />
          <StatCard icon={<Zap />} count="1.5h" label="Avg Response" color="amber" />
        </div>

        {/* Main Content Area */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
          
          {/* Internal Navigation & Search */}
          <div className="p-6 md:p-8 flex flex-col xl:flex-row gap-6 justify-between items-center bg-white border-b border-slate-50">
            <div className="flex bg-slate-100/50 p-1 rounded-2xl w-full xl:w-auto">
              {['all', 'pending', 'in progress', 'resolved'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-black capitalize transition-all whitespace-nowrap ${
                    activeTab === tab ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-100' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full xl:w-auto">
              <div className="relative flex-1 xl:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search complaints, tenants..."
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-indigo-100 outline-none transition transition-all placeholder:text-slate-400"
                />
              </div>
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`p-3.5 rounded-2xl transition-all border flex items-center gap-2 font-bold text-xs ${
                  isFilterOpen ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50'
                }`}
              >
                <SlidersHorizontal size={18} />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>

          {/* Complaints Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-slate-50/30">
                  <th className="pl-8 pr-4 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Issue & Tenant</th>
                  <th className="px-4 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Category</th>
                  <th className="px-4 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Priority</th>
                  <th className="px-4 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Status</th>
                  <th className="px-4 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Reported</th>
                  <th className="pl-4 pr-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {complaints.map((item) => (
                  <tr key={item.id} className="group hover:bg-slate-50/80 transition-all duration-200">
                    <td className="pl-8 pr-4 py-6">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <img src={item.avatar} className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 object-cover" alt="" />
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${item.status === 'Resolved' ? 'bg-emerald-500' : 'bg-orange-500'}`}></div>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[13px] font-black text-slate-900 group-hover:text-[#5A4CFF] transition-colors">{item.issue}</span>
                          <span className="text-[11px] font-bold text-slate-400 mt-0.5">{item.tenant} • <span className="text-slate-300 font-medium">{item.id}</span></span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#5A4CFF]"></div>
                        <span className="text-[11px] font-black text-slate-600 uppercase tracking-wide">{item.category}</span>
                      </div>
                    </td>
                    <td className="px-4 py-6">
                      <span className={`text-[9px] font-black px-3 py-1 rounded-lg border uppercase tracking-wider ${getPriorityStyles(item.priority)}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="px-4 py-6">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="px-4 py-6 text-xs text-slate-400 font-bold">
                      {item.date}
                    </td>
                    <td className="pl-4 pr-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button className="flex items-center gap-1.5 bg-white border border-slate-200 text-slate-600 px-3 py-1.5 rounded-xl text-[11px] font-bold hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95 shadow-sm">
                          Details <ChevronRight size={14} />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-slate-900 rounded-lg">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Simple Pagination */}
          <div className="p-6 bg-slate-50/20 flex items-center justify-between border-t border-slate-50">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Page 1 of 12</span>
            <div className="flex gap-2">
              <button className="p-2.5 rounded-xl border border-slate-100 bg-white text-slate-400 hover:text-slate-600 transition disabled:opacity-50" disabled>
                <ChevronDown className="rotate-90" size={18} />
              </button>
              <button className="p-2.5 rounded-xl border border-slate-100 bg-white text-slate-600 hover:bg-[#5A4CFF] hover:text-white transition shadow-sm">
                <ChevronDown className="-rotate-90" size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-component for Stats
const StatCard = ({ icon, count, label, color }) => {
  const colors = {
    rose: "bg-rose-50 text-rose-500",
    blue: "bg-blue-50 text-blue-500",
    emerald: "bg-emerald-50 text-emerald-500",
    amber: "bg-amber-50 text-amber-600"
  };
  
  return (
    <div className="bg-white p-6 rounded-[28px] border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-all group">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${colors[color]}`}>
        {React.cloneElement(icon, { size: 24, strokeWidth: 2.5 })}
      </div>
      <div>
        <h3 className="text-2xl font-black text-slate-900 leading-none">{count}</h3>
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider mt-1">{label}</p>
      </div>
    </div>
  );
};

export default App;