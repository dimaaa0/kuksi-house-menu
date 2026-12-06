import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menuManifest } from "./manifest.js";
import Logo from "./components/Logo.jsx";
import SplashScreen from "./components/SplashScreen.jsx";
import CategoryTabs from "./components/CategoryTabs.jsx";
import DishCard from "./components/DishCard.jsx";
import DishModal from "./components/DishModal.jsx";

const { cafe, categories } = menuManifest;
const TABS = [
  { id: "all", title: "Все" },
  ...categories.map((c) => ({ id: c.id, title: c.title })),
];

function Section({ cat, onOpen, showTitle }) {
  return (
    <section className="mb-8">
      {showTitle && (
        <div className="mb-1 flex items-baseline justify-between border-b border-white/25 pb-2">
          <h2 className="text-lg font-bold tracking-tight">{cat.title}</h2>
          {cat.note && (
            <span className="text-[11px] text-mute">{cat.note}</span>
          )}
        </div>
      )}
      <div>
        {cat.items.map((d, i) => (
          <DishCard key={d.id} dish={d} index={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [splash, setSplash] = useState(true);
  const [tab, setTab] = useState("all");
  const [dish, setDish] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1800);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    document.body.style.overflow = splash || dish ? "hidden" : "";
  }, [splash, dish]);

  const visible = useMemo(
    () => (tab === "all" ? categories : categories.filter((c) => c.id === tab)),
    [tab],
  );

  return (
    <div className="min-h-screen pb-20">
      <AnimatePresence>
        {splash && <SplashScreen key="splash" />}
      </AnimatePresence>

      <header className="mx-auto flex max-w-3xl items-centergap-2 px-5 pb-5 pt-8">
        <Logo size={94} steam={false} withText={false} />
        <div>
          <h1 className="text-xl font-bold tracking-[0.12em]">KUKSI HOUSE</h1>
          <p className="font-hand text-xl leading-5 text-gold">{cafe.slogan}</p>
        </div>
      </header>

      <CategoryTabs
        tabs={TABS}
        active={tab}
        onChange={(id) => {
          setTab(id);
          window.scrollTo({ top: 0 });
        }}
      />

      <main className="mx-auto max-w-3xl px-5 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
          >
            {visible.map((c) => (
              <Section
                key={c.id}
                cat={c}
                onOpen={setDish}
                showTitle={tab === "all"}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[#0d0d0d]/95 px-5 pt-3 backdrop-blur"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-3xl items-center justify-between text-[11px] text-[#ffffff]">
          <span>{cafe.serviceFee}</span>
          <span>{cafe.disposable}</span>
        </div>
      </footer>

      <AnimatePresence>
        {dish && (
          <DishModal key="modal" dish={dish} onClose={() => setDish(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
