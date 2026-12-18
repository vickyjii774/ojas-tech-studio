"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const logo = "/images/ojastech-logo.png";

export default function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const key = "ojas-intro-seen";
    if (sessionStorage.getItem(key)) return;
    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(key, "1");
    }, 1900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="preloader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.55 } }}>
          <motion.div className="preloader-brand" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55 }}>
            <Image src={logo} alt="Ojas Tech Studio" width={250} height={104} priority />
            <div className="preloader-word"><span>DESIGN.</span><span>DEVELOP.</span><span>GROW.</span></div>
          </motion.div>
          <div className="preloader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.35 }} /></div>
          <span className="preloader-caption">CREATIVE TECHNOLOGY STUDIO</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
