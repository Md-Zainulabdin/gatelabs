import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import { Hero } from "@/src/components/ui/Hero";
import Navbar from "@/src/components/ui/Navbar";
import Footer from "@/src/components/ui/Footer";
import { NAV_TABS } from "@/src/libs/navigation";

export default function App() {
  const [activeTab, setActiveTab] = useState("hero");
  const [selectedItemByTab, setSelectedItemByTab] = useState<
    Record<string, string | undefined>
  >({});

  const ActiveComponent = NAV_TABS.find((t) => t.id === activeTab)?.component;

  const handleNavigate = (tab: string, itemId?: string) => {
    if (itemId) {
      setSelectedItemByTab((prev) => ({ ...prev, [tab]: itemId }));
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f7] text-[#141413]">
      <Navbar activeTab={activeTab} setActiveTab={(tab) => handleNavigate(tab)} />

      <main className="grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === "hero" && <Hero onExplore={handleNavigate} />}
            {ActiveComponent && (
              <ActiveComponent initialId={selectedItemByTab[activeTab]} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {activeTab !== "hero" && <Footer />}
    </div>
  );
}
