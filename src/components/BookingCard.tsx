import { MapPin, Calendar, Clock, Users, IndianRupee, ArrowRight } from 'lucide-react';
import { Booking } from '../services/mockData';
import { formatDate, formatTime } from '../utils/date';

interface BookingCardProps {
  booking: Booking;
  onClick: () => void;
}

const sourceColors = {
  mmt: 'bg-red-100 text-red-700',
  goibibo: 'bg-orange-100 text-orange-700',
  mybus: 'bg-green-100 text-green-700',
  personal: 'bg-blue-100 text-blue-700'
};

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

export function BookingCard({ booking, onClick }: BookingCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-lg truncate">{booking.passengerName}</h3>
          <p className="text-sm text-gray-500 font-mono">{booking.bookingId}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${sourceColors[booking.source]}`}>
            {sourceLabels[booking.source]}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[booking.status]}`}>
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-sm font-medium text-gray-900 truncate">{booking.origin}</span>
        </div>
        <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-sm font-medium text-gray-900 truncate">{booking.destination}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{formatDate(booking.date)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{formatTime(booking.time)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{booking.seats} seat{booking.seats > 1 ? 's' : ''}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <IndianRupee className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-semibold text-gray-900">₹{booking.fare.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
