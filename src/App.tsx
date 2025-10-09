import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Bookings } from './pages/Bookings';
import { Analytics } from './pages/Analytics';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <BookingProvider>
        <div className="min-h-screen bg-gray-50">
          <Header
            onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            isMobileMenuOpen={isMobileMenuOpen}
          />

          <div className="md:flex ">
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />

            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl md:mx-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/bookings" element={<Bookings />} />
                  <Route path="/analytics" element={<Analytics />} />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      </BookingProvider>
    </BrowserRouter>
  );
}

export default App;
