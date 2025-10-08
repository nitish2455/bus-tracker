import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Booking, mockBookings } from '../services/mockData';
import { isInDateRange } from '../utils/date';

interface BookingFilters {
  search: string;
  sources: string[];
  startDate: string | null;
  endDate: string | null;
  status: string[];
}

interface BookingContextType {
  bookings: Booking[];
  filteredBookings: Booking[];
  filters: BookingFilters;
  setFilters: (filters: BookingFilters) => void;
  updateFilter: (key: keyof BookingFilters, value: any) => void;
  resetFilters: () => void;
  isLoading: boolean;
}

const defaultFilters: BookingFilters = {
  search: '',
  sources: [],
  startDate: null,
  endDate: null,
  status: []
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings] = useState<Booking[]>(mockBookings);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>(mockBookings);
  const [filters, setFilters] = useState<BookingFilters>(defaultFilters);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  useEffect(() => {
    let result = [...bookings];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        booking =>
          booking.passengerName.toLowerCase().includes(searchLower) ||
          booking.bookingId.toLowerCase().includes(searchLower) ||
          booking.origin.toLowerCase().includes(searchLower) ||
          booking.destination.toLowerCase().includes(searchLower)
      );
    }

    if (filters.sources.length > 0) {
      result = result.filter(booking => filters.sources.includes(booking.source));
    }

    if (filters.startDate || filters.endDate) {
      result = result.filter(booking =>
        isInDateRange(booking.date, filters.startDate, filters.endDate)
      );
    }

    if (filters.status.length > 0) {
      result = result.filter(booking => filters.status.includes(booking.status));
    }

    setFilteredBookings(result);
  }, [bookings, filters]);

  const updateFilter = (key: keyof BookingFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        filteredBookings,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        isLoading
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within BookingProvider');
  }
  return context;
}
