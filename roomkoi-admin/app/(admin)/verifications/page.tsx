"use client";

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateBookingStatus } from '@/store/slices/bookingSlice';
import { 
  Home, CheckCircle2, XCircle, Eye, Phone, Mail, 
  Fingerprint, ShieldCheck, Clock, AlertTriangle
} from 'lucide-react';

export default function UserVerificationCenter() {
  const dispatch = useDispatch();
  const verifications = useSelector((state) => state.verifications.list);
  const bookings = useSelector((state) => state.bookings.list);
  
  const [selectedNid, setSelectedNid] = useState(null);
  const [showNotification, setShowNotification] = useState(null);

  // ১. Approve Logic (এখন এটি শুধু Verified করবে)
  const handleApprove = (tenant) => {
    dispatch(updateBookingStatus({ id: tenant.id, status: 'Verified' }));
    setShowNotification({ 
      type: 'success', 
      message: `${tenant.name} verified! Now confirm from booking page.` 
    });
    setTimeout(() => setShowNotification(null), 3000);
  };

  const handleCancel = (tenant) => {
    dispatch(updateBookingStatus({ id: tenant.id, status: 'Cancelled' }));
    setShowNotification({ type: 'error', message: `${tenant.name} booking cancelled!` });
    setTimeout(() => setShowNotification(null), 3000);
  };

  const getLatestStatus = (id) => {
    const booking = bookings.find(b => b.id === id);
    return booking ? booking.status : 'Pending';
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-10 space-y-8 bg-[#F8FAFC] min-h-screen font-sans">
      {showNotification && (
        <div className={`fixed top-10 right-10 px-8 py-5 rounded-[2rem] shadow-2xl z-[100] flex items-center gap-3 animate-in slide-in-from-right-5 ${
          showNotification.type === 'success' ? 'bg-slate-900 text-white' : 'bg-rose-600 text-white'
        }`}>
          {showNotification.type === 'success' ? <CheckCircle2 className="text-emerald-400" /> : <AlertTriangle className="text-white" />}
          <p className="text-xs font-black uppercase tracking-tight">{showNotification.message}</p>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 italic uppercase tracking-tighter">Verification Hub</h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Review Documents & Verify Tenants</p>
        </div>
        <div className="bg-white border border-slate-200 px-6 py-4 rounded-[2rem] flex items-center gap-6 shadow-sm">
            <div className="text-center">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Requests</p>
                <p className="text-xl font-black text-indigo-600">{verifications.length}</p>
            </div>
            <ShieldCheck size={28} className="text-slate-200" />
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 text-[10px] font-black uppercase text-slate-400 tracking-[0.1em] border-b">
            <tr>
              <th className="px-8 py-6">Guest Profile</th>
              <th className="px-8 py-6">Property & Rent</th>
              <th className="px-8 py-6 text-center">Identity Status</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-bold">
            {verifications.length > 0 ? verifications.map((tenant) => {
              const currentStatus = getLatestStatus(tenant.id);
              
              return (
                <tr key={tenant.id} className="hover:bg-slate-50/30 transition-all group">
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg ${
                        currentStatus === 'Confirmed' || currentStatus === 'Verified' ? 'bg-emerald-500 shadow-emerald-100' : 
                        currentStatus === 'Cancelled' ? 'bg-rose-500 shadow-rose-100' : 'bg-indigo-600 shadow-indigo-100'
                      }`}>
                        {tenant.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-slate-900 text-sm font-black mb-1 leading-none">{tenant.name}</p>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 uppercase italic"><Mail size={10} /> {tenant.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-8 py-8">
                    <div className="flex items-center gap-2 text-indigo-600 text-xs font-black italic">
                      <Home size={14} /> {tenant.assignedRoom}
                    </div>
                    <p className="text-emerald-600 text-[11px] font-black italic mt-1">৳{Number(tenant.price).toLocaleString()}</p>
                  </td>

                  <td className="px-8 py-8 text-center">
                    {currentStatus === 'Verified' || currentStatus === 'Confirmed' ? (
                      <span className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full text-[9px] font-black uppercase border border-emerald-100 inline-flex items-center gap-1">
                        <CheckCircle2 size={12} /> Identity Verified
                      </span>
                    ) : currentStatus === 'Cancelled' ? (
                      <span className="bg-rose-50 text-rose-600 px-4 py-2 rounded-full text-[9px] font-black uppercase border border-rose-100 inline-flex items-center gap-1">
                        <XCircle size={12} /> Cancelled
                      </span>
                    ) : (
                      <span className="bg-amber-50 text-amber-600 px-4 py-2 rounded-full text-[9px] font-black uppercase border border-amber-100 inline-flex items-center gap-1">
                        <Clock size={12} /> Awaiting Review
                      </span>
                    )}
                  </td>

                  <td className="px-8 py-8 text-right">
                    <div className="flex justify-end items-center gap-3">
                       <button onClick={() => setSelectedNid(tenant.avatar || 'https://via.placeholder.com/400x240')} className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-indigo-600 rounded-xl hover:shadow-md transition-all">
                         <Eye size={18} />
                       </button>

                       {currentStatus === 'Verifying' ? (
                         <div className="flex gap-2">
                            <button onClick={() => handleApprove(tenant)} className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200">
                              Verify Now
                            </button>
                            <button onClick={() => handleCancel(tenant)} className="bg-white text-rose-500 border border-rose-100 px-6 py-3 rounded-2xl text-[10px] font-black uppercase hover:bg-rose-50 transition-all">
                              Cancel
                            </button>
                         </div>
                       ) : (
                         <p className="text-[9px] font-black text-slate-300 uppercase italic px-4 tracking-widest">Processed</p>
                       )}
                    </div>
                  </td>
                </tr>
              );
            }) : (
              <tr><td colSpan="4" className="py-32 text-center text-slate-300 font-black text-xs uppercase tracking-[0.4em]">No Request History</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedNid && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-6 z-[200]">
           <div className="bg-white rounded-[4rem] overflow-hidden max-w-2xl w-full shadow-2xl relative animate-in zoom-in-95 duration-300">
              <button onClick={() => setSelectedNid(null)} className="absolute top-10 right-10 text-slate-300 hover:text-rose-500 transition-all hover:rotate-90">
                <XCircle size={36}/>
              </button>
              <div className="p-12 bg-slate-50 border-b border-slate-100">
                 <h2 className="text-3xl font-black text-slate-900 uppercase italic">Document Review</h2>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2 flex items-center gap-2">
                    <Fingerprint size={14} className="text-indigo-600" /> Identity verification against Database
                 </p>
              </div>
              <div className="p-12 flex justify-center bg-white">
                 <img src={selectedNid} className="rounded-[2.5rem] shadow-2xl border-8 border-slate-50 max-h-[300px] object-cover" alt="NID" />
              </div>
              <div className="p-10 bg-slate-50 flex justify-end">
                 <button onClick={() => setSelectedNid(null)} className="bg-slate-900 text-white px-12 py-5 rounded-[2rem] font-black text-xs uppercase shadow-2xl hover:bg-indigo-600 transition-all">Close Document</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}