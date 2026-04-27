/* =============================================
   MEETNMOVE — Trip + Community Data
   ============================================= */

const TRIPS = [
  {
    id: 1,
    destination: 'Coorg',
    subtitle: 'Coffee Trail & River Rapids',
    image: 'assets/trip-coorg.jpg',
    date: 'May 3–4, 2025',
    dateShort: 'MAY 3–4',
    price: 3499,
    difficulty: 'moderate',
    slots: 10,
    filled: 7,
    activities: ['🥾', '🚴', '🏆'],
    activityNames: ['Trekking', 'Cycling', 'Competitions'],
    description: 'Trek through coffee plantations, cycle misty valley roads, and end with river-side bonfire.',
    distance: '260 km from Bangalore',
    category: 'trek'
  },
  {
    id: 2,
    destination: 'Chikmagalur',
    subtitle: 'Peak Hike & Sunrise Camp',
    image: 'assets/trip-chikmagalur.jpg',
    date: 'May 10–11, 2025',
    dateShort: 'MAY 10–11',
    price: 3999,
    difficulty: 'hard',
    slots: 10,
    filled: 9,
    activities: ['🥾', '⛺', '🏆'],
    activityNames: ['Trekking', 'Camping', 'Competitions'],
    description: 'Summit Mullayanagiri, camp under stars, wake up to one of Karnataka\'s best sunrises.',
    distance: '250 km from Bangalore',
    category: 'trek'
  },
  {
    id: 3,
    destination: 'Nandi Hills',
    subtitle: 'Dawn Cycle & Fog Run',
    image: 'assets/trip-nandi.jpg',
    date: 'May 17–18, 2025',
    dateShort: 'MAY 17–18',
    price: 2499,
    difficulty: 'easy',
    slots: 10,
    filled: 4,
    activities: ['🚴', '🏃', '🏆'],
    activityNames: ['Cycling', 'Trail Run', 'Competitions'],
    description: 'Pre-dawn cycle up Nandi, fog trail run, team games, and chai with a view that slaps.',
    distance: '60 km from Bangalore',
    category: 'cycle'
  },
  {
    id: 4,
    destination: 'Kudremukh',
    subtitle: 'Grassland Trek & Waterfall Swim',
    image: 'assets/trip-kudremukh.jpg',
    date: 'May 24–25, 2025',
    dateShort: 'MAY 24–25',
    price: 4299,
    difficulty: 'hard',
    slots: 10,
    filled: 10,
    activities: ['🥾', '💧', '🏆'],
    activityNames: ['Trekking', 'Swimming', 'Competitions'],
    description: 'One of India\'s toughest short treks. Shola forests, open grasslands, and a waterfall payoff.',
    distance: '330 km from Bangalore',
    category: 'trek'
  },
  {
    id: 5,
    destination: 'Sakleshpur',
    subtitle: 'Cycle the Railways & Jungle Walk',
    image: 'assets/trip-sakleshpur.jpg',
    date: 'May 31–Jun 1, 2025',
    dateShort: 'MAY 31',
    price: 2999,
    difficulty: 'moderate',
    slots: 10,
    filled: 5,
    activities: ['🚴', '🥾', '🏆'],
    activityNames: ['Cycling', 'Trek', 'Competitions'],
    description: 'Cycle the legendary Sakleshpur railway tracks through tunnels and bridges. Pure wild.',
    distance: '200 km from Bangalore',
    category: 'cycle'
  },
  {
    id: 6,
    destination: 'Bheemeshwari',
    subtitle: 'River Kayak & Cliff Camp',
    image: 'assets/trip-bheemeshwari.jpg',
    date: 'Jun 7–8, 2025',
    dateShort: 'JUN 7–8',
    price: 3799,
    difficulty: 'moderate',
    slots: 10,
    filled: 3,
    activities: ['🛶', '⛺', '🏆'],
    activityNames: ['Kayaking', 'Camping', 'Competitions'],
    description: 'Kayak the Cauvery, fish for mahseer (catch & release), and camp on the riverbank.',
    distance: '100 km from Bangalore',
    category: 'water'
  }
];

const LEADERBOARD = [
  { rank: 1, name: 'Arjun Sharma',   emoji: '🧔', trips: 12, badges: ['🏔️','🔥','🌟'] },
  { rank: 2, name: 'Priya Menon',    emoji: '👩', trips: 10, badges: ['💪','🌿','🏆'] },
  { rank: 3, name: 'Rohit Kumar',    emoji: '👨', trips: 9,  badges: ['⛺','🚴','🌑'] },
  { rank: 4, name: 'Kavya Reddy',    emoji: '🧕', trips: 8,  badges: ['🌿','💧','🔥'] },
  { rank: 5, name: 'Vikram Nair',    emoji: '🧑', trips: 7,  badges: ['🏔️','🌟'] },
  { rank: 6, name: 'Sneha Patel',    emoji: '👩', trips: 6,  badges: ['💪','⛺'] },
  { rank: 7, name: 'Aditya Singh',   emoji: '🧔', trips: 5,  badges: ['🚴','🏆'] },
  { rank: 8, name: 'Meera Iyer',     emoji: '👩', trips: 5,  badges: ['🌿'] },
];

const BADGES = [
  { id: 'summit',    emoji: '🏔️', name: 'Summit Seeker',   color: 'forest', how: 'Complete 3 Trek trips' },
  { id: 'fire',      emoji: '🔥', name: 'Campfire King',   color: 'fire',   how: 'Attend 2 overnight camps' },
  { id: 'star',      emoji: '🌟', name: 'Solo Brave',       color: 'gold',   how: 'Book solo on 3 trips' },
  { id: 'muscle',    emoji: '💪', name: 'Power Cyclist',    color: 'silver', how: 'Join 3 Cycling trips' },
  { id: 'leaf',      emoji: '🌿', name: 'Forest Dweller',   color: 'forest', how: 'Trek 5 forest routes' },
  { id: 'trophy',    emoji: '🏆', name: 'Competition King', color: 'gold',   how: 'Win 2 team events' },
  { id: 'water',     emoji: '💧', name: 'Water Warrior',    color: 'night',  how: 'Join 2 water activity trips' },
  { id: 'moon',      emoji: '🌑', name: 'Night Owl',        color: 'night',  how: 'Do 2 overnight trips back-to-back' },
  { id: 'cycle',     emoji: '🚴', name: 'Chain Breaker',    color: 'silver', how: 'Complete 100km of cycling trips' },
  { id: 'tent',      emoji: '⛺', name: 'Tent Veteran',     color: 'forest', how: 'Camp on 4 different trips' },
];

const TESTIMONIALS = [
  {
    name: 'Arjun S.',
    city: 'Koramangala',
    text: 'Came alone. Left with 9 friends. Still WhatsApp-ing every day. That\'s MeetNmove.',
    trip: 'Chikmagalur Sunrise Camp',
    emoji: '🧔'
  },
  {
    name: 'Priya M.',
    city: 'Indiranagar',
    text: 'I was so done with the city. Two days in Coorg and my whole head rearranged itself.',
    trip: 'Coorg Coffee Trail',
    emoji: '👩'
  },
  {
    name: 'Rohit K.',
    city: 'Whitefield',
    text: 'Zero planning, zero stress. Just showed up at 5am and everything was sorted. Magic.',
    trip: 'Nandi Hills Cycle Dawn',
    emoji: '👨'
  }
];
