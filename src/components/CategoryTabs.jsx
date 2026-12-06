import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function CategoryTabs({ tabs, active, onChange }) {
  const refs = useRef({});
  useEffect(() => { refs.current[active]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); }, [active]);
  return (
    <nav className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur" aria-label="Категории меню">
      <div className="no-scrollbar mx-auto flex max-w-3xl gap-6 overflow-x-auto px-5">
        {tabs.map((t) => {
          const on = t.id === active;
          return (
            <button key={t.id} ref={(el) => (refs.current[t.id] = el)} onClick={() => onChange(t.id)} aria-current={on ? 'true' : undefined}
              className={`relative shrink-0 py-3.5 text-[13px] font-medium transition-colors ${on ? 'text-white' : 'text-mute hover:text-white'}`}>
              {t.title}
              {on && <motion.span layoutId="activeCategory" className="absolute inset-x-0 bottom-0 h-[2px] bg-gold" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
