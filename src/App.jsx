import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { FeaturedFavourites } from './components/FeaturedFavourites.jsx';
import { MenuSection } from './components/MenuSection.jsx';
import { AboutSection } from './components/AboutSection.jsx';
import { GallerySection } from './components/GallerySection.jsx';
import { ReviewsSection } from './components/ReviewsSection.jsx';
import { LocationSection } from './components/LocationSection.jsx';
import { Footer } from './components/Footer.jsx';
import { ReservationModal } from './components/ReservationModal.jsx';
import { ItemModal } from './components/ItemModal.jsx';
import { CAFE_CONFIG } from './config/cafeConfig.js';
import { fetchMenu } from './services/api.js';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);

  // Menu items state loaded from MongoDB backend
  const [menuItems, setMenuItems] = useState(CAFE_CONFIG.starterMenuItems);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState(null);
  const [isLiveDb, setIsLiveDb] = useState(false);

  const loadMenuData = async () => {
    setMenuLoading(true);
    setMenuError(null);

    const result = await fetchMenu();

    if (result.success && result.data && result.data.length > 0) {
      setMenuItems(result.data);
      setIsLiveDb(true);
      setMenuError(null);
    } else {
      setIsLiveDb(false);
      setMenuItems(CAFE_CONFIG.starterMenuItems);
      if (result.error || result.message) {
        setMenuError(result.message || 'Database not connected or empty. Showing starter menu.');
      }
    }
    setMenuLoading(false);
  };

  useEffect(() => {
    loadMenuData();
  }, []);

  const handleOpenReservation = () => {
    setIsReservationOpen(true);
  };

  const handleExploreFullMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#261C17]">
      {/* 1. Sticky Navigation Bar */}
      <Navbar onOpenReservation={handleOpenReservation} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero onOpenReservation={handleOpenReservation} />

        {/* 3. Featured Favourites */}
        <FeaturedFavourites
          items={menuItems}
          onSelectItem={(item) => setSelectedMenuItem(item)}
          onExploreFullMenu={handleExploreFullMenu}
        />

        {/* 4. Complete Menu Section with Live REST API integration */}
        <MenuSection
          items={menuItems}
          loading={menuLoading}
          error={menuError}
          isLiveDb={isLiveDb}
          onRefreshMenu={loadMenuData}
          onSelectItem={(item) => setSelectedMenuItem(item)}
        />

        {/* 5. Our Story & Craft Section */}
        <AboutSection />

        {/* 6. Photo Gallery Bento Grid */}
        <GallerySection />

        {/* 7. Guest Reviews (Clearly labeled sample reviews) */}
        <ReviewsSection />

        {/* 8. Location, Hours, Directions & Direct MongoDB Contact Form */}
        <LocationSection onOpenReservation={handleOpenReservation} />
      </main>

      {/* 9. Footer */}
      <Footer />

      {/* Interactive Reservation / Table Enquiry Modal with MongoDB submission */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Menu Item Quick View Modal */}
      <ItemModal
        item={selectedMenuItem}
        onClose={() => setSelectedMenuItem(null)}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href={`https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
          CAFE_CONFIG.contact.whatsappDefaultMessage
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 flex items-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1caa4f] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        aria-label="Enquire on WhatsApp (Sample placeholder number)"
      >
        <MessageCircle className="w-5 h-5 fill-white stroke-none" />
        <span className="text-xs font-semibold tracking-wide hidden sm:inline-block">
          WhatsApp Enquiry
        </span>
      </a>
    </div>
  );
}
