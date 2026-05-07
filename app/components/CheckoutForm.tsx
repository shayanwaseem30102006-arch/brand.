'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

type CheckoutFormProps = {
  onBack: () => void;
  total: number;
};

export default function CheckoutForm({ onBack, total }: CheckoutFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Order submitted:', { ...formData, total });
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-2">
          <CheckCircle2 size={48} />
        </div>
        <div>
          <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Order Confirmed</h3>
          <p className="text-slate-500 mt-2 max-w-[280px] mx-auto leading-relaxed">
            Thank you for your purchase. Your premium apparel is being prepared for shipment.
          </p>
        </div>
        <button 
          onClick={onBack}
          className="mt-4 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all active:scale-95"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-black transition-colors mb-8 group w-fit"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="font-bold text-xs uppercase tracking-widest">Back to Bag</span>
      </button>

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
        <div className="flex-1 overflow-y-auto pr-2 space-y-5 scrollbar-hide">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Full Name</label>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Jane Doe"
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-slate-900 focus:outline-none focus:border-slate-300 focus:bg-white transition-all placeholder:text-slate-300 font-medium"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Email Address</label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="jane@example.com"
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-slate-900 focus:outline-none focus:border-slate-300 focus:bg-white transition-all placeholder:text-slate-300 font-medium"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Phone Number</label>
            <input
              required
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-slate-900 focus:outline-none focus:border-slate-300 focus:bg-white transition-all placeholder:text-slate-300 font-medium"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Shipping Address</label>
            <textarea
              required
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Street address, Apartment, etc."
              rows={3}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-slate-900 focus:outline-none focus:border-slate-300 focus:bg-white transition-all placeholder:text-slate-300 font-medium resize-none"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">City</label>
            <input
              required
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="New York"
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-slate-900 focus:outline-none focus:border-slate-300 focus:bg-white transition-all placeholder:text-slate-300 font-medium"
            />
          </div>
        </div>

        <div className="pt-6 pb-2 border-t border-slate-50 bg-white mt-4">
          <div className="flex justify-between items-center mb-5 px-1">
            <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Grand Total</span>
            <span className="text-xl font-black text-slate-900 tracking-tighter">Rs. {total}</span>
          </div>
          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-black transition-all active:scale-95 shadow-xl shadow-slate-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              'Confirm Order'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
