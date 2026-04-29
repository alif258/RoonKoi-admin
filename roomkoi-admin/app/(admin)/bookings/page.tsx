"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addBooking, updateBookingStatus, deleteBooking } from '@/store/slices/bookingSlice';
import { addToVerification } from '@/store/slices/verificationSlice';
import { 
  Search, Plus, Calendar, Clock, XCircle, FileText, Trash2, 
  ChevronDown, ShieldCheck, CheckCircle, RotateCcw, User, Phone, CreditCard, Mail
} from 'lucide-react';

const BookingView = () => {
  const dispatch = useDispatch();
  const [isMounted, setIsMounted] = useState(false);
  
  const bookings = useSelector((state) => state.bookings.list) || [];
  const properties = useSelector((state) => state.properties.list) || [];

  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false); 
  
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  
  const [newGuest, setNewGuest] = useState({ 
    name: '', email: '', phone: '', nid: '', type: '', price: '', assignedRoom: '' 
  });

  useEffect(() => { setIsMounted(true); }, []);

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      pending: bookings.filter(b => b.status === 'Pending').length,
      verifying: bookings.filter(b => b.status === 'Verifying' || b.status === 'Verified').length,
      confirmed: bookings.filter(b => b.status === 'Confirmed').length,
      cancelled: bookings.filter(b => b.status === 'Cancelled').length,
    };
  }, [bookings]);

  const availableProperties = useMemo(() => {
    if (!properties) return [];
    return properties.map(building => ({
      ...building,
      rooms: building.rooms?.filter(room => !room.isBooked) || []
    })).filter(building => building.rooms.length > 0);
  }, [properties]);

  const handleUnitSelection = (e) => {
    const val = e.target.value;
    if (!val) {
      setNewGuest({ ...newGuest, assignedRoom: '', price: '', type: '' });
      return;
    }
    const [bName, rName, rPrice, rType] = val.split('|');
    setNewGuest({ 
      ...newGuest, 
      assignedRoom: `${bName} - ${rName}`, 
      price: rPrice, 
      type: rType 
    });
  };

  const handleAddNewBooking = (e) => {
    e.preventDefault();
    const entry = {
      ...newGuest,
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Pending',
      avatar: `https://ui-avatars.com/api/?name=${newGuest.name}&background=6366f1&color=fff`
    };
    dispatch(addBooking(entry));
    setShowAddForm(false);
    setNewGuest({ name: '', email: '', phone: '', nid: '', type: '', price: '', assignedRoom: '' });
  };

  const handleAcceptToVerification = (booking) => {
    const verifyData = { ...booking, verificationStatus: 'Pending', submittedAt: new Date().toLocaleDateString('en-GB') };
    dispatch(addToVerification(verifyData));
    dispatch(updateBookingStatus({ id: booking.id, status: 'Verifying' }));
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.id.includes(searchTerm);
    const matchesTab = activeTab === 'All' || b.status === activeTab;
    return matchesSearch && matchesTab;
  });

  if (!isMounted) return null;

  return (
    <div className="p-4 md:p-8 space-y-8 bg-[#F8FAFC] min-h-screen font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight italic uppercase">Booking Overview</h1>
          <p className="text-slate-400 text-xs font-bold italic tracking-tighter uppercase">Basapro Real-time Management</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto items-center">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search Name or ID..." 
              className="pl-10 pr-4 py-3 bg-white border border-slate-100 rounded-xl text-xs font-bold w-full md:w-64 outline-none focus:ring-4 focus:ring-indigo-50"
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
          </div>
          <button onClick={() => setShowAddForm(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase shadow-xl flex items-center gap-2 transition-all">
            <Plus size={18} /> New Booking
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total Bookings', value: stats.total, icon: <Calendar size={20} className="text-indigo-500" /> },
          { label: 'Pending Requests', value: stats.pending, icon: <Clock size={20} className="text-amber-500" /> },
          { label: 'Verifying', value: stats.verifying, icon: <ShieldCheck size={20} className="text-blue-500" /> },
          { label: 'Confirmed', value: stats.confirmed, icon: <CheckCircle size={20} className="text-emerald-500" /> },
          { label: 'Cancelled', value: stats.cancelled, icon: <XCircle size={20} className="text-rose-500" /> },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-50 shadow-sm flex flex-col gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center">
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800 tracking-tighter">{stat.value}</p>
              <p className="text-[9px] uppercase font-black text-slate-400 tracking-widest">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b flex flex-wrap justify-between items-center gap-4">
          <div className="flex bg-slate-100/80 p-1 rounded-2xl">
            {['All', 'Confirmed', 'Pending', 'Cancelled', 'Verifying', 'Verified'].map((tab) => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)} 
                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button onClick={() => {setSearchTerm(''); setActiveTab('All');}} className="flex items-center gap-2 px-5 py-2.5 bg-rose-50 text-rose-600 rounded-xl text-[10px] font-black uppercase border border-rose-100 hover:bg-rose-100 transition-all">
             <RotateCcw size={14} /> Reset Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-[10px] uppercase text-slate-400 font-black tracking-widest border-b">
              <tr>
                <th className="px-8 py-6">Guest Info</th>
                <th className="px-8 py-6">Identity</th>
                <th className="px-8 py-6">Contact</th>
                <th className="px-8 py-6">Property</th>
                <th className="px-8 py-6">Amount</th>
                <th className="px-8 py-6 text-center">Status</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-bold">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-50/30 transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <img src={booking.avatar} className="w-11 h-11 rounded-2xl shadow-sm" alt="avatar" />
                      <div>
                        <p className="text-sm text-slate-800 leading-none mb-1">{booking.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono tracking-tighter uppercase">{booking.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <p className="text-[9px] text-slate-400 uppercase font-black mb-0.5">NID Card</p>
                    <p className="text-xs text-slate-700 font-mono">{booking.nid || 'N/A'}</p>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <p className="text-[9px] text-slate-400 uppercase font-black mb-0.5">Phone Number</p>
                    <p className="text-xs text-slate-700 font-mono">{booking.phone || 'N/A'}</p>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <p className="text-xs text-indigo-600 leading-none mb-1 font-black">{booking.assignedRoom || 'Not Assigned'}</p>
                    <p className="text-[9px] text-slate-400 uppercase tracking-widest">{booking.type || 'Standard'}</p>
                  </td>
                  <td className="px-8 py-6 text-sm font-black text-slate-800 italic">
                    ৳{Number(booking.price).toLocaleString()}
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-tighter border ${
                      booking.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      booking.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      booking.status === 'Verifying' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                      booking.status === 'Verified' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      'bg-rose-50 text-rose-600 border-rose-100'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex justify-end gap-2 opacity-80 group-hover:opacity-100">
                      {booking.status === 'Pending' && (
                        <button onClick={() => handleAcceptToVerification(booking)} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors">
                          <ShieldCheck size={18} />
                        </button>
                      )}

                      {/* নতুন Confirm Booking বাটন: স্ট্যাটাস Verified হলে দেখাবে */}
                      {booking.status === 'Verified' && (
                        <button 
                          onClick={() => dispatch(updateBookingStatus({ id: booking.id, status: 'Confirmed' }))}
                          className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase flex items-center gap-1.5 shadow-lg shadow-emerald-100 hover:bg-slate-900 transition-all"
                        >
                          <CheckCircle size={14} /> Confirm Booking
                        </button>
                      )}

                      <button 
                        onClick={() => { setSelectedBooking(booking); setShowDetailsModal(true); }}
                        className="p-2.5 bg-slate-900 text-white rounded-xl hover:bg-indigo-600 transition-all shadow-md shadow-slate-200"
                      >
                        <FileText size={18} />
                      </button>
                      <button onClick={() => dispatch(deleteBooking(booking.id))} className="p-2.5 text-slate-300 hover:text-rose-600 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
            <div className="px-8 py-10 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white flex justify-between items-center relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black uppercase italic tracking-tight leading-tight">New Guest <br/> Registration</h3>
                <p className="text-indigo-100 text-[10px] font-bold uppercase tracking-[0.2em] mt-2 opacity-80 underline underline-offset-4 decoration-indigo-400">Basapro Property Portal</p>
              </div>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="relative z-10 bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300 hover:rotate-90 group"
              >
                <XCircle size={28} className="group-hover:scale-110" />
              </button>
              <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            </div>
            
            <form onSubmit={handleAddNewBooking} className="p-8 space-y-5 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-500 uppercase ml-1 flex items-center gap-2 tracking-wider">
                    <User size={12} className="text-indigo-500" /> Full Name
                  </label>
                  <input required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all placeholder:text-slate-300 shadow-inner" value={newGuest.name} onChange={e => setNewGuest({...newGuest, name: e.target.value})} placeholder="Anika Rahman" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-500 uppercase ml-1 flex items-center gap-2 tracking-wider">
                    <Phone size={12} className="text-indigo-500" /> Contact Number
                  </label>
                  <input required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all placeholder:text-slate-300 shadow-inner" value={newGuest.phone} onChange={e => setNewGuest({...newGuest, phone: e.target.value})} placeholder="017XX XXXXXX" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-500 uppercase ml-1 flex items-center gap-2 tracking-wider">
                    <CreditCard size={12} className="text-indigo-500" /> NID / Passport
                  </label>
                  <input required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all placeholder:text-slate-300 shadow-inner" value={newGuest.nid} onChange={e => setNewGuest({...newGuest, nid: e.target.value})} placeholder="National ID Card" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-500 uppercase ml-1 flex items-center gap-2 tracking-wider">
                    <Mail size={12} className="text-indigo-500" /> Email Address
                  </label>
                  <input type="email" required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all placeholder:text-slate-300 shadow-inner" value={newGuest.email} onChange={e => setNewGuest({...newGuest, email: e.target.value})} placeholder="mail@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-500 uppercase ml-1 tracking-wider">Assign Property Unit</label>
                <div className="relative group">
                  <select required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-inner" onChange={handleUnitSelection}>
                    <option value="">Select an available unit...</option>
                    {availableProperties.map(building => (
                      <optgroup key={building.id} label={building.name.toUpperCase()} className="text-indigo-600 font-black">
                        {building.rooms.map(room => (
                          <option key={room.id} value={`${building.name}|${room.name}|${room.rent}|${room.type}`}>
                            {room.name} — {room.type} (৳{room.rent})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-indigo-500 transition-colors" size={18} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 uppercase ml-1">Room Type</label>
                  <div className="px-5 py-4 bg-slate-100/50 border border-slate-100 rounded-2xl font-black text-xs text-slate-500 uppercase tracking-widest italic">
                    {newGuest.type || 'N/A'}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-500 uppercase ml-1">Agreed Rent (৳)</label>
                  <input required type="number" className="w-full px-5 py-4 bg-indigo-50/30 border border-indigo-100 rounded-2xl font-black text-sm text-indigo-700 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-inner" value={newGuest.price} onChange={e => setNewGuest({...newGuest, price: e.target.value})} />
                </div>
              </div>

              <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black uppercase text-xs tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-slate-900 transition-all mt-4 transform active:scale-[0.98] flex items-center justify-center gap-3">
                <Plus size={18} /> Confirm Entry
              </button>
            </form>
          </div>
        </div>
      )}

      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-[110] animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img src={selectedBooking.avatar} className="w-14 h-14 rounded-2xl border-2 border-white/20" alt="" />
                <div>
                  <h3 className="text-xl font-black uppercase italic leading-none">{selectedBooking.name}</h3>
                  <p className="text-slate-400 text-[10px] font-bold mt-1 tracking-widest uppercase">{selectedBooking.id}</p>
                </div>
              </div>
              <button onClick={() => setShowDetailsModal(false)} className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all">
                <XCircle size={24} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Identity (NID)</p>
                  <p className="font-bold text-slate-800">{selectedBooking.nid || "Not Provided"}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Phone Number</p>
                  <p className="font-bold text-slate-800">{selectedBooking.phone || "Not Provided"}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Property Information</p>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">Assigned Unit:</span>
                    <span className="text-sm font-black text-indigo-600">{selectedBooking.assignedRoom}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 uppercase">Monthly Rent:</span>
                    <span className="text-sm font-black text-slate-800">৳{Number(selectedBooking.price).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Booking Status</p>
                  <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase border ${
                    selectedBooking.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                    selectedBooking.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                    selectedBooking.status === 'Verifying' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                    selectedBooking.status === 'Verified' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                    'bg-rose-50 text-rose-600 border-rose-100'
                  }`}>
                    {selectedBooking.status}
                  </span>
                </div>
                <button 
                  onClick={() => window.print()} 
                  className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-black uppercase transition-all"
                >
                  <FileText size={16} /> Print Info
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingView;