// Mock trip data for the prototype
export const mockTrips = [
  {
    id: 'trip-1',
    name: 'Goa Beach Paradise',
    destination: 'Goa, India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80',
    dates: { start: '2026-07-15', end: '2026-07-20' },
    travelers: 4,
    budget: { total: 80000, spent: 67500, currency: '₹' },
    status: 'completed',
    interests: ['Beach', 'Nightlife', 'Water Sports', 'Seafood'],
    transport: 'Flight',
    accommodation: 'Resort',
    days: 6,
    itinerary: [
      {
        day: 1,
        date: '2026-07-15',
        title: 'Arrival & North Goa Exploration',
        weather: { temp: 29, condition: 'Partly Cloudy', icon: 'cloud-sun', humidity: 78 },
        activities: [
          { time: '10:00 AM', title: 'Arrive at Dabolim Airport', type: 'transport', cost: 0, duration: '1h', location: 'Dabolim Airport' },
          { time: '12:00 PM', title: 'Check-in at Taj Fort Aguada', type: 'accommodation', cost: 12000, duration: '1h', location: 'Sinquerim Beach' },
          { time: '02:00 PM', title: 'Lunch at Fisherman\'s Wharf', type: 'food', cost: 2500, duration: '1.5h', location: 'Dona Paula' },
          { time: '04:00 PM', title: 'Explore Fort Aguada', type: 'sightseeing', cost: 50, duration: '2h', location: 'Aguada Fort' },
          { time: '07:00 PM', title: 'Sunset at Vagator Beach', type: 'leisure', cost: 0, duration: '1.5h', location: 'Vagator' },
          { time: '09:00 PM', title: 'Dinner at Thalassa', type: 'food', cost: 3500, duration: '2h', location: 'Vagator' },
        ]
      },
      {
        day: 2,
        date: '2026-07-16',
        title: 'Water Sports & South Goa',
        weather: { temp: 31, condition: 'Sunny', icon: 'sun', humidity: 72 },
        activities: [
          { time: '08:00 AM', title: 'Breakfast at Hotel', type: 'food', cost: 0, duration: '1h', location: 'Resort' },
          { time: '10:00 AM', title: 'Scuba Diving at Grande Island', type: 'adventure', cost: 4500, duration: '3h', location: 'Grande Island' },
          { time: '01:30 PM', title: 'Lunch at Martin\'s Corner', type: 'food', cost: 2000, duration: '1.5h', location: 'Betalbatim' },
          { time: '03:30 PM', title: 'Visit Basilica of Bom Jesus', type: 'cultural', cost: 0, duration: '1.5h', location: 'Old Goa' },
          { time: '05:30 PM', title: 'Palolem Beach Walk', type: 'leisure', cost: 0, duration: '2h', location: 'Palolem' },
          { time: '08:00 PM', title: 'Dinner at The Black Sheep Bistro', type: 'food', cost: 3000, duration: '2h', location: 'Panaji' },
        ]
      },
      {
        day: 3,
        date: '2026-07-17',
        title: 'Spice Plantation & Cultural Tour',
        weather: { temp: 28, condition: 'Light Rain', icon: 'cloud-rain', humidity: 85 },
        activities: [
          { time: '08:00 AM', title: 'Breakfast at Hotel', type: 'food', cost: 0, duration: '1h', location: 'Resort' },
          { time: '10:00 AM', title: 'Sahakari Spice Farm Tour', type: 'cultural', cost: 1200, duration: '3h', location: 'Ponda' },
          { time: '01:30 PM', title: 'Traditional Goan Lunch at Farm', type: 'food', cost: 800, duration: '1h', location: 'Ponda' },
          { time: '03:00 PM', title: 'Dudhsagar Falls Excursion', type: 'adventure', cost: 2500, duration: '4h', location: 'Dudhsagar' },
          { time: '08:00 PM', title: 'Dinner at Gunpowder', type: 'food', cost: 2200, duration: '1.5h', location: 'Assagao' },
        ]
      },
      {
        day: 4,
        date: '2026-07-18',
        title: 'Party & Nightlife',
        weather: { temp: 30, condition: 'Partly Cloudy', icon: 'cloud-sun', humidity: 76 },
        activities: [
          { time: '10:00 AM', title: 'Late Breakfast & Pool Time', type: 'leisure', cost: 0, duration: '3h', location: 'Resort' },
          { time: '01:00 PM', title: 'Lunch at Britto\'s', type: 'food', cost: 2000, duration: '1.5h', location: 'Baga Beach' },
          { time: '03:00 PM', title: 'Parasailing & Jet Ski', type: 'adventure', cost: 3500, duration: '2h', location: 'Calangute' },
          { time: '06:00 PM', title: 'Anjuna Flea Market', type: 'shopping', cost: 1500, duration: '2h', location: 'Anjuna' },
          { time: '09:00 PM', title: 'Club LPK (Love Passion Karma)', type: 'nightlife', cost: 4000, duration: '4h', location: 'Nerul' },
        ]
      },
      {
        day: 5,
        date: '2026-07-19',
        title: 'Relaxation & Shopping',
        weather: { temp: 30, condition: 'Sunny', icon: 'sun', humidity: 70 },
        activities: [
          { time: '09:00 AM', title: 'Yoga Session on Beach', type: 'wellness', cost: 500, duration: '1.5h', location: 'Morjim' },
          { time: '11:00 AM', title: 'Spa & Massage', type: 'wellness', cost: 3000, duration: '2h', location: 'Resort' },
          { time: '01:30 PM', title: 'Lunch at Vinayak Family Restaurant', type: 'food', cost: 800, duration: '1h', location: 'Assagao' },
          { time: '03:00 PM', title: 'Shopping at Mapusa Market', type: 'shopping', cost: 3000, duration: '2.5h', location: 'Mapusa' },
          { time: '06:30 PM', title: 'Farewell Sunset Cruise', type: 'leisure', cost: 2500, duration: '2h', location: 'Mandovi River' },
          { time: '09:00 PM', title: 'Gala Dinner at Caravela', type: 'food', cost: 5000, duration: '2h', location: 'Panaji' },
        ]
      },
      {
        day: 6,
        date: '2026-07-20',
        title: 'Departure',
        weather: { temp: 29, condition: 'Partly Cloudy', icon: 'cloud-sun', humidity: 75 },
        activities: [
          { time: '08:00 AM', title: 'Breakfast & Checkout', type: 'food', cost: 0, duration: '1.5h', location: 'Resort' },
          { time: '10:00 AM', title: 'Last-minute Souvenir Shopping', type: 'shopping', cost: 1500, duration: '1.5h', location: 'Panaji' },
          { time: '01:00 PM', title: 'Departure from Dabolim Airport', type: 'transport', cost: 0, duration: '2h', location: 'Dabolim Airport' },
        ]
      }
    ],
    budgetBreakdown: {
      transportation: 18000,
      accommodation: 24000,
      food: 15800,
      activities: 6700,
      shopping: 3000,
    }
  },
  {
    id: 'trip-2',
    name: 'Royal Rajasthan',
    destination: 'Rajasthan, India',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80',
    dates: { start: '2026-11-01', end: '2026-11-08' },
    travelers: 2,
    budget: { total: 120000, spent: 0, currency: '₹' },
    status: 'planning',
    interests: ['Cultural', 'Heritage', 'Photography', 'Desert Safari'],
    transport: 'Train',
    accommodation: 'Heritage Hotel',
    days: 8,
    itinerary: [],
    budgetBreakdown: {
      transportation: 25000,
      accommodation: 45000,
      food: 20000,
      activities: 22000,
      shopping: 8000,
    }
  },
  {
    id: 'trip-3',
    name: 'Himachal Adventure Trek',
    destination: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=80',
    dates: { start: '2026-09-10', end: '2026-09-16' },
    travelers: 6,
    budget: { total: 60000, spent: 0, currency: '₹' },
    status: 'draft',
    interests: ['Adventure', 'Trekking', 'Mountains', 'Camping'],
    transport: 'Bus',
    accommodation: 'Hostel',
    days: 7,
    itinerary: [],
    budgetBreakdown: {
      transportation: 12000,
      accommodation: 18000,
      food: 14000,
      activities: 10000,
      shopping: 6000,
    }
  }
];

export const destinations = [
  { name: 'Goa, India', emoji: '🏖️' },
  { name: 'Rajasthan, India', emoji: '🏰' },
  { name: 'Himachal Pradesh, India', emoji: '🏔️' },
  { name: 'Kerala, India', emoji: '🌴' },
  { name: 'Ladakh, India', emoji: '🗻' },
  { name: 'Andaman Islands, India', emoji: '🏝️' },
  { name: 'Varanasi, India', emoji: '🕉️' },
  { name: 'Rishikesh, India', emoji: '🧘' },
  { name: 'Meghalaya, India', emoji: '🌧️' },
  { name: 'Kashmir, India', emoji: '❄️' },
];

export const interestOptions = [
  { id: 'adventure', label: 'Adventure', emoji: '🧗' },
  { id: 'cultural', label: 'Cultural', emoji: '🏛️' },
  { id: 'religious', label: 'Religious', emoji: '🕌' },
  { id: 'leisure', label: 'Leisure', emoji: '🌅' },
  { id: 'beach', label: 'Beach', emoji: '🏖️' },
  { id: 'mountain', label: 'Mountains', emoji: '🏔️' },
  { id: 'wildlife', label: 'Wildlife', emoji: '🐅' },
  { id: 'food', label: 'Food Tours', emoji: '🍜' },
  { id: 'nightlife', label: 'Nightlife', emoji: '🎉' },
  { id: 'wellness', label: 'Wellness', emoji: '🧘' },
  { id: 'photography', label: 'Photography', emoji: '📸' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
];
