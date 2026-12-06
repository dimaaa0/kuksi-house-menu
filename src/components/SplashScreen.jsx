import { motion } from "framer-motion";
import Logo from "./Logo.jsx";
import { menuManifest } from "../manifest.js";

export default function SplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0c0c0c]"
      initial={{ y: "0%" }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <Logo size={190} />
        <p className="mt-3 px-8 text-center font-hand text-2xl text-gold">
          {menuManifest.cafe.slogan}
        </p>
      </motion.div>
    </motion.div>
  );
}
