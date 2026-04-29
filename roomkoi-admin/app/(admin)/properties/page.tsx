"use client";

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Building2 as BuildingIcon, Plus, Trash2, X, Home, TrendingUp,
  Receipt, Upload, Store, Briefcase, Layout, Tag, MapPin, Info,
  CircleDot, Camera, Edit2
} from 'lucide-react';

// Redux Actions (Make sure path is correct)
import { 
  addProperty, updateProperty, deleteProperty, 
  addRoomToProperty, updateRoom, deleteRoom,
  addExpense, deleteExpense 
} from '@/store/slices/propertySlice';

const PropertiesPage = () => {
  const dispatch = useDispatch();
  
  // Redux Store থেকে ডাটা রিড করা
  const properties = useSelector((state) => state.properties.list);

  // Local UI States
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null); 
  const [newProp, setNewProp] = useState({ name: '', location: '', details: '', image: null });
  const [activeExpForm, setActiveExpForm] = useState(null);
  const [tempExp, setTempExp] = useState({ title: '', amount: '' });

  const rentTypes = [
    { label: 'Family', icon: <Home size={14}/> },
    { label: 'Flat', icon: <Layout size={14}/> },
    { label: 'Office', icon: <Briefcase size={14}/> },
    { label: 'Shop', icon: <Store size={14}/> },
    { label: 'Seat', icon: <Tag size={14} /> }
  ];

  // ইমেজ হ্যান্ডলিং
  const handleImageUpload = (e, target, propId = null, roomId = null) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (target === 'newProp') setNewProp({ ...newProp, image: reader.result });
        if (target === 'editProp') setEditingProperty({ ...editingProperty, image: reader.result });
        if (target === 'room') {
          dispatch(updateRoom({ propId, roomId, updates: { roomImg: reader.result } }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // ক্যালকুলেশন লজিক
  const getIncome = (prop) => prop.rooms.reduce((acc, r) => acc + (Number(r.rent) || 0), 0);
  const getExpense = (prop) => prop.expenses.reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
  const totalIncome = properties.reduce((acc, p) => acc + getIncome(p), 0);
  const totalExpense = properties.reduce((acc, p) => acc + getExpense(p), 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-40 font-sans">
      {/* Top Navbar */}
      <nav className="bg-white border-b px-6 py-5 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-100"><TrendingUp size={20} /></div>
          <h1 className="text-xl font-black text-slate-800 leading-none tracking-tight">Properties Management</h1>
        </div>
        <button onClick={() => setIsAddingProperty(true)} className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-200">
          <Plus size={18} /> Add Building
        </button>
      </nav>

      <main className="max-w-4xl mx-auto p-4 mt-8">
        {/* Registration/Edit Modal */}
        {(isAddingProperty || editingProperty) && (
          <div className="bg-white p-8 rounded-[3rem] border-2 border-indigo-500 mb-10 shadow-2xl animate-in fade-in zoom-in-95">
             <div className="flex justify-between items-center mb-6 px-2">
               <h2 className="text-xl font-black text-slate-800">{editingProperty ? 'Edit Building' : 'New Building Registration'}</h2>
               <button onClick={() => {setIsAddingProperty(false); setEditingProperty(null);}} className="text-slate-400 hover:text-red-500"><X /></button>
             </div>
             <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-4">
                 <input className="w-full p-4 bg-slate-50 border rounded-2xl outline-none font-bold focus:ring-2 focus:ring-indigo-200 transition-all" placeholder="Building Name" value={editingProperty ? editingProperty.name : newProp.name} onChange={e => editingProperty ? setEditingProperty({...editingProperty, name: e.target.value}) : setNewProp({...newProp, name: e.target.value})} />
                 
                 <div className="relative">
                  <MapPin className="absolute left-4 top-4 text-indigo-400" size={18} />
                  <input className="w-full p-4 pl-12 bg-slate-50 border rounded-2xl outline-none font-medium text-sm focus:ring-2 focus:ring-indigo-200 transition-all" placeholder="Location" value={editingProperty ? editingProperty.location : newProp.location} onChange={e => editingProperty ? setEditingProperty({...editingProperty, location: e.target.value}) : setNewProp({...newProp, location: e.target.value})} />
                 </div>

                 <div className="relative">
                  <Info className="absolute left-4 top-4 text-indigo-400" size={18} />
                  <textarea className="w-full p-4 pl-12 bg-slate-50 border rounded-2xl outline-none h-24 font-medium text-sm focus:ring-2 focus:ring-indigo-200 transition-all" placeholder="Details" value={editingProperty ? editingProperty.details : newProp.details} onChange={e => editingProperty ? setEditingProperty({...editingProperty, details: e.target.value}) : setNewProp({...newProp, details: e.target.value})} />
                 </div>
               </div>
               
               <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-[3rem] bg-slate-50 relative overflow-hidden group cursor-pointer hover:bg-slate-100 transition-colors">
                 {(editingProperty?.image || newProp.image) ? (
                   <img src={editingProperty ? editingProperty.image : newProp.image} className="absolute inset-0 w-full h-full object-cover" alt="Preview" />
                 ) : (
                  <div className="text-center text-slate-400">
                    <Upload size={32} className="mx-auto mb-2 opacity-50"/>
                    <p className="text-[10px] font-black uppercase tracking-widest">Upload Photo</p>
                  </div>
                 )}
                 <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, editingProperty ? 'editProp' : 'newProp')} className="absolute inset-0 opacity-0 cursor-pointer" />
               </div>
             </div>
             <button 
                onClick={() => {
                  if (editingProperty) {
                    dispatch(updateProperty(editingProperty));
                    setEditingProperty(null);
                  } else {
                    dispatch(addProperty(newProp));
                    setNewProp({ name: '', location: '', details: '', image: null });
                    setIsAddingProperty(false);
                  }
                }} 
                className="w-full mt-8 bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-indigo-100"
              >
               {editingProperty ? 'Update Changes' : 'Establish Building'}
             </button>
          </div>
        )}

        {/* Building List */}
        <div className="space-y-12">
          {properties.map(prop => (
            <div key={prop.id} className="bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              {/* Card Header */}
              <div className="bg-slate-900 p-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-500 flex items-center justify-center overflow-hidden shrink-0 border-2 border-indigo-400">
                    {prop.image ? <img src={prop.image} className="w-full h-full object-cover" alt="Building" /> : <BuildingIcon size={28}/>}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight leading-tight">{prop.name}</h2>
                    <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.3em]">{prop.rooms?.length || 0} Rentable Units</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase font-black mb-1">Monthly Income</p>
                    <p className="text-3xl font-black text-indigo-400">৳{getIncome(prop).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingProperty(prop)} className="p-3 bg-white/5 hover:bg-indigo-500/20 text-indigo-300 rounded-2xl transition-all"><Edit2 size={20}/></button>
                    <button onClick={() => dispatch(deleteProperty(prop.id))} className="p-3 bg-white/5 hover:bg-red-500/20 text-rose-400 rounded-2xl transition-all"><Trash2 size={20}/></button>
                  </div>
                </div>
              </div>

              {/* Location Bar */}
              {(prop.location || prop.details) && (
                <div className="bg-indigo-50/50 border-b border-indigo-100 px-8 py-4 flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
                  {prop.location && (
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-indigo-500" />
                      <span className="text-[18px] font-bold text-slate-600">{prop.location}</span>
                    </div>
                  )}
                  {prop.details && (
                    <div className="flex items-center gap-2">
                      <Info size={14} className="text-indigo-400" />
                      <span className="text-[14px] font-medium text-slate-500">{prop.details}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Units & Expenses Grid */}
              <div className="p-8 grid md:grid-cols-2 gap-10">
                {/* Rooms/Units Column */}
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {rentTypes.map(type => (
                      <button 
                        key={type.label} 
                        onClick={() => dispatch(addRoomToProperty({ propId: prop.id, room: { type: type.label, placeholder: `${type.label} Name/No` }}))} 
                        className="flex items-center gap-2 text-[11px] font-black bg-slate-50 hover:bg-indigo-600 hover:text-white px-4 py-1.5 rounded-xl uppercase transition-all shadow-sm border border-slate-100"
                      >
                        {type.icon} {type.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    {prop.rooms?.map(room => (
                      <div key={room.id} className={`bg-white px-8 py-4 rounded-[2.5rem] border-2 transition-all shadow-sm relative group ${room.isBooked ? 'border-rose-100' : 'border-emerald-50'}`}>
                        <button onClick={() => dispatch(deleteRoom({propId: prop.id, roomId: room.id}))} className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all"><X size={16}/></button>
                        
                        <div className="flex gap-4 items-center mb-2">
                          <div className="w-12 h-12 rounded-2xl bg-slate-100 border relative overflow-hidden flex items-center justify-center shrink-0">
                            {room.roomImg ? <img src={room.roomImg} className="w-full h-full object-cover" alt="Room" /> : <Camera size={16} className="text-slate-300"/>}
                            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleImageUpload(e, 'room', prop.id, room.id)} />
                          </div>

                          <div className="flex-1">
                            <input 
                              className="bg-transparent text-[11px] font-black text-slate-400 uppercase tracking-widest outline-none w-full" 
                              placeholder={room.placeholder} 
                              value={room.name} 
                              onChange={e => dispatch(updateRoom({propId: prop.id, roomId: room.id, updates: {name: e.target.value}}))} 
                            />
                            <button 
                              onClick={() => dispatch(updateRoom({propId: prop.id, roomId: room.id, updates: {isBooked: !room.isBooked}}))} 
                              className={`mt-1 flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase transition-all ${room.isBooked ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'}`}
                            >
                              <CircleDot size={10} fill="currentColor" /> {room.isBooked ? 'Booked' : 'Vacant'}
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <span className="text-emerald-600 font-black text-2xl">৳</span>
                            <input 
                              type="number" 
                              className="bg-transparent font-black text-emerald-600 text-3xl outline-none w-32" 
                              value={room.rent === 0 ? '' : room.rent} 
                              placeholder="0" 
                              onChange={e => dispatch(updateRoom({propId: prop.id, roomId: room.id, updates: {rent: Number(e.target.value)}}))} 
                            />
                          </div>
                          <span className="text-[12px] font-black uppercase px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">{room.type}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expenses Column */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-black text-slate-800 uppercase text-[12px] tracking-[0.2em] flex items-center gap-2"><Receipt size={14} className="text-rose-500"/> Expenditure</h4>
                    <button onClick={() => setActiveExpForm(prop.id)} className="text-[12px] font-black bg-rose-50 text-rose-600 px-4 py-2 rounded-xl uppercase hover:bg-rose-100 transition-colors">Add Bill</button>
                  </div>
                  <div className="bg-slate-50/50 border-2 border-rose-100 rounded-[2.5rem] p-6">
                    {activeExpForm === prop.id && (
                      <div className="bg-white p-5 rounded-3xl border border-rose-100 mb-6 shadow-sm animate-in slide-in-from-top-2">
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <input className="p-3 text-xs rounded-xl border bg-slate-50 outline-none font-bold" placeholder="Bill Name" value={tempExp.title} onChange={e => setTempExp({...tempExp, title: e.target.value})} />
                          <input type="number" className="p-3 text-xs rounded-xl border bg-slate-50 outline-none font-bold" placeholder="Amount" value={tempExp.amount} onChange={e => setTempExp({...tempExp, amount: e.target.value})} />
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => {
                            if(!tempExp.title || !tempExp.amount) return;
                            dispatch(addExpense({ propId: prop.id, expense: { title: tempExp.title, amount: Number(tempExp.amount) }}));
                            setTempExp({title: '', amount: ''}); setActiveExpForm(null);
                          }} className="flex-1 bg-rose-500 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-rose-100">Confirm Bill</button>
                          <button onClick={() => setActiveExpForm(null)} className="px-5 py-3 bg-slate-100 text-slate-400 rounded-xl text-[10px] font-bold uppercase">Cancel</button>
                        </div>
                      </div>
                    )}
                    <div className="space-y-4">
                      {prop.expenses?.map(exp => (
                        <div key={exp.id} className="flex justify-between items-center group">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-rose-400 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.4)]"></div>
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">{exp.title}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-black text-rose-500">৳{exp.amount.toLocaleString()}</span>
                            <button onClick={() => dispatch(deleteExpense({propId: prop.id, expId: exp.id}))} className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"><X size={14}/></button>
                          </div>
                        </div>
                      ))}
                      {(!prop.expenses || prop.expenses.length === 0) && <p className="text-center py-4 text-[12px] font-bold text-slate-300 uppercase tracking-widest">No expenses recorded</p>}
                    </div>
                    <div className="pt-6 mt-6 border-t-2 border-rose-100 border-dashed flex justify-between items-center">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Building Total Cost</p>
                      <p className="text-2xl font-black text-rose-600">৳{getExpense(prop).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Floating Bottom Portfolio Summary */}
      <footer className="fixed bottom-0 left-0 md:left-64 right-0 bg-white/80 backdrop-blur-2xl border-t border-slate-200 p-6 z-50">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-2xl text-white"><TrendingUp size={24}/></div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Net Portfolio Revenue</p>
              <p className="text-4xl font-black text-indigo-600 leading-none tracking-tighter">৳{(totalIncome - totalExpense).toLocaleString()}</p>
            </div>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className="flex-1 md:flex-none px-6 py-4 bg-emerald-50 rounded-[1.5rem] border border-emerald-100 text-center shadow-sm">
              <p className="text-xl font-black text-emerald-600 leading-none mb-1">৳{totalIncome.toLocaleString()}</p>
              <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Income</p>
            </div>
            <div className="flex-1 md:flex-none px-6 py-4 bg-rose-50 rounded-[1.5rem] border border-rose-100 text-center shadow-sm">
              <p className="text-xl font-black text-rose-600 leading-none mb-1">৳{totalExpense.toLocaleString()}</p>
              <p className="text-[9px] font-black text-rose-400 uppercase tracking-widest">Expenses</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PropertiesPage;