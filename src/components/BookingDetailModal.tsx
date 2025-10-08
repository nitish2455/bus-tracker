import { X, MapPin, Calendar, Clock, Users, IndianRupee, Hash, CheckCircle } from 'lucide-react';
import { Booking } from '../services/mockData';
import { formatDate, formatTime, formatDateTime } from '../utils/date';

interface BookingDetailModalProps {
  booking: Booking | null;
  onClose: () => void;
}

const sourceLabels = {
  mmt: 'MakeMyTrip',
  goibibo: 'Goibibo',
  mybus: 'MyBus',
  personal: 'Personal Booking'
};

const statusColors = {
  confirmed: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  cancelled: 'bg-red-100 text-red-700'
};

export function BookingDetailModal({ booking, onClose }: BookingDetailModalProps) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        <div
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
          onClick={onClose}
        ></div>

        <div className="relative inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
          <div className="absolute top-4 right-4">
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Details</h2>
                <p className="text-sm text-gray-500 font-mono">{booking.bookingId}</p>
              </div>
              <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${statusColors[booking.status]}`}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Passenger Name</label>
                  <p className="text-lg font-semibold text-gray-900">{booking.passengerName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Booking Source</label>
                  <p className="text-lg font-semibold text-gray-900">{sourceLabels[booking.source]}</p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Journey Details
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-600">Departure</p>
                      <p className="text-lg font-semibold text-gray-900">{booking.origin}</p>
                    </div>
                  </div>
                  <div className="ml-1.5 w-0.5 h-8 bg-gray-300"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-600">Arrival</p>
                      <p className="text-lg font-semibold text-gray-900">{booking.destination}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <p className="text-sm font-medium text-gray-600">Travel Date</p>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{formatDate(booking.date)}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-gray-600" />
                    <p className="text-sm font-medium text-gray-600">Travel Time</p>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{formatTime(booking.time)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-gray-600" />
                    <p className="text-sm font-medium text-gray-600">Seats Booked</p>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{booking.seats} seat{booking.seats > 1 ? 's' : ''}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <IndianRupee className="w-5 h-5 text-gray-600" />
                    <p className="text-sm font-medium text-gray-600">Total Fare</p>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">₹{booking.fare.toLocaleString()}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4" />
                  <span>Booked on {formatDateTime(booking.timestamp)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 px-6 sm:px-8 py-4 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
