import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import { Hero } from "@/src/components/ui/Hero";
import Navbar from "@/src/components/ui/Navbar";
import { NAV_TABS } from "@/src/libs/navigation";

export default function App() {
  const [activeTab, setActiveTab] = useState("hero");

  const ActiveComponent = NAV_TABS.find((t) => t.id === activeTab)?.component;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="grow px-2 md:px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {activeTab === "hero" && <Hero onExplore={setActiveTab} />}
            {ActiveComponent && <ActiveComponent />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
