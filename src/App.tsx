import { useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuShowcase } from './components/MenuShowcase';
import { Navbar } from './components/Navbar';
import { type BagEntry, OrderDrawer } from './components/OrderDrawer';
import { PeakHoursSection } from './components/PeakHoursSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BAKERY_MENU, type BakeryItem } from './data/bakeryData';

export default function App() {
  const [bagQuantities, setBagQuantities] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleAddItem = (item: BakeryItem) => {
    setBagQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagQuantities((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const handleClearBag = () => {
    setBagQuantities({});
  };

  const bagCount = Object.values(bagQuantities).reduce((sum, qty) => sum + qty, 0);

  const bagEntries: BagEntry[] = BAKERY_MENU.filter((item) => (bagQuantities[item.id] ?? 0) > 0).map(
    (item) => ({
      item,
      quantity: bagQuantities[item.id],
    })
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1612]">
      <Navbar bagCount={bagCount} onOpenBag={() => setDrawerOpen(true)} />

      <main>
        <HeroSection />
        <MenuShowcase
          onAddItem={handleAddItem}
          bagQuantities={bagQuantities}
          onOpenBag={() => setDrawerOpen(true)}
        />
        <PeakHoursSection />
        <ReviewsSection />
        <LocationSection />
      </main>

      <Footer />

      <OrderDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        entries={bagEntries}
        onUpdateQty={handleUpdateQty}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
