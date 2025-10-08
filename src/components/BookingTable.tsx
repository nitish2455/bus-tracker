import { ArrowUpDown } from 'lucide-react';
import { Booking } from '../services/mockData';
import { formatDate, formatTime } from '../utils/date';
import { useState } from 'react';

interface BookingTableProps {
  bookings: Booking[];
  onBookingClick: (booking: Booking) => void;
}

const sourceLabels = {
  mmt: 'MakeMyTrip',
  goibibo: 'Goibibo',
  mybus: 'MyBus',
  personal: 'Personal'
};

const statusColors = {
  confirmed: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  cancelled: 'bg-red-100 text-red-700'
};

type SortField = 'date' | 'fare' | 'passengerName';
type SortDirection = 'asc' | 'desc';

export function BookingTable({ bookings, onBookingClick }: BookingTableProps) {
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedBookings = [...bookings].sort((a, b) => {
    let comparison = 0;

    switch (sortField) {
      case 'date':
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case 'fare':
        comparison = a.fare - b.fare;
        break;
      case 'passengerName':
        comparison = a.passengerName.localeCompare(b.passengerName);
        break;
    }

    return sortDirection === 'asc' ? comparison : -comparison;
  });

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Booking ID
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('passengerName')}
              >
                <div className="flex items-center gap-1">
                  Passenger
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Source
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Route
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center gap-1">
                  Date & Time
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Seats
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('fare')}
              >
                <div className="flex items-center gap-1">
                  Fare
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedBookings.map((booking) => (
              <tr
                key={booking.id}
                onClick={() => onBookingClick(booking)}
                className="hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3 text-sm font-mono text-gray-900 whitespace-nowrap">
                  {booking.bookingId}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">
                  {booking.passengerName}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                  {sourceLabels[booking.source]}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{booking.origin}</span>
                    <span className="text-gray-400">→</span>
                    <span className="font-medium">{booking.destination}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                  <div>{formatDate(booking.date)}</div>
                  <div className="text-xs text-gray-500">{formatTime(booking.time)}</div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap text-center">
                  {booking.seats}
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">
                  ₹{booking.fare.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm whitespace-nowrap">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[booking.status]}`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
