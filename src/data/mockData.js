export const categories = [
  { id: 'decorators', name: 'Decorators', icon: 'Flower2' },
  { id: 'photographers', name: 'Photographers', icon: 'Camera' },
  { id: 'makeup', name: 'Makeup Artists', icon: 'Sparkles' },
  { id: 'fashion', name: 'Designers', icon: 'Scissors' },
  { id: 'caterers', name: 'Caterers', icon: 'Utensils' }
];

export const locations = [
  'Balaji Nagar', 'Kothapeta', 'Phool Bagh', 'Cantonment', 'Ring Road'
];

export const vendors = [
  {
    id: '1',
    name: 'Elegance Decor',
    category: 'decorators',
    location: 'Balaji Nagar',
    rating: 4.8,
    reviews: 124,
    price: '$500+',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    portfolio: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511795409834-efbd5b69f171?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    about: 'At Elegance Decor, we specialize in transforming spaces into breathtaking experiences. With over 10 years of experience in curating bespoke events, we ensure every detail represents your unique love story.',
    package: 'Starter packages begin at $500. Custom bespoke setups available.',
    phone: '1234567890',
    isVerified: true,
    responseTime: 'Within 2 hours',
    workingDays: 'Mon-Sat, 10 AM - 7 PM',
    recentlyBooked: 'Booked 1 day ago',
    addedDate: '2024-05-01',
    bookingsCount: 450,
    badges: ['Verified Phone', 'Portfolio Verified', 'Identity Verified']
  },
  {
    id: '2',
    name: 'Lens & Light Photography',
    category: 'photographers',
    location: 'Kothapeta',
    rating: 4.9,
    reviews: 302,
    price: '$1200+',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    portfolio: [
        'https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    about: 'Capturing light, emotion, and purely magical moments. Lens & Light focuses on candid, photojournalistic wedding photography.',
    package: 'Full day coverage starting at $1200 including edited digital galleries.',
    phone: '1234567890',
    isVerified: true,
    responseTime: 'Within 1 hour',
    workingDays: 'Mon-Sun, 9 AM - 9 PM',
    recentlyBooked: 'Booked 3 days ago',
    addedDate: '2024-04-15',
    bookingsCount: 820,
    badges: ['Verified Phone', 'Portfolio Verified']
  },
  {
    id: '3',
    name: 'Glow Artistry',
    category: 'makeup',
    location: 'Phool Bagh',
    rating: 4.7,
    reviews: 89,
    price: '$200+',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    portfolio: [
        'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1596704017254-9b121068fb31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    about: 'Bridal makeup that makes you feel like the best version of yourself. Soft glam, traditional, and modern HD makeup applied with precision.',
    package: 'Bridal makeup trial + wedding day package at $200.',
    phone: '1234567890',
    isVerified: false,
    responseTime: 'Within 4 hours',
    workingDays: 'Wed-Mon, 8 AM - 8 PM',
    recentlyBooked: 'Booked last week',
    addedDate: '2024-05-10',
    bookingsCount: 150,
    badges: ['Verified Phone']
  },
  {
    id: '4',
    name: 'Gourmet Bites Catering',
    category: 'caterers',
    location: 'Cantonment',
    rating: 4.6,
    reviews: 154,
    price: '$35/plate',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    portfolio: [
        'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    about: 'Savor the moment with culinary excellence. We provide fine dining catering tailored to your palate and theme.',
    package: 'Multi-course menus starting at $35 per guest.',
    phone: '1234567890',
    isVerified: true,
    responseTime: 'Within 2 hours',
    workingDays: 'Mon-Sat, 9 AM - 6 PM',
    recentlyBooked: 'Booked 5 days ago',
    addedDate: '2024-03-20',
    bookingsCount: 320,
    badges: ['Verified Phone', 'Portfolio Verified', 'Identity Verified']
  },
  {
    id: '5',
    name: 'Couture Threads',
    category: 'fashion',
    location: 'Ring Road',
    rating: 5.0,
    reviews: 67,
    price: '$800+',
    image: 'https://images.unsplash.com/photo-1594552072238-18e3848bdf63?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    portfolio: [
        'https://images.unsplash.com/photo-1594552072238-18e3848bdf63?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1579728469956-f56f345dd251?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    about: 'High-end custom tailoring and breathtaking evening wear for the bride, groom, and complete wedding party.',
    package: 'Bespoke gowns start at $800 with 3 fitting sessions.',
    phone: '1234567890',
    isVerified: true,
    responseTime: 'Within 24 hours',
    workingDays: 'Tue-Sun, 11 AM - 8 PM',
    recentlyBooked: 'Booked 2 weeks ago',
    addedDate: '2024-05-12',
    bookingsCount: 180,
    badges: ['Verified Phone', 'Identity Verified']
  },
  {
    id: '6',
    name: 'Royal Events Decorators',
    category: 'decorators',
    location: 'Kothapeta',
    rating: 4.5,
    reviews: 98,
    price: '$750+',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    portfolio: [
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1531058020387-3be344556be6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1561593366-4171ec26a836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    about: 'Grand, luxurious, and completely stress-free. Royal Events takes care of your entire venue theme start to finish.',
    package: 'Complete venue styling from $750.',
    phone: '1234567890',
    isVerified: false,
    responseTime: 'Within 3 hours',
    workingDays: 'Mon-Sat, 9 AM - 6 PM',
    recentlyBooked: 'Booked 4 days ago',
    addedDate: '2024-02-28',
    bookingsCount: 210,
    badges: ['Verified Phone']
  }
];
