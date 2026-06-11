import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Check if the route is an admin route, which shouldn't show public Navbar/Footer
    // But since it's a secret admin route, we might want a different layout.
    // For now we'll just show them, or exclude them for /admin
  }, [pathname]);

  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-gray-50 bg-opacity-30">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen font-sans text-queen-black">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
