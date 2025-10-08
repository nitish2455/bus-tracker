import { Booking } from '../services/mockData';

export function exportToCSV(bookings: Booking[], filename: string = 'bookings.csv'): void {
  const headers = [
    'Booking ID',
    'Passenger Name',
    'Source',
    'Origin',
    'Destination',
    'Date',
    'Time',
    'Seats',
    'Fare',
    'Status',
    'Booked At'
  ];

  const rows = bookings.map(booking => [
    booking.bookingId,
    booking.passengerName,
    booking.source.toUpperCase(),
    booking.origin,
    booking.destination,
    booking.date,
    booking.time,
    booking.seats.toString(),
    booking.fare.toString(),
    booking.status,
    new Date(booking.timestamp).toLocaleString()
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
