import React from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { FoodWasteTrackerPage } from './pages/FoodWasteTrackerPage';
import { StitchManagerPage } from './pages/StitchManagerPage';
import { GtmServicePage } from './pages/GtmServicePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function PageView() {
  const { pathname } = useRouter();

  switch (pathname) {
    case '/products/food-waste-tracker':
      return <FoodWasteTrackerPage />;
    case '/products/stitch-manager':
      return <StitchManagerPage />;
    case '/services/gtm-as-a-service':
      return <GtmServicePage />;
    case '/industries':
      return <IndustriesPage />;
    case '/about':
      return <AboutPage />;
    case '/contact':
      return <ContactPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#171717]">
        <Navbar />
        <main className="flex-1">
          <PageView />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
