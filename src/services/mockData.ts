export interface Booking {
  id: string;
  bookingId: string;
  passengerName: string;
  source: 'mmt' | 'goibibo' | 'mybus' | 'personal';
  origin: string;
  destination: string;
  date: string;
  time: string;
  timestamp: string;
  seats: number;
  fare: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  raw?: Record<string, any>;
}

const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata',
  'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Indore', 'Surat', 'Nagpur', 'Coimbatore', 'Kochi'
];

const names = [
  'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sneha Reddy', 'Vikram Singh',
  'Anjali Gupta', 'Rahul Verma', 'Kavita Iyer', 'Suresh Nair', 'Meera Joshi',
  'Arjun Desai', 'Pooja Malhotra', 'Kiran Rao', 'Deepak Mehta', 'Shruti Kapoor',
  'Manoj Tiwari', 'Neha Agarwal', 'Sanjay Chopra', 'Ritu Bansal', 'Ashok Pandey'
];

const sources: Array<'mmt' | 'goibibo' | 'mybus' | 'personal'> = ['mmt', 'goibibo', 'mybus', 'personal'];

const statuses: Array<'confirmed' | 'pending' | 'cancelled'> = ['confirmed', 'confirmed', 'confirmed', 'confirmed', 'pending', 'cancelled'];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomDate(daysBack: number, daysForward: number): string {
  const today = new Date();
  const randomDays = Math.floor(Math.random() * (daysBack + daysForward)) - daysBack;
  const date = new Date(today);
  date.setDate(date.getDate() + randomDays);
  return date.toISOString().split('T')[0];
}

function getRandomTime(): string {
  const hours = Math.floor(Math.random() * 24);
  const minutes = Math.floor(Math.random() * 4) * 15; // 0, 15, 30, 45
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

function generateBookingId(source: string, index: number): string {
  const prefix = source.toUpperCase();
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${timestamp}${random}`;
}

export function generateMockBookings(count: number = 60): Booking[] {
  const bookings: Booking[] = [];

  for (let i = 0; i < count; i++) {
    const source = getRandomElement(sources);
    const origin = getRandomElement(cities);
    let destination = getRandomElement(cities);
    while (destination === origin) {
      destination = getRandomElement(cities);
    }

    const date = getRandomDate(30, 30);
    const time = getRandomTime();
    const timestamp = new Date(`${date}T${time}:00`);
    timestamp.setHours(timestamp.getHours() - Math.floor(Math.random() * 48));

    const booking: Booking = {
      id: `${i + 1}`,
      bookingId: generateBookingId(source, i),
      passengerName: getRandomElement(names),
      source,
      origin,
      destination,
      date,
      time,
      timestamp: timestamp.toISOString(),
      seats: Math.floor(Math.random() * 4) + 1,
      fare: Math.floor(Math.random() * 2000) + 500,
      status: getRandomElement(statuses),
    };

    bookings.push(booking);
  }

  return bookings.sort((a, b) =>
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

export const mockBookings = generateMockBookings();
