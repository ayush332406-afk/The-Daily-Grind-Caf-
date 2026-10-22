import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnnouncementStrip } from './components/AnnouncementStrip.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Footer } from './components/Footer.jsx';
import { ReservationModal } from './components/ReservationModal.jsx';
import { ItemModal } from './components/ItemModal.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { MenuPage } from './pages/MenuPage.jsx';
import { StoryPage } from './pages/StoryPage.jsx';
import { GalleryPage } from './pages/GalleryPage.jsx';
import { ReservationsPage } from './pages/ReservationsPage.jsx';
import { OrderPage } from './pages/OrderPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { CAFE_CONFIG } from './config/cafeConfig.js';
import { fetchMenu } from './services/api.js';
import { MessageCircle } from 'lucide-react';

// Scroll to top helper component on page transition
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);

  // Menu items loaded from backend API or cached catalog
  const [menuItems, setMenuItems] = useState(CAFE_CONFIG.starterMenuItems);

  useEffect(() => {
    async function loadMenu() {
      try {
        const result = await fetchMenu();
        if (result.success && result.data && result.data.length > 0) {
          setMenuItems(result.data);
        }
      } catch {
        // Keeps starterMenuItems gracefully
      }
    }
    loadMenu();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#261C17] selection:bg-[#C26343] selection:text-white">
      <ScrollToTop />

      {/* Top Announcement Strip */}
      <AnnouncementStrip />

      {/* Sticky Navigation Header */}
      <Navbar onOpenReservation={() => setIsReservationOpen(true)} />

      {/* Main Multi-Page Route Outlet */}
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenReservation={() => setIsReservationOpen(true)}
                onSelectItem={(item) => setSelectedMenuItem(item)}
                menuItems={menuItems}
              />
            }
          />
          <Route
            path="/menu"
            element={
              <MenuPage
                menuItems={menuItems}
                onSelectItem={(item) => setSelectedMenuItem(item)}
              />
            }
          />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reservations" element={<ReservationsPage />} />
          <Route path="/order" element={<OrderPage menuItems={menuItems} />} />
          <Route
            path="/contact"
            element={
              <ContactPage onOpenReservation={() => setIsReservationOpen(true)} />
            }
          />
          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Reservation Modal (accessible from navigation bar on any page) */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Quick View Item Details Modal */}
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
        aria-label="Enquire on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-white stroke-none" />
        <span className="text-xs font-semibold tracking-wide hidden sm:inline-block">
          WhatsApp Enquiry
        </span>
      </a>
    </div>
  );
}
