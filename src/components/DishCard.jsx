import { motion } from 'framer-motion';
import { formatPrice } from '../manifest.js';

export function DishPhoto({ photo, name, className = '' }) {
  return (
    <div className={`shrink-0 overflow-hidden rounded-full border border-line bg-card ${className}`}>
      {photo ? <img src={photo} alt={name} loading="lazy" className="h-full w-full object-cover" /> : (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <path d="M14 34h36a18 16 0 0 1-36 0z" fill="#2c2c2c" />
          <path d="M18 32q4-5 7 0t7 0t7 0t7 0" fill="none" stroke="#5a5a5a" strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="12" x2="28" y2="30" stroke="#5a5a5a" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="45" y1="14" x2="33" y2="30" stroke="#5a5a5a" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export function PriceList({ prices, align = 'right' }) {
  return (
    <div className={`price flex flex-col gap-0.5 text-sm ${align === 'right' ? 'items-end text-right' : ''}`}>
      {prices.map((p, i) => (
        <div key={i} className="whitespace-nowrap">
          {p.label && <span className="mr-2 text-[11px] text-mute">{p.label}</span>}
          <span className="font-semibold text-gold">{formatPrice(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function DishCard({ dish, index, onOpen }) {
  return (
    <motion.button layout="position" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, delay: Math.min(index, 12) * 0.04 }} onClick={() => onOpen(dish)}
      className="flex w-full items-start gap-4 border-b border-line py-4 text-left">
      <DishPhoto photo={dish.photo} name={dish.name} className="h-14 w-14" />
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold leading-snug">{dish.name}</h3>
        {dish.desc && <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-mute">{dish.desc}</p>}
      </div>
      <PriceList prices={dish.prices} />
    </motion.button>
  );
}
