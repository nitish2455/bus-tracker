import { Ticket, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { useBookings } from '../context/BookingContext';
import { KPI } from '../components/KPI';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { isToday } from '../utils/date';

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

export function Dashboard() {
  const { filteredBookings, isLoading } = useBookings();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const todayBookings = filteredBookings.filter(b => isToday(b.date));
  const totalRevenue = filteredBookings.reduce((sum, b) => sum + b.fare, 0);
  const avgFare = filteredBookings.length > 0 ? totalRevenue / filteredBookings.length : 0;

  const bookingsBySource = Object.entries(
    filteredBookings.reduce((acc, booking) => {
      acc[booking.source] = (acc[booking.source] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([source, count]) => ({
    name: sourceLabels[source as keyof typeof sourceLabels],
    value: count,
    color: sourceColors[source as keyof typeof sourceColors]
  }));

  const bookingsByDate = Object.entries(
    filteredBookings.reduce((acc, booking) => {
      const date = booking.date;
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  )
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .slice(-14)
    .map(([date, count]) => ({
      date: new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      bookings: count
    }));

  const revenueByDate = Object.entries(
    filteredBookings.reduce((acc, booking) => {
      const date = booking.date;
      acc[date] = (acc[date] || 0) + booking.fare;
      return acc;
    }, {} as Record<string, number>)
  )
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .slice(-14)
    .map(([date, revenue]) => ({
      date: new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      revenue: revenue
    }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your booking operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPI
          title="Total Bookings"
          value={filteredBookings.length}
          icon={Ticket}
          color="blue"
        />
        <KPI
          title="Today's Bookings"
          value={todayBookings.length}
          icon={Calendar}
          color="green"
        />
        <KPI
          title="Total Revenue"
          value={`₹${totalRevenue.toLocaleString()}`}
          icon={TrendingUp}
          color="orange"
        />
        <KPI
          title="Average Fare"
          value={`₹${Math.round(avgFare).toLocaleString()}`}
          icon={AlertCircle}
          color="blue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Bookings Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bookingsByDate}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Line
                type="monotone"
                dataKey="bookings"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Bookings by Source</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={bookingsBySource}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }:any) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {bookingsBySource.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueByDate}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" stroke="#666" style={{ fontSize: '12px' }} />
            <YAxis stroke="#666" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
            />
            <Bar dataKey="revenue" fill="#22c55e" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
