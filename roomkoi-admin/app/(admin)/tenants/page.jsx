"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Search, Phone, MessageCircle, 
  MapPin, Download, History, 
  User, XCircle, 
  Fingerprint, Trash2, UserCheck, UserX
} from 'lucide-react';

export default function TenantsPage() {
  const [isMounted, setIsMounted] = useState(false);
  
  // ১. বুকিং লিস্ট থেকে ডাটা নেওয়া
  const bookings = useSelector((state) => state.bookings.list || []);

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [localStatus, setLocalStatus] = useState({}); 
  const [deletedIds, setDeletedIds] = useState(new Set());
  const [selectedHistory, setSelectedHistory] = useState(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ২. missing information গুলো প্রোপারলি ম্যাপ করা
  const activeTenants = useMemo(() => {
    return bookings
      .filter(b => (b.status === 'Verified' || b.status === 'Confirmed') && !deletedIds.has(b.id))
      .map(b => ({
        ...b,
        isActive: localStatus[b.id] !== undefined ? localStatus[b.id] : true,
        // Missing Info Mapping
        nid: b.nid || b.tenantNid || 'Not Verified', 
        assignedRoom: b.roomNumber || b.assignedRoom || b.propertyTitle || 'Room Pending',
        paidTotal: b.advanceAmount || b.paidAmount || 0,
        dueAmount: b.dueAmount || 0,
        utilityBill: b.utilityBill || 0,
        dueDate: b.checkIn || b.joiningDate || '10th of Month'
      }));
  }, [bookings, localStatus, deletedIds]);

  const filteredTenants = activeTenants.filter(t => 
    (t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.id.toString().includes(searchTerm)) &&
    (filter === 'All' || (filter === 'Active' && t.isActive) || (filter === 'Inactive' && !t.isActive))
  );

  if (!isMounted) return <div className="min-h-screen bg-[#F8FAFC]"></div>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 bg-[#F8FAFC] min-h-screen">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">Tenant Ledger</h1>
          <p className="text-slate-400 font-bold text-xs uppercase">Customer Info & Financial Tracking</p>
        </div>
        <button className="bg-[#6366F1] text-white px-6 py-3 rounded-xl font-black uppercase text-[10px] shadow-lg flex items-center gap-2 transition-transform active:scale-95">
          <Download size={14} /> Export CSV
        </button>
      </div>

      {/* Search & Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by Name, ID or Phone..." 
            className="w-full pl-14 pr-6 py-4 bg-white border border-slate-100 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="md:col-span-2 flex gap-2 p-1 bg-white border border-slate-100 rounded-2xl shadow-sm">
          {['All', 'Active', 'Inactive'].map((status) => (
            <button 
              key={status} 
              onClick={() => setFilter(status)} 
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${
                filter === status ? 'bg-[#0F172A] text-white shadow-md' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTenants.map((tenant) => (
          <div key={tenant.id} className={`bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm transition-all relative group hover:shadow-xl ${!tenant.isActive ? 'opacity-60' : ''}`}>
            
            {/* Action Overlay */}
            <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
               <button onClick={() => setLocalStatus(p => ({...p, [tenant.id]: !tenant.isActive}))} className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                 {tenant.isActive ? <UserX size={14} /> : <UserCheck size={14} />}
               </button>
               <button onClick={() => setDeletedIds(p => new Set([...p, tenant.id]))} className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                 <Trash2 size={14} />
               </button>
            </div>

            <div className="mb-6">
              <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-tighter">
                Due: {tenant.dueDate}
              </span>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-xl font-black shadow-inner overflow-hidden border-4 border-slate-50">
                {tenant.avatar ? <img src={tenant.avatar} className="w-full h-full object-cover" /> : tenant.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 italic uppercase leading-none">{tenant.name}</h3>
                <p className="text-[10px] font-bold text-slate-500 mt-2 flex items-center gap-1">
                  <Phone size={10} /> {tenant.phone}
                </p>
                <p className="text-[10px] font-bold text-indigo-500 flex items-center gap-1 uppercase tracking-tighter">
                  <Fingerprint size={10} /> NID: {tenant.nid}
                </p>
              </div>
            </div>

            {/* Financials - Updated with proper Colors */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-[#F0FDF4] p-4 rounded-2xl border border-emerald-100">
                <p className="text-[9px] font-black text-emerald-600 uppercase mb-1">Paid Total</p>
                <p className="text-xl font-black text-emerald-700">৳{Number(tenant.paidTotal).toLocaleString()}</p>
              </div>
              <div className="bg-[#FFF1F2] p-4 rounded-2xl border border-rose-100">
                <p className="text-[9px] font-black text-rose-600 uppercase mb-1">Due Amount</p>
                <p className="text-xl font-black text-rose-700">৳{Number(tenant.dueAmount).toLocaleString()}</p>
              </div>
              <div className="col-span-2 flex justify-between items-center px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase italic">Utility Bill (Gas/Water)</span>
                  <span className="text-xs font-black text-slate-600">৳{tenant.utilityBill}</span>
              </div>
            </div>

            {/* Room Location */}
            <div className="flex items-center gap-2 mb-6 text-slate-600 px-1">
                <MapPin size={14} className="text-indigo-500" />
                <span className="text-[11px] font-black uppercase tracking-tight italic">{tenant.assignedRoom}</span>
            </div>

            {/* Footer Actions */}
            <div className="flex gap-2">
              <button className="flex-1 bg-[#0F172A] text-white py-4 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase shadow-lg active:scale-95 transition-transform">
                <History size={14} /> History
              </button>
              <a href={`https://wa.me/${tenant.phone}`} className="w-14 h-14 bg-[#10B981] text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-emerald-600">
                <MessageCircle size={20} />
              </a>
              <a href={`tel:${tenant.phone}`} className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center hover:bg-indigo-100">
                <Phone size={20} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredTenants.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-200">
          <p className="text-slate-400 font-black uppercase italic text-sm">No Active Residents Found</p>
        </div>
      )}
    </div>
  );
}