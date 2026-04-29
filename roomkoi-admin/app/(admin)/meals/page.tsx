"use client";
import React, { useState, useEffect } from 'react';
import { 
  Utensils, 
  Plus, 
  Layers, 
  DollarSign, 
  Edit3, 
  Trash2, 
  Clock,
  Check,
  Package,
  X,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

const App = () => {
  // Initial State for Packages
  const [packages, setPackages] = useState([
    {
      id: 1,
      name: "Standard Package",
      price: "3500",
      type: "Basic",
      color: "blue",
      features: ["3 Meals Per Day", "Regular Menu Items", "Common Dining Access"],
      activeUsers: 45
    },
    {
      id: 2,
      name: "Premium Package",
      price: "5500",
      type: "Premium",
      color: "purple",
      features: ["Customized Meal Plans", "Premium Protein Choice", "In-room Service"],
      activeUsers: 28
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    type: 'Basic',
    features: '',
    color: 'blue'
  });

  // Handle Form Input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Open Modal for Create or Edit
  const openModal = (pkg = null) => {
    if (pkg) {
      setEditingPackage(pkg);
      setFormData({
        name: pkg.name,
        price: pkg.price,
        type: pkg.type,
        features: pkg.features.join(', '),
        color: pkg.color
      });
    } else {
      setEditingPackage(null);
      setFormData({ name: '', price: '', type: 'Basic', features: '', color: 'blue' });
    }
    setIsModalOpen(true);
  };

  // Save or Update Package
  const handleSubmit = (e) => {
    e.preventDefault();
    const newPackage = {
      id: editingPackage ? editingPackage.id : Date.now(),
      name: formData.name,
      price: formData.price,
      type: formData.type,
      color: formData.color,
      features: formData.features.split(',').map(f => f.trim()).filter(f => f !== ''),
      activeUsers: editingPackage ? editingPackage.activeUsers : 0
    };

    if (editingPackage) {
      setPackages(packages.map(p => p.id === editingPackage.id ? newPackage : p));
    } else {
      setPackages([...packages, newPackage]);
    }
    setIsModalOpen(false);
  };

  // Delete Package
  const deletePackage = (id) => {
    if(window.confirm("Are you sure you want to delete this package?")) {
      setPackages(packages.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-12 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#5A4CFF] font-black text-[10px] uppercase tracking-[0.2em]">
              <Package size={14} className="stroke-[3px]" />
              Kitchen Admin Panel
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Food Management</h1>
            <p className="text-slate-500 text-sm font-medium">Control meal tiers, pricing, and dietary benefits.</p>
          </div>
          
          <button 
            onClick={() => openModal()}
            className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-[20px] font-bold text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
          >
            <Plus size={18} strokeWidth={3} />
            Create Package
          </button>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[
             { label: "Active Subscriptions", value: packages.reduce((acc, p) => acc + p.activeUsers, 0), icon: <Layers size={20}/>, color: "text-blue-600" },
             { label: "Monthly Revenue", value: "৳" + packages.reduce((acc, p) => acc + (parseInt(p.price) * p.activeUsers), 0).toLocaleString(), icon: <DollarSign size={20}/>, color: "text-emerald-600" },
             { label: "Total Packages", value: packages.length, icon: <Package size={20}/>, color: "text-purple-600" }
           ].map((stat, i) => (
             <div key={i} className="bg-white p-6 rounded-[30px] border border-slate-100 flex items-center gap-5 shadow-sm">
                <div className={`p-4 rounded-2xl bg-slate-50 ${stat.color}`}>{stat.icon}</div>
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                   <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                </div>
             </div>
           ))}
        </div>

        {/* Package Listing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {packages.map((pkg) => (
            <div key={pkg.id} className="group relative bg-white rounded-[40px] p-8 md:p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
              {/* Decoration */}
              <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-5 group-hover:opacity-10 transition-opacity ${pkg.color === 'blue' ? 'bg-blue-600' : 'bg-purple-600'}`} />
              
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-lg ${pkg.color === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                    {pkg.type}
                  </span>
                  <h3 className="text-3xl font-black text-slate-900 mt-3">{pkg.name}</h3>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-slate-900">৳{pkg.price}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Per Month</div>
                </div>
              </div>

              <div className="mt-8 space-y-3 relative z-10">
                {pkg.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-600 font-bold text-sm">
                    <div className={`p-1 rounded-full ${pkg.color === 'blue' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                      <Check size={12} strokeWidth={4} />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-between relative z-10">
                <div className="text-sm font-black text-slate-400">
                  <span className="text-slate-900">{pkg.activeUsers}</span> Active Tenants
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => openModal(pkg)}
                    className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white transition-all border border-slate-100"
                  >
                    <Edit3 size={18} />
                  </button>
                  <button 
                    onClick={() => deletePackage(pkg.id)}
                    className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:bg-red-500 hover:text-white transition-all border border-slate-100"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create/Edit Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <div className="relative bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
              <div className="p-8 md:p-10">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">{editingPackage ? 'Edit Package' : 'New Package'}</h2>
                    <p className="text-sm text-slate-500">Enter package details below.</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <X size={24} className="text-slate-400" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Package Name</label>
                      <input 
                        required name="name" value={formData.name} onChange={handleInputChange}
                        placeholder="e.g. Standard"
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#5A4CFF]/20 font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Monthly Price (৳)</label>
                      <input 
                        required type="number" name="price" value={formData.price} onChange={handleInputChange}
                        placeholder="3500"
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#5A4CFF]/20 font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tier Type</label>
                      <select 
                        name="type" value={formData.type} onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#5A4CFF]/20 font-bold appearance-none"
                      >
                        <option value="Basic">Basic</option>
                        <option value="Premium">Premium</option>
                        <option value="Custom">Custom</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Theme Color</label>
                      <div className="flex gap-3 h-[58px] items-center">
                        {['blue', 'purple', 'emerald', 'rose'].map(c => (
                          <button 
                            key={c} type="button" 
                            onClick={() => setFormData({...formData, color: c})}
                            className={`w-8 h-8 rounded-full border-4 transition-all ${formData.color === c ? 'border-slate-900 scale-110' : 'border-transparent opacity-40'} bg-${c}-500`}
                            style={{ backgroundColor: c === 'blue' ? '#3b82f6' : c === 'purple' ? '#a855f7' : c === 'emerald' ? '#10b981' : '#f43f5e' }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Features (Comma separated)</label>
                    <textarea 
                      required name="features" value={formData.features} onChange={handleInputChange}
                      placeholder="3 Meals, Tea, Fruits..."
                      rows="3"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#5A4CFF]/20 font-bold resize-none"
                    />
                  </div>

                  <button className="w-full bg-slate-900 text-white py-5 rounded-[24px] font-black text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 mt-4">
                    {editingPackage ? 'Update Package' : 'Publish Package'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;