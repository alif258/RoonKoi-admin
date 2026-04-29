"use client";

import React, { useState } from 'react';
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MoreVertical,
  Calendar,
  DollarSign,
  Wrench,
  MessageSquare,
  ChevronRight,
  UtensilsCrossed,
  Coffee,
  Users,
  BarChart3,
  TrendingUp,
  PieChart as PieChartIcon
} from 'lucide-react';

const MOCK_INVOICES = [
  {
    id: "INV-2026-001",
    tenant: "Ariful Islam",
    property: "Dhanmondi Sky Flat",
    amount: 15500,
    dueDate: "05 Mar 2026",
    status: "PAID",
    type: "Rent + Utility"
  },
  {
    id: "INV-2026-002",
    tenant: "Sakib Ahmed",
    property: "Banani Residence",
    amount: 22000,
    dueDate: "07 Mar 2026",
    status: "OVERDUE",
    type: "Full Rent"
  },
  {
    id: "INV-2026-003",
    tenant: "Nusrat Jahan",
    property: "Uttara Female Mess",
    amount: 8500,
    dueDate: "10 Mar 2026",
    status: "PENDING",
    type: "Seat Rent"
  }
];

const MOCK_COMPLAINTS = [
  {
    id: "CMP-4401",
    tenant: "Sakib Ahmed",
    category: "Electrical",
    issue: "AC not cooling in Room 4A",
    status: "IN_PROGRESS",
    priority: "HIGH",
    date: "2 hours ago"
  },
  {
    id: "CMP-4402",
    tenant: "Nusrat Jahan",
    category: "Plumbing",
    issue: "Water leakage in washroom",
    status: "PENDING",
    priority: "MEDIUM",
    date: "5 hours ago"
  }
];

const MOCK_SUBSCRIPTIONS = [
  {
    id: "SUB-101",
    tenant: "Kamrul Hassan",
    plan: "Full Month (3 Meals)",
    status: "ACTIVE",
    expiry: "30 Mar 2026",
    payment: "PAID"
  },
  {
    id: "SUB-102",
    tenant: "Sumaiya Akter",
    plan: "Breakfast + Dinner",
    status: "EXPIRED",
    expiry: "25 Feb 2026",
    payment: "DUE"
  }
];

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState('ALL');
  const [view, setView] = useState('BILLING'); // 'BILLING', 'MAINTENANCE', 'FOOD', or 'REPORTS'

  return (
    <div className="space-y-6 pb-20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            {view === 'BILLING' ? 'Billing & Payments' : 
             view === 'MAINTENANCE' ? 'Complaints & Maintenance' : 
             view === 'FOOD' ? 'Food Subscription' : 'Reports & Analytics'}
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            {view === 'BILLING' ? 'Manage invoices and track revenue.' : 
             view === 'MAINTENANCE' ? 'Track tenant issues and repairs.' :
             view === 'FOOD' ? 'Manage meal plans and subscribers.' : 
             'Visualize financial performance and occupancy rates.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="flex bg-slate-100 p-1 rounded-2xl">
            {['BILLING', 'MAINTENANCE', 'FOOD', 'REPORTS'].map((v) => (
              <button 
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === v ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
              >
                {v.charAt(0) + v.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95">
            <Plus size={18} /> {view === 'BILLING' ? 'Invoice' : view === 'MAINTENANCE' ? 'Ticket' : view === 'FOOD' ? 'Subscriber' : 'Export PDF'}
          </button>
        </div>
      </div>

      {view === 'BILLING' && (
        <>
          {/* Revenue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 p-8 rounded-[40px] text-white relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Total Collection (March)</p>
                <h2 className="text-4xl font-black mb-4">৳ 4,85,200</h2>
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                  <div className="w-6 h-6 bg-emerald-400/20 rounded-full flex items-center justify-center">
                    <ArrowUpRight size={14} />
                  </div>
                  +12.5% from last month
                </div>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <DollarSign size={120} />
              </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Pending Amount</p>
                <h2 className="text-3xl font-black text-slate-900">৳ 62,400</h2>
              </div>
              <div className="mt-4 flex items-center gap-2 text-slate-400 text-xs font-bold">
                <Clock size={16} /> 14 Invoices pending
              </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-rose-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Overdue</p>
                <h2 className="text-3xl font-black text-slate-900">৳ 18,500</h2>
              </div>
              <div className="mt-4 flex items-center gap-2 text-rose-500 text-xs font-bold">
                <AlertCircle size={16} /> 3 Critical delays
              </div>
            </div>
          </div>

          {/* Invoice Table Section */}
          <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row gap-6 justify-between items-center">
              <div className="flex bg-slate-100 p-1 rounded-2xl w-full md:w-auto">
                {['ALL', 'PAID', 'PENDING', 'OVERDUE'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                      activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Search Invoice..." className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <button className="p-3 bg-slate-50 text-slate-600 rounded-2xl hover:bg-slate-100 transition-all border border-slate-100"><Download size={20} /></button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Invoice</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tenant & Property</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {MOCK_INVOICES.map((inv) => (
                    <tr key={inv.id} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${inv.status === 'PAID' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}><FileText size={20} /></div>
                          <div>
                            <p className="font-bold text-slate-900 text-sm leading-none mb-1">{inv.id}</p>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tight"><Calendar size={12} /> {inv.dueDate}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <p className="font-bold text-slate-900 text-sm mb-1">{inv.tenant}</p>
                        <p className="text-xs text-slate-400">{inv.property}</p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="font-black text-slate-900 text-sm">৳ {inv.amount.toLocaleString()}</p>
                        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter">{inv.type}</p>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex justify-center">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${inv.status === 'PAID' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : inv.status === 'OVERDUE' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>{inv.status}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition-colors bg-white border border-slate-100 shadow-sm"><Download size={16} /></button>
                          <button className="p-2 hover:bg-slate-100 text-slate-400 rounded-lg transition-colors bg-white border border-slate-100 shadow-sm"><MoreVertical size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {view === 'MAINTENANCE' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <StatCard title="Active Tickets" count="12" icon={Clock} color="text-orange-500" />
             <StatCard title="In Progress" count="05" icon={Wrench} color="text-indigo-600" />
             <StatCard title="Resolved" count="84" icon={CheckCircle2} color="text-emerald-500" />
             <StatCard title="Unassigned" count="03" icon={AlertCircle} color="text-rose-500" />
          </div>
          <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
             <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-900">Recent Complaints</h3>
                <button className="text-indigo-600 text-xs font-black uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">View All <ChevronRight size={14} /></button>
             </div>
             <div className="divide-y divide-slate-50">
               {MOCK_COMPLAINTS.map((cmp) => (
                 <div key={cmp.id} className="p-8 hover:bg-slate-50/50 transition-colors flex flex-col md:flex-row gap-6 items-start md:items-center justify-between group">
                    <div className="flex gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${cmp.priority === 'HIGH' ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'}`}><MessageSquare size={24} /></div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-tighter">{cmp.id}</span>
                          <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${cmp.priority === 'HIGH' ? 'bg-rose-600 text-white shadow-lg shadow-rose-100' : 'bg-slate-200 text-slate-600'}`}>{cmp.priority}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 mb-1">{cmp.issue}</h4>
                        <div className="flex gap-4 text-xs text-slate-400 font-medium"><p className="flex items-center gap-1.5"><User size={12} /> {cmp.tenant}</p><p className="flex items-center gap-1.5"><Clock size={12} /> {cmp.date}</p></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 w-full md:w-auto">
                       <div className="flex-1 md:flex-none text-center px-6">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                          <span className={`text-[10px] font-black uppercase tracking-widest ${cmp.status === 'IN_PROGRESS' ? 'text-indigo-600' : 'text-orange-500'}`}>{cmp.status.replace('_', ' ')}</span>
                       </div>
                       <button className="p-3 bg-white border border-slate-100 rounded-xl shadow-sm text-slate-400 hover:text-indigo-600 transition-all"><MoreVertical size={20} /></button>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      )}

      {view === 'FOOD' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <StatCard title="Total Subscribers" count="42" icon={Users} color="text-indigo-600" />
             <StatCard title="Active Plans" count="38" icon={CheckCircle2} color="text-emerald-500" />
             <StatCard title="Due Payments" count="04" icon={AlertCircle} color="text-rose-500" />
             <StatCard title="Daily Meals" count="126" icon={UtensilsCrossed} color="text-orange-500" />
          </div>
          <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
             <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-900">Subscription Management</h3>
                <div className="flex gap-2">
                   <button className="px-4 py-2 bg-slate-50 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-slate-100">Meal Chart</button>
                   <button className="px-4 py-2 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-indigo-100">Plans</button>
                </div>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Subscriber</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Plan</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Expiry</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Payment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {MOCK_SUBSCRIPTIONS.map((sub) => (
                      <tr key={sub.id} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-black text-xs">{sub.tenant[0]}</div>
                              <div><p className="font-bold text-slate-900 text-sm">{sub.tenant}</p><p className="text-[10px] font-bold text-slate-400 uppercase">{sub.id}</p></div>
                           </div>
                        </td>
                        <td className="px-8 py-6 text-xs font-bold text-slate-700">{sub.plan}</td>
                        <td className="px-8 py-6 text-xs font-bold text-slate-400">{sub.expiry}</td>
                        <td className="px-8 py-6 text-center">
                           <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${sub.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>{sub.status}</span>
                        </td>
                        <td className="px-8 py-6 text-right">
                           <span className={`text-xs font-black ${sub.payment === 'PAID' ? 'text-emerald-500' : 'text-rose-500'}`}>{sub.payment}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        </div>
      )}

      {view === 'REPORTS' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Chart Section Simulation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-black text-slate-900">Revenue Growth</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Monthly Performance</p>
                </div>
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><TrendingUp size={24} /></div>
              </div>
              
              {/* Simple CSS Chart Mockup */}
              <div className="h-64 flex items-end gap-4 px-2">
                {[45, 60, 55, 80, 70, 95, 85].map((val, i) => (
                  <div key={i} className="flex-1 group relative">
                    <div 
                      style={{ height: `${val}%` }} 
                      className={`w-full rounded-t-xl transition-all duration-700 cursor-pointer ${i === 5 ? 'bg-indigo-600' : 'bg-slate-100 group-hover:bg-indigo-200'}`}
                    ></div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      ৳ {val * 10}k
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 px-2 text-[10px] font-black text-slate-400 uppercase">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-black text-slate-900">Expense Breakdown</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Where the money goes</p>
                </div>
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl"><PieChartIcon size={24} /></div>
              </div>
              <div className="space-y-6">
                <ExpenseBar label="Owner Rent" amount="৳ 1,20,000" percent={60} color="bg-indigo-600" />
                <ExpenseBar label="Maintenance" amount="৳ 45,000" percent={22} color="bg-emerald-500" />
                <ExpenseBar label="Utility Bills" amount="৳ 25,500" percent={12} color="bg-orange-400" />
                <ExpenseBar label="Staff Salary" amount="৳ 12,000" percent={6} color="bg-rose-500" />
              </div>
            </div>
          </div>

          {/* Occupancy and Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 p-8 rounded-[40px] text-white flex flex-col justify-between">
              <div>
                <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Occupancy Rate</p>
                <h2 className="text-4xl font-black">94.2%</h2>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[94%]"></div>
                </div>
                <span className="text-xs font-black">32/34 Rooms</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col justify-between group">
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Net Profit (MTD)</p>
                <h2 className="text-3xl font-black text-slate-900">৳ 2,82,700</h2>
              </div>
              <div className="mt-4 text-emerald-500 text-xs font-bold flex items-center gap-1">
                <ArrowUpRight size={14} /> +8.2% vs Target
              </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Projected Annual</p>
                <h2 className="text-3xl font-black text-slate-900">৳ 58.2L</h2>
              </div>
              <button className="mt-4 text-indigo-600 text-[10px] font-black uppercase tracking-widest hover:underline text-left">View Full Forecast</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ExpenseBar({ label, amount, percent, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold">
        <span className="text-slate-600 uppercase tracking-tighter">{label}</span>
        <span className="text-slate-900">{amount}</span>
      </div>
      <div className="h-3 w-full bg-slate-50 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}

function StatCard({ title, count, icon: Icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm group hover:border-indigo-100 transition-all">
       <div className={`w-10 h-10 ${color} bg-slate-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          <Icon size={20} />
       </div>
       <p className="text-2xl font-black text-slate-900">{count}</p>
       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
    </div>
  );
}

function FileText(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
  );
}

function User(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  );
}