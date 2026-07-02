// Mock agent responses for prototype
export const agentData = {
  'trip-1': {
    weather: {
      agent: 'Weather Analysis Agent',
      icon: 'cloud-sun',
      color: '#06b6d4',
      summary: 'Mixed tropical weather expected — warm temperatures with occasional monsoon showers. Pack rain gear and light clothing.',
      forecast: [
        { date: '2026-07-15', day: 'Wed', temp: 29, high: 31, low: 26, condition: 'Partly Cloudy', icon: 'cloud-sun', humidity: 78, wind: '15 km/h', rain: '20%' },
        { date: '2026-07-16', day: 'Thu', temp: 31, high: 33, low: 27, condition: 'Sunny', icon: 'sun', humidity: 72, wind: '12 km/h', rain: '10%' },
        { date: '2026-07-17', day: 'Fri', temp: 28, high: 29, low: 25, condition: 'Light Rain', icon: 'cloud-rain', humidity: 85, wind: '20 km/h', rain: '65%' },
        { date: '2026-07-18', day: 'Sat', temp: 30, high: 32, low: 27, condition: 'Partly Cloudy', icon: 'cloud-sun', humidity: 76, wind: '14 km/h', rain: '25%' },
        { date: '2026-07-19', day: 'Sun', temp: 30, high: 32, low: 26, condition: 'Sunny', icon: 'sun', humidity: 70, wind: '10 km/h', rain: '5%' },
        { date: '2026-07-20', day: 'Mon', temp: 29, high: 31, low: 26, condition: 'Partly Cloudy', icon: 'cloud-sun', humidity: 75, wind: '13 km/h', rain: '15%' },
      ],
      recommendations: [
        'Best time for water sports: Days 2 and 5 (low rainfall)',
        'Indoor activities recommended on Day 3 (heavy rain expected)',
        'Apply SPF 50+ sunscreen — UV index is high',
        'Carry a waterproof bag for electronics',
      ],
      packingSuggestions: [
        'Light cotton clothing',
        'Waterproof rain jacket',
        'Umbrella',
        'Sunscreen SPF 50+',
        'Sunglasses',
        'Flip-flops & water shoes',
        'Swimwear (2-3 sets)',
        'Quick-dry towel',
      ]
    },
    safety: {
      agent: 'Safety & Advisory Agent',
      icon: 'shield-check',
      color: '#f43f5e',
      summary: 'Goa is generally safe for tourists. Exercise standard precautions — be mindful of water currents and watch belongings in crowded markets.',
      advisoryLevel: 'Low Risk',
      advisories: [
        { type: 'warning', title: 'Monsoon Sea Currents', description: 'Swimming can be dangerous during monsoon. Follow lifeguard flags and avoid unguarded beaches.' },
        { type: 'info', title: 'Traffic Safety', description: 'Rent scooters only with proper license. Helmets are mandatory. Roads can be slippery in rain.' },
        { type: 'info', title: 'Beach Safety', description: 'Avoid swimming after dark. Keep valuables secure at beach shacks.' },
        { type: 'tip', title: 'Health', description: 'Carry mosquito repellent. Drink bottled water only. Carry basic medicines for travel sickness.' },
      ],
      permits: [],
      emergencyContacts: [
        { name: 'Tourist Police', number: '1800-832-2211' },
        { name: 'Goa Medical College', number: '0832-245-8727' },
        { name: 'Emergency Services', number: '112' },
      ]
    },
    transport: {
      agent: 'Transportation Planning Agent',
      icon: 'plane',
      color: '#8b5cf6',
      summary: 'Flight recommended for cost-time efficiency. Local transport via rented scooter or cab services.',
      options: [
        { mode: 'Flight', from: 'Delhi', to: 'Goa (Dabolim)', duration: '2h 30m', cost: 7500, recommended: true, details: 'IndiGo 6E-185 | Departs 7:30 AM' },
        { mode: 'Train', from: 'Delhi', to: 'Madgaon', duration: '26h', cost: 2800, recommended: false, details: 'Rajdhani Express | Departs 4:00 PM' },
        { mode: 'Bus', from: 'Mumbai', to: 'Goa', duration: '12h', cost: 1500, recommended: false, details: 'Volvo Sleeper | Departs 7:00 PM' },
      ],
      localTransport: [
        { type: 'Scooter Rental', costPerDay: 400, recommended: true, note: 'Best for exploring — available everywhere' },
        { type: 'Cab (Ola/Uber)', costPerDay: 1200, recommended: false, note: 'Limited availability in some areas' },
        { type: 'Local Bus', costPerDay: 100, recommended: false, note: 'Covers major routes, infrequent' },
      ],
      totalEstimate: 18000
    },
    tour: {
      agent: 'Tour Guide Agent',
      icon: 'map-pin',
      color: '#f59e0b',
      summary: 'Goa offers a perfect mix of beaches, heritage, adventure, and nightlife. Top picks curated by interest.',
      attractions: [
        { name: 'Fort Aguada', category: 'Heritage', rating: 4.5, duration: '2h', cost: 50, description: 'Iconic 17th-century Portuguese fort overlooking the Arabian Sea.', relevance: 95 },
        { name: 'Basilica of Bom Jesus', category: 'Cultural', rating: 4.7, duration: '1.5h', cost: 0, description: 'UNESCO World Heritage Site housing remains of St. Francis Xavier.', relevance: 90 },
        { name: 'Dudhsagar Falls', category: 'Adventure', rating: 4.6, duration: '4h', cost: 2500, description: 'Magnificent 4-tiered waterfall — one of India\'s tallest.', relevance: 92 },
        { name: 'Grande Island Scuba', category: 'Adventure', rating: 4.8, duration: '3h', cost: 4500, description: 'Crystal clear waters with vibrant marine life.', relevance: 97 },
        { name: 'Anjuna Flea Market', category: 'Shopping', rating: 4.2, duration: '2h', cost: 0, description: 'Vibrant market with handicrafts, clothes, and souvenirs.', relevance: 80 },
        { name: 'Sahakari Spice Farm', category: 'Cultural', rating: 4.4, duration: '3h', cost: 1200, description: 'Learn about spice cultivation with traditional Goan lunch.', relevance: 85 },
        { name: 'Palolem Beach', category: 'Beach', rating: 4.6, duration: '3h', cost: 0, description: 'Crescent-shaped beach — one of Goa\'s most beautiful.', relevance: 93 },
        { name: 'Club LPK', category: 'Nightlife', rating: 4.3, duration: '4h', cost: 4000, description: 'Carved out of a rocky hillside — unique club experience.', relevance: 78 },
      ]
    },
    food: {
      agent: 'Food & Dining Agent',
      icon: 'utensils',
      color: '#22c55e',
      summary: 'Goa is a food lover\'s paradise — from fresh seafood to Portuguese-influenced cuisine. Budget-friendly to luxury options available.',
      restaurants: [
        { name: 'Fisherman\'s Wharf', cuisine: 'Goan Seafood', rating: 4.5, priceRange: '₹₹₹', avgCost: 2500, location: 'Dona Paula', specialty: 'Prawns Balchao', recommended: true },
        { name: 'Thalassa', cuisine: 'Greek-Goan Fusion', rating: 4.7, priceRange: '₹₹₹₹', avgCost: 3500, location: 'Vagator', specialty: 'Grilled Octopus', recommended: true },
        { name: 'Martin\'s Corner', cuisine: 'Traditional Goan', rating: 4.6, priceRange: '₹₹', avgCost: 2000, location: 'Betalbatim', specialty: 'Xacuti Chicken', recommended: true },
        { name: 'The Black Sheep Bistro', cuisine: 'Modern European', rating: 4.8, priceRange: '₹₹₹₹', avgCost: 3000, location: 'Panaji', specialty: 'Pork Belly', recommended: false },
        { name: 'Gunpowder', cuisine: 'South Indian-Goan', rating: 4.5, priceRange: '₹₹₹', avgCost: 2200, location: 'Assagao', specialty: 'Malabar Prawn Curry', recommended: true },
        { name: 'Britto\'s', cuisine: 'Beach Shack', rating: 4.0, priceRange: '₹₹', avgCost: 1500, location: 'Baga Beach', specialty: 'Fish Thali', recommended: false },
        { name: 'Vinayak Family Restaurant', cuisine: 'Local Goan', rating: 4.3, priceRange: '₹', avgCost: 800, location: 'Assagao', specialty: 'Chicken Cafreal', recommended: false },
        { name: 'Caravela', cuisine: 'Fine Dining', rating: 4.9, priceRange: '₹₹₹₹₹', avgCost: 5000, location: 'Panaji', specialty: 'Lobster Thermidor', recommended: true },
      ],
      mealPlan: {
        avgBreakfast: 500,
        avgLunch: 1500,
        avgDinner: 2500,
        dailyTotal: 4500,
        tripTotal: 15800,
      }
    },
    accommodation: {
      agent: 'Accommodation Agent',
      icon: 'building-2',
      color: '#3b82f6',
      summary: 'Beachfront resorts recommended for the best experience. Heritage stays also available in Fontainhas, Panaji.',
      options: [
        { name: 'Taj Fort Aguada Resort', type: 'Luxury Resort', rating: 4.8, pricePerNight: 12000, location: 'Sinquerim Beach', amenities: ['Pool', 'Spa', 'Beach Access', 'Restaurant', 'Gym'], recommended: true, image: '' },
        { name: 'Alila Diwa Goa', type: 'Boutique Resort', rating: 4.6, pricePerNight: 8500, location: 'Majorda Beach', amenities: ['Pool', 'Spa', 'Restaurant', 'Bar'], recommended: false, image: '' },
        { name: 'Zostel Goa', type: 'Hostel', rating: 4.2, pricePerNight: 800, location: 'Anjuna', amenities: ['Common Room', 'Kitchen', 'WiFi', 'Lockers'], recommended: false, image: '' },
        { name: 'Casa Palacio Siolim House', type: 'Heritage Stay', rating: 4.5, pricePerNight: 6500, location: 'Siolim', amenities: ['Pool', 'Garden', 'Heritage Tour', 'Restaurant'], recommended: false, image: '' },
      ],
      selectedOption: 'Taj Fort Aguada Resort',
      totalCost: 24000,
    }
  }
};

export const agentList = [
  { id: 'weather', name: 'Weather Agent', icon: 'cloud-sun', color: '#06b6d4', description: 'Analyzes weather patterns and forecasts' },
  { id: 'safety', name: 'Safety Agent', icon: 'shield-check', color: '#f43f5e', description: 'Checks travel advisories and safety' },
  { id: 'transport', name: 'Transport Agent', icon: 'plane', color: '#8b5cf6', description: 'Plans optimal transportation routes' },
  { id: 'tour', name: 'Tour Guide Agent', icon: 'map-pin', color: '#f59e0b', description: 'Curates attractions and activities' },
  { id: 'food', name: 'Food Agent', icon: 'utensils', color: '#22c55e', description: 'Recommends dining and cuisine' },
  { id: 'accommodation', name: 'Accommodation Agent', icon: 'building-2', color: '#3b82f6', description: 'Finds the best places to stay' },
  { id: 'itinerary', name: 'Itinerary Synthesizer', icon: 'calendar-check', color: '#00d4aa', description: 'Combines all plans into a schedule' },
];
