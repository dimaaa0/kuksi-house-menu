import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { DishPhoto } from './DishCard.jsx';
import { formatPrice, menuManifest } from '../manifest.js';

export default function DishModal({ dish, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <motion.div role="dialog" aria-modal="true" aria-label={dish.name}
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl border-t border-line bg-card px-6 pb-9 pt-3 sm:rounded-3xl"
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 34 }}>
        <div className="mx-auto mb-4 h-1 w-9 rounded-full bg-white/15" />
        <button onClick={onClose} aria-label="Закрыть" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center text-mute">✕</button>
        <div className="flex justify-center"><DishPhoto photo={dish.photo} name={dish.name} className="h-40 w-40" /></div>
        <h2 className="mt-5 text-center text-xl font-bold">{dish.name}</h2>
        {dish.desc && <p className="mt-2 text-center text-sm leading-relaxed text-mute">{dish.desc}</p>}
        <div className="mt-6 divide-y divide-line border-y border-line">
          {dish.prices.map((p, i) => (
            <div key={i} className="price flex items-baseline justify-between py-3 text-[15px]">
              <span>{p.label || 'Порция'}</span>
              <span className="font-semibold text-gold">{formatPrice(p.value)} <span className="text-xs font-normal text-mute">{menuManifest.cafe.currency}</span></span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
