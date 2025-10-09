import { Download, TrendingUp, Clock } from 'lucide-react';
import { useBookings } from '../context/BookingContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { exportToCSV } from '../utils/export';

const sourceColors = {
  mmt: '#ef4444',
  goibibo: '#f97316',
  mybus: '#22c55e',
  personal: '#3b82f6'
};

const sourceLabels = {
  mmt: 'MakeMyTrip',
  goibibo: 'Goibibo',
  mybus: 'MyBus',
  personal: 'Personal'
};

export function Analytics() {
  const { filteredBookings, isLoading } = useBookings();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const bookingsBySource = Object.entries(
    filteredBookings.reduce((acc, booking) => {
      acc[booking.source] = (acc[booking.source] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([source, count]) => ({
    name: sourceLabels[source as keyof typeof sourceLabels],
    bookings: count,
    fill: sourceColors[source as keyof typeof sourceColors]
  }));

  const revenueBySource = Object.entries(
    filteredBookings.reduce((acc, booking) => {
      acc[booking.source] = (acc[booking.source] || 0) + booking.fare;
      return acc;
    }, {} as Record<string, number>)
  ).map(([source, revenue]) => ({
    name: sourceLabels[source as keyof typeof sourceLabels],
    revenue: revenue,
    fill: sourceColors[source as keyof typeof sourceColors]
  }));

  const bookingsByTimeOfDay = Array.from({ length: 24 }, (_, hour) => {
    const count = filteredBookings.filter(booking => {
      const bookingHour = parseInt(booking.time.split(':')[0]);
      return bookingHour === hour;
    }).length;

    return {
      hour: hour.toString().padStart(2, '0') + ':00',
      bookings: count
    };
  });

  const maxHourlyBookings = Math.max(...bookingsByTimeOfDay.map(d => d.bookings));

  const statusBreakdown = Object.entries(
    filteredBookings.reduce((acc, booking) => {
      acc[booking.status] = (acc[booking.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([status, count]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: count,
    color: status === 'confirmed' ? '#22c55e' : status === 'pending' ? '#f59e0b' : '#ef4444'
  }));

  const topRoutes = Object.entries(
    filteredBookings.reduce((acc, booking) => {
      const route = `${booking.origin} → ${booking.destination}`;
      acc[route] = (acc[route] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  )
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([route, count]) => ({
      route,
      bookings: count
    }));

  const handleExport = () => {
    exportToCSV(filteredBookings, `analytics-${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
          <p className="text-gray-600">Deep insights into your booking operations</p>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          <Download className="w-5 h-5" />
          Export Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Bookings by Source</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bookingsBySource}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="bookings" radius={[8, 8, 0, 0]}>
                {bookingsBySource.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">Revenue by Source</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueBySource}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
                formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
              />
              <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                {revenueBySource.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-semibold text-gray-900">Bookings by Time of Day</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={bookingsByTimeOfDay}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="hour"
              stroke="#666"
              style={{ fontSize: '10px' }}
              interval={2}
            />
            <YAxis stroke="#666" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="bookings" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Peak Hour</p>
            <p className="text-lg font-semibold text-gray-900">
              {bookingsByTimeOfDay.find(d => d.bookings === maxHourlyBookings)?.hour || '-'}
            </p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Max Bookings</p>
            <p className="text-lg font-semibold text-gray-900">{maxHourlyBookings}</p>
          </div>
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Morning (6-12)</p>
            <p className="text-lg font-semibold text-gray-900">
              {bookingsByTimeOfDay.slice(6, 12).reduce((sum, d) => sum + d.bookings, 0)}
            </p>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Evening (18-24)</p>
            <p className="text-lg font-semibold text-gray-900">
              {bookingsByTimeOfDay.slice(18, 24).reduce((sum, d) => sum + d.bookings, 0)}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top 10 Routes</h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {topRoutes.map((route, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <span className="text-sm font-medium text-gray-900 truncate">{route.route}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900 ml-2">{route.bookings}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
