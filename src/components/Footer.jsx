import StoreInfo from './StoreInfo';
import React from 'react';
import { useStore } from '../context/StoreContext';
import { Phone, MessageSquare } from 'lucide-react';

export default function Footer() {
  const { setCurrentView, setIsAuthModalOpen, setAuthMode } = useStore();

  return (
    <footer className="bg-black text-slate-400 pt-16 pb-10 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Info (5 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-red-600 to-blue-600 p-[2px] shadow-lg shadow-red-900/30">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-xl text-white">
                  🐔
                </div>
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                SAJ<span className="text-red-500">Farm</span>
              </span>
            </div>

            <p className="text-slate-400 max-w-sm leading-relaxed text-xs">
              Farm-raised broilers delivered across Lagos State, Ogun State and Ibadan. Call or message us for help with an order.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/2348037253276?text=Hello%20SAJFarm,%20I%20would%20like%20to%20order%20broilers"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-900/40 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="tel:08037253276"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-400 font-bold text-xs border border-slate-800 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>0803 725 3276</span>
              </a>
            </div>
          </div>

          <nav aria-label="Customer service" className="lg:col-span-3 flex flex-col items-start gap-4 text-sm">
            <h3 className="font-bold text-white">Customer service</h3>
            <StoreInfo topic="about">About & contact</StoreInfo>
            <StoreInfo topic="faq" />
            <button onClick={() => { setCurrentView('track'); window.scrollTo(0, 0); }}>Track order</button>
            <button onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}>My account</button>
          </nav>
          <nav aria-label="Orders" className="lg:col-span-2 flex flex-col items-start gap-4 text-sm">
            <h3 className="font-bold text-white">Orders</h3>
            <StoreInfo topic="delivery" />
            <StoreInfo topic="returns" />
          </nav>
          <nav aria-label="Policies" className="lg:col-span-3 flex flex-col items-start gap-4 text-sm">
            <h3 className="font-bold text-white">Policies</h3>
            <StoreInfo topic="privacy" />
            <StoreInfo topic="terms" />
            <StoreInfo topic="storage" />
          </nav>
        </div>
        <div className="pt-6 border-t border-slate-800 flex justify-between">
          <span>© {new Date().getFullYear()} SAJFarm. All rights reserved.</span>
          <a href="#admin" onClick={() => { setCurrentView('admin'); window.scrollTo(0, 0); }}>Admin</a>
        </div>
      </div>
    </footer>
  );
}
