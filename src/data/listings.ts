export type Listing = {
  id: string;
  title: string;
  type: 'Room' | 'Bachelor Flat' | 'House' | 'Garage Conversion' | 'Wendy House';
  price: number;
  deposit: number;
  location: string;
  township: string;
  area: string;
  image: string;
  images: string[];
  landlord: {
    name: string;
    since: string;
    verified: boolean;
    idVerified: boolean;
    phone: string;
    avatar: string;
    rating: number;
    reviews: number;
    responseTime: string;
    totalListings: number;
  };
  amenities: string[];
  rules: string[];
  available: boolean;
  availableFrom: string;
  description: string;
  trustBadges: string[];
  nearbyLandmarks: string[];
  transport: string[];
  reviews: {
    name: string;
    avatar: string;
    rating: number;
    date: string;
    text: string;
    verified: boolean;
  }[];
};

export const listings: Listing[] = [
  {
    id: '1',
    title: 'Neat Single Room – Water & Lights Included',
    type: 'Room',
    price: 1800,
    deposit: 1800,
    location: 'Khayelitsha, Cape Town',
    township: 'Khayelitsha',
    area: 'Site B',
    image: 'https://images.pexels.com/photos/21701838/pexels-photo-21701838.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    images: [
      'https://images.pexels.com/photos/21701838/pexels-photo-21701838.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
      'https://images.pexels.com/photos/35355593/pexels-photo-35355593.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
      'https://images.pexels.com/photos/29062513/pexels-photo-29062513.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    ],
    landlord: {
      name: 'Mama Zandile Dlamini',
      since: '2019',
      verified: true,
      idVerified: true,
      phone: '071 234 5678',
      avatar: 'ZD',
      rating: 4.8,
      reviews: 23,
      responseTime: 'Usually within 1 hour',
      totalListings: 2,
    },
    amenities: ['Water Included', 'Electricity Included', 'Shared Bathroom', 'Shared Kitchen', 'WiFi Available', 'Yard Access'],
    rules: ['No loud music after 10pm', 'No visitors overnight', 'Keep shared areas clean', 'No smoking inside'],
    available: true,
    availableFrom: 'Immediately',
    description: 'A clean, secure single room in a family home. Water and lights are included in the rent — no surprise bills. The yard is safe and quiet. I am here on the property and look after things personally. Good for a working person or student.',
    trustBadges: ['ID Verified', 'Lease Contract', 'Water Included', 'Electricity Included'],
    nearbyLandmarks: ['Khayelitsha Mall (5 min walk)', 'Spine Road Taxi Rank (3 min walk)', 'Site B Clinic (7 min walk)'],
    transport: ['Golden Arrow Bus Stop (2 min)', 'Khayelitsha Station (15 min walk)'],
    reviews: [
      { name: 'Sipho M.', avatar: 'SM', rating: 5, date: 'March 2024', text: 'Mama Zandile is very clean and respectful. The room is exactly as shown. No problems for 8 months.', verified: true },
      { name: 'Ayanda K.', avatar: 'AK', rating: 5, date: 'Jan 2024', text: 'Safe place, honest landlord. She fixed the door the same day I reported it.', verified: true },
      { name: 'Nomsa B.', avatar: 'NB', rating: 4, date: 'Nov 2023', text: 'Good room, water is always on. Quiet neighbors.', verified: true },
    ],
  },
  {
    id: '2',
    title: 'Spacious Bachelor Flat – Near Taxi Rank',
    type: 'Bachelor Flat',
    price: 3200,
    deposit: 3200,
    location: 'Soweto, Johannesburg',
    township: 'Soweto',
    area: 'Meadowlands',
    image: 'https://images.pexels.com/photos/35355593/pexels-photo-35355593.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    images: [
      'https://images.pexels.com/photos/35355593/pexels-photo-35355593.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
      'https://images.pexels.com/photos/21701838/pexels-photo-21701838.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    ],
    landlord: {
      name: 'Mr Themba Nkosi',
      since: '2017',
      verified: true,
      idVerified: true,
      phone: '082 345 6789',
      avatar: 'TN',
      rating: 4.6,
      reviews: 41,
      responseTime: 'Usually within 3 hours',
      totalListings: 4,
    },
    amenities: ['Own Bathroom', 'Own Kitchen', 'Electricity Pre-paid Meter', 'Secure Gate', 'Parking Available', 'Tiled Floors'],
    rules: ['No pets', 'Keep unit clean', 'Report maintenance issues promptly', 'Lease agreement required'],
    available: true,
    availableFrom: '1 August 2025',
    description: 'Self-contained bachelor flat in a well-maintained property. You have your own bathroom and kitchenette. Pre-paid electricity meter so you only pay what you use. The property has a secure gate and I live next door. Good for a couple or single professional.',
    trustBadges: ['ID Verified', 'Lease Contract', 'Own Bathroom', 'Pre-paid Meter'],
    nearbyLandmarks: ['Meadowlands Taxi Rank (2 min walk)', 'Pick n Pay (8 min walk)', 'Primary School (5 min walk)'],
    transport: ['Taxi to Johannesburg CBD (25 min)', 'Bus Route 34 (3 min walk)'],
    reviews: [
      { name: 'Lindiwe P.', avatar: 'LP', rating: 5, date: 'April 2024', text: 'Mr Nkosi is a professional landlord. Everything is in writing, no surprises.', verified: true },
      { name: 'Teboho M.', avatar: 'TM', rating: 4, date: 'Feb 2024', text: 'Nice flat, good location. Pre-paid meter is very convenient.', verified: true },
      { name: 'Zanele R.', avatar: 'ZR', rating: 5, date: 'Dec 2023', text: 'I stayed here for 2 years. Never had a problem. Highly recommend.', verified: true },
    ],
  },
  {
    id: '3',
    title: '3-Room House – Full Family Home',
    type: 'House',
    price: 4500,
    deposit: 4500,
    location: 'Mamelodi, Pretoria',
    township: 'Mamelodi',
    area: 'Mamelodi East',
    image: 'https://images.pexels.com/photos/5312721/pexels-photo-5312721.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    images: [
      'https://images.pexels.com/photos/5312721/pexels-photo-5312721.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
      'https://images.pexels.com/photos/29062513/pexels-photo-29062513.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    ],
    landlord: {
      name: 'Sister Grace Sithole',
      since: '2020',
      verified: true,
      idVerified: false,
      phone: '073 456 7890',
      avatar: 'GS',
      rating: 4.3,
      reviews: 11,
      responseTime: 'Usually within 6 hours',
      totalListings: 1,
    },
    amenities: ['3 Bedrooms', 'Full Bathroom', 'Kitchen', 'Yard', 'Pre-paid Electricity', 'Water Included'],
    rules: ['Families only', 'No sub-letting', 'Keep yard clean', 'Lease agreement required'],
    available: true,
    availableFrom: '15 July 2025',
    description: 'Full house with 3 rooms, bathroom and kitchen. Good for a family. The yard is big enough for children to play. Water is included. Pre-paid electricity. Quiet street, close to schools. I am the registered owner of this property.',
    trustBadges: ['Lease Contract', 'Water Included', 'Pre-paid Meter', 'Registered Owner'],
    nearbyLandmarks: ['Mamelodi East Clinic (10 min walk)', 'Primary School (3 min walk)', 'Spaza Shops Nearby'],
    transport: ['Taxi to Pretoria CBD (20 min)', 'Bus Stop (5 min walk)'],
    reviews: [
      { name: 'Precious D.', avatar: 'PD', rating: 5, date: 'May 2024', text: 'Great home for our family. Sister Grace is very understanding.', verified: true },
      { name: 'Vincent M.', avatar: 'VM', rating: 4, date: 'Jan 2024', text: 'Spacious house, good for kids. Yard is nice.', verified: true },
    ],
  },
  {
    id: '4',
    title: 'Budget Room – Students Welcome',
    type: 'Room',
    price: 1200,
    deposit: 600,
    location: 'Umlazi, Durban',
    township: 'Umlazi',
    area: 'V Section',
    image: 'https://images.pexels.com/photos/29062513/pexels-photo-29062513.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    images: [
      'https://images.pexels.com/photos/29062513/pexels-photo-29062513.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    ],
    landlord: {
      name: 'Bab\' Mthokozisi Gumede',
      since: '2021',
      verified: true,
      idVerified: true,
      phone: '064 567 8901',
      avatar: 'MG',
      rating: 4.5,
      reviews: 17,
      responseTime: 'Same day',
      totalListings: 3,
    },
    amenities: ['Water Included', 'Shared Bathroom', 'Shared Kitchen', 'Study Desk', 'Storage Space', 'WiFi Available'],
    rules: ['Students & working adults only', 'Quiet hours after 9pm (exam periods)', 'Keep shared areas clean', 'No alcohol'],
    available: true,
    availableFrom: 'Immediately',
    description: 'Affordable room for a student or young worker. I specifically welcome NSFAS students. You get a study desk, storage space and access to shared bathroom and kitchen. Water is included. I have rented to students for 4 years and I understand your situation.',
    trustBadges: ['ID Verified', 'NSFAS Friendly', 'Water Included', 'Lease Contract'],
    nearbyLandmarks: ['Umlazi TVET College (15 min minibus)', 'Umlazi Mega City (8 min walk)', 'V Section Clinic (5 min walk)'],
    transport: ['Minibus Taxi Rank (4 min walk)', 'Bus to DUT (30 min)'],
    reviews: [
      { name: 'Sbusiso N.', avatar: 'SN', rating: 5, date: 'June 2024', text: 'Good place to study. Bab\' Gumede respects students. Very affordable.', verified: true },
      { name: 'Khanyisile Z.', avatar: 'KZ', rating: 4, date: 'March 2024', text: 'I passed my exams here. Quiet enough to study. Recommended!', verified: true },
    ],
  },
];

export const townships = [
  'All Areas',
  'Khayelitsha',
  'Soweto',
  'Mamelodi',
  'Umlazi',
  'Mitchell\'s Plain',
  'Gugulethu',
  'Tembisa',
  'Alexandria',
  'Soshanguve',
];

export const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under R1 500', min: 0, max: 1500 },
  { label: 'R1 500 – R2 500', min: 1500, max: 2500 },
  { label: 'R2 500 – R4 000', min: 2500, max: 4000 },
  { label: 'R4 000+', min: 4000, max: Infinity },
];
