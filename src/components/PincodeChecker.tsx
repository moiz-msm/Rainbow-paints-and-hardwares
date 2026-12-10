import React, { useState } from 'react';
import { MapPin, CheckCircle2, AlertCircle, RefreshCw, Truck, Clock } from 'lucide-react';
import { useDeliveryStore } from '../store/useDeliveryStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function PincodeChecker({ onVerified }: { onVerified?: (details: any) => void }) {
  const { pincode, loading, trackingStatus, deliveryDetails, updateLocationByPincode } = useDeliveryStore();
  const [inputVal, setInputVal] = useState(pincode || '');
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleCheck = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = inputVal.replace(/\s+/g, '').trim();
    if (!/^\d{6}$/.test(clean)) {
      setMsg({ type: 'error', text: 'Please enter a valid 6-digit Indian PIN code.' });
      return;
    }

    const ok = await updateLocationByPincode(clean);
    if (!ok) {
      setMsg({ type: 'error', text: 'Delivery not available for this PIN code.' });
    } else {
      setMsg({ type: 'success', text: 'Serviceable! Delivery available.' });
      if (onVerified) onVerified(useDeliveryStore.getState().deliveryDetails);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm">
      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2 flex items-center gap-1.5">
        <MapPin className="w-4 h-4 text-gold" /> Check Delivery Availability & ETA
      </label>
      <form onSubmit={handleCheck} className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            maxLength={6}
            value={inputVal}
            onChange={(e) => {
              setInputVal(e.target.value.replace(/\D/g, ''));
              setMsg(null);
            }}
            placeholder="Enter 6-digit PIN code"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-200 focus:border-gold outline-none font-medium transition-colors bg-zinc-50/50"
          />
        </div>
        <button
          type="submit"
          disabled={loading || inputVal.length < 6}
          className="px-4 py-2.5 bg-[#1A365D] hover:bg-[#1A365D]/90 text-white font-semibold text-xs rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 shrink-0"
        >
          {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Truck className="w-3.5 h-3.5" />}
          Check
        </button>
      </form>

      {/* Visual Feedback States */}
      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className={`mt-3 p-3 rounded-lg text-xs font-medium flex items-start gap-2 ${
              msg.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {msg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="font-semibold">{msg.text}</p>
              {msg.type === 'success' && deliveryDetails && (
                <div className="mt-1.5 pt-1.5 border-t border-emerald-200/60 flex flex-col gap-1 text-[11px]">
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Estimated Delivery: <strong>{deliveryDetails.eta}</strong>
                      {deliveryDetails.expectedDeliveryDate && !deliveryDetails.eta.toLowerCase().includes('minute') && !deliveryDetails.eta.toLowerCase().includes('same day')
                        ? ` (by ${deliveryDetails.expectedDeliveryDate})`
                        : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <Truck className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Shipping: <strong>{deliveryDetails.shippingFee === 0 ? 'FREE' : `₹${deliveryDetails.shippingFee}`}</strong> ({deliveryDetails.zone.name}
                      {deliveryDetails.city ? ` · ${deliveryDetails.city}${deliveryDetails.state ? `, ${deliveryDetails.state}` : ''}` : ''})
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
