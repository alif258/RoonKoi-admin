"use client";
import React from 'react';
import { 
  DollarSign, 
  Users, 
  Home, 
  AlertCircle, 
  TrendingUp, 
  TrendingDown, 
  UserCheck, 
  ArrowUpRight, 
  ArrowDownRight,
  Activity
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  LineChart,
  Line,
  Cell
} from 'recharts';

const App = () => {
  // Mock Data for Charts
  const chartData = [
    { month: 'Jan', revenue: 45000, expense: 28000, profit: 17000 },
    { month: 'Feb', revenue: 52000, expense: 30000, profit: 22000 },
    { month: 'Mar', revenue: 48000, expense: 32000, profit: 16000 },
    { month: 'Apr', revenue: 61000, expense: 31000, profit: 30000 },
    { month: 'May', revenue: 55000, expense: 29000, profit: 26000 },
    { month: 'Jun', revenue: 67000, expense: 35000, profit: 32000 },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Performance Overview</h1>
            <p className="text-slate-500 text-sm font-medium">Real-time insights into your property management operations.</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
             <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">System Live: Apr 2026</span>
          </div>
        </div>

        {/* Primary Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Revenue" 
            value="৳4,82,500" 
            trend="+12.5%" 
            up={true} 
            icon={<DollarSign />} 
            color="indigo" 
          />
          <StatCard 
            title="Occupancy Rate" 
            value="94.2%" 
            trend="+2.1%" 
            up={true} 
            icon={<Home />} 
            color="emerald" 
          />
          <StatCard 
            title="Active Tenants" 
            value="148" 
            trend="-3" 
            up={false} 
            icon={<Users />} 
            color="blue" 
          />
          <StatCard 
            title="Pending Payments" 
            value="৳24,000" 
            trend="8 Unpaid" 
            up={false} 
            icon={<AlertCircle />} 
            color="rose" 
          />
        </div>

        {/* Analytical Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Revenue & Expense Comparison */}
          <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-black text-slate-900">Revenue vs Expense</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Monthly Financial Growth</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase">
                  <div className="w-3 h-3 bg-[#5A4CFF] rounded-full"></div> Revenue
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black uppercase">
                  <div className="w-3 h-3 bg-slate-200 rounded-full"></div> Expense
                </div>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold', fill: '#94A3B8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold', fill: '#94A3B8'}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}}
                  />
                  <Bar dataKey="revenue" fill="#5A4CFF" radius={[6, 6, 0, 0]} barSize={30} />
                  <Bar dataKey="expense" fill="#E2E8F0" radius={[6, 6, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Net Profit Chart (Area) */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <div className="mb-8">
              <h3 className="text-lg font-black text-slate-900">Net Profit</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Cumulative Earnings</p>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" hide />
                  <Tooltip />
                  <Area type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Avg Profit</span>
                <span className="text-xl font-black text-slate-900">৳23,400</span>
              </div>
              <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl">
                 <TrendingUp size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: NID Verification & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* NID Verification Tracker */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-indigo-100 transition-all">
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform">
                   <UserCheck size={32} />
                </div>
                <div>
                   <h3 className="text-2xl font-black text-slate-900">14 <span className="text-sm font-bold text-slate-400 ml-1">Pending</span></h3>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">NID Verifications Required</p>
                </div>
             </div>
             <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-xs hover:bg-indigo-600 transition-all">
               Review Now <ArrowUpRight size={14} />
             </button>
          </div>

          {/* System Health / Quick Stats */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex items-center justify-between">
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center">
                   <Activity size={32} />
                </div>
                <div>
                   <h3 className="text-2xl font-black text-slate-900">100%</h3>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Platform Uptime</p>
                </div>
             </div>
             <div className="text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Server Status</p>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase">Optimal</span>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};

// Reusable Stat Card Component
const StatCard = ({ title, value, trend, up, icon, color }) => {
  const colorMap = {
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    rose: "bg-rose-50 text-rose-600"
  };

  return (
    <div className="bg-white p-7 rounded-[35px] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-4 rounded-2xl transition-transform group-hover:scale-110 ${colorMap[color]}`}>
          {React.cloneElement(icon, { size: 22, strokeWidth: 2.5 })}
        </div>
        <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-lg ${up ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
          {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {trend}
        </div>
      </div>
      <div>
        <h4 className="text-2xl font-black text-slate-900 leading-none">{value}</h4>
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider mt-2">{title}</p>
      </div>
    </div>
  );
};

export default App;