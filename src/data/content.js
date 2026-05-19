export const siteConfig = {
  name: 'Isabella Moreau',
  tagline: 'Fashion Model • Brand Ambassador • Creative Muse',
  metaDescription:
    'Isabella Moreau — high fashion model, brand ambassador, and creative muse. Editorial, runway, commercial, and beauty portfolios.',
  url: 'https://isabellamoreau.com',
  author: 'Isabella Moreau',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Campaigns', href: '#campaigns' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  modelName: 'Isabella Moreau',
  subtitle: 'Fashion Model • Brand Ambassador • Creative Muse',
  ctaPrimary: { label: 'View Portfolio', href: '#portfolio' },
  ctaSecondary: { label: 'Book Now', href: '#contact' },
};

export const about = {
  image: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&q=80',
  title: 'About Isabella',
  paragraphs: [
    'With a presence that commands the runway and a versatility that transcends genres, Isabella Moreau has established herself as one of the most sought-after faces in contemporary fashion. Born in Paris and raised between Milan and New York, she brings a global sensibility to every project she touches.',
    'Her career began at the age of 17 when she was discovered in a Parisian café. Since then, she has walked for Maison Valentino, Chanel, Dior, and Versace, appeared in Vogue, Harper\'s Bazaar, and Elle, and served as the face of campaigns for Cartier, Yves Saint Laurent, and Givenchy.',
    'Beyond the lens, Isabella is a passionate advocate for sustainable fashion and emerging designers diversity in the industry. She brings not only beauty but intellect, grace, and authenticity to every collaboration.',
  ],
  stats: [
    { value: '8+', label: 'Years Experience' },
    { value: '150+', label: 'Fashion Shows' },
    { value: '45+', label: 'Brand Collaborations' },
    { value: '30+', label: 'Countries Worked In' },
  ],
};

export const portfolio = {
  title: 'Portfolio',
  subtitle: 'A curated selection of editorial, runway, and commercial work.',
  categories: ['All', 'Editorial', 'Runway', 'Commercial', 'Beauty'],
  images: [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      category: 'Editorial',
      title: 'Midnight Silhouette',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
      category: 'Runway',
      title: 'Paris Fashion Week',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1581044777550-4c0a9e32f1d4?w=600&q=80',
      category: 'Editorial',
      title: 'Gilded Dreams',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80',
      category: 'Beauty',
      title: 'Luminous',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80',
      category: 'Commercial',
      title: 'Spring Collection',
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1462804993656-fac4ff489837?w=600&q=80',
      category: 'Runway',
      title: 'Milano Moda',
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1508215442096-c8e7aab42102?w=600&q=80',
      category: 'Beauty',
      title: 'Golden Hour',
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80',
      category: 'Commercial',
      title: 'Urban Elegance',
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80',
      category: 'Editorial',
      title: 'Champagne Nights',
    },
  ],
};

export const campaigns = {
  title: 'Brands & Campaigns',
  subtitle: 'Featured collaborations with the world\'s most prestigious luxury houses.',
  brands: [
    { name: 'Chanel', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Chanel_logo.svg/200px-Chanel_logo.svg.png' },
    { name: 'Dior', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Christian_Dior_logo.svg/200px-Christian_Dior_logo.svg.png' },
    { name: 'Versace', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Versace_logo.svg/200px-Versace_logo.svg.png' },
    { name: 'Gucci', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Gucci_Logo.svg/200px-Gucci_Logo.svg.png' },
    { name: 'Cartier', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Cartier_logo.svg/200px-Cartier_logo.svg.png' },
    { name: 'Prada', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Prada_Logo.svg/200px-Prada_Logo.svg.png' },
  ],
  featured: [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1608063615781-1a8c4b0a6b3e?w=700&q=80',
      brand: 'Cartier',
      title: 'Panthère de Cartier',
      description: 'The face of the iconic Panthère collection, embodying the spirit of fearless elegance.',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=700&q=80',
      brand: 'Yves Saint Laurent',
      title: 'Black Opium',
      description: 'Campaign star for the legendary fragrance, capturing its dark, sensual allure.',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1581044777550-4c0a9e32f1d4?w=700&q=80',
      brand: 'Valentino',
      title: 'Valentino Garavani',
      description: 'Leading the Spring/Summer campaign for the Roman house\'s signature collection.',
    },
  ],
};

export const services = [
  {
    icon: '✨',
    title: 'Fashion Modeling',
    description: 'Editorial and catalog shoots for designers, magazines, and luxury brands worldwide.',
  },
  {
    icon: '👑',
    title: 'Brand Promotion',
    description: 'Exclusive ambassadorship and promotional campaigns for premium and luxury labels.',
  },
  {
    icon: '🎭',
    title: 'Runway Shows',
    description: 'Professional runway presentation for fashion weeks, private showings, and couture events.',
  },
  {
    icon: '📸',
    title: 'Commercial Shoots',
    description: 'High-end commercial photography for advertising, e-commerce, and lookbooks.',
  },
  {
    icon: '📱',
    title: 'Social Media Collaboration',
    description: 'Strategic social campaigns, sponsored content, and digital brand partnerships.',
  },
  {
    icon: '🥂',
    title: 'Luxury Events',
    description: 'Red carpet appearances, brand launch events, and exclusive VIP experiences.',
  },
];

export const testimonials = [
  {
    id: 1,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    name: 'Jean-Pierre Dubois',
    profession: 'Creative Director, Vogue Paris',
    text: 'Isabella possesses that rare quality — a magnetic presence that transforms every frame into art. Working with her is nothing short of inspiring.',
  },
  {
    id: 2,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    name: 'Elena Marchetti',
    profession: 'Casting Director, Versace',
    text: 'She commands the runway with an elegance that is both modern and timeless. A true professional who brings grace to every show.',
  },
  {
    id: 3,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    name: 'Marcus Chen',
    profession: 'Photographer, Harper\'s Bazaar',
    text: 'The camera loves Isabella, but what sets her apart is her collaborative spirit. She understands light, movement, and narrative intimately.',
  },
  {
    id: 4,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    name: 'Sophie Laurent',
    profession: 'Brand Director, Cartier',
    text: 'Our campaign with Isabella was our most successful to date. Her elegance perfectly embodies the Cartier woman.',
  },
];

export const social = {
  title: 'Follow the Journey',
  subtitle: 'Behind the scenes, editorials, and everyday elegance.',
  platforms: [
    { name: 'Instagram', handle: '@isabellamoreau', url: 'https://instagram.com', icon: 'instagram' },
    { name: 'TikTok', handle: '@isabellamoreau', url: 'https://tiktok.com', icon: 'tiktok' },
    { name: 'Pinterest', handle: 'Isabella Moreau', url: 'https://pinterest.com', icon: 'pinterest' },
  ],
  posts: [
    { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80', alt: 'Behind the scenes at Paris Fashion Week' },
    { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80', alt: 'Editorial shoot in Milan' },
    { src: 'https://images.unsplash.com/photo-1581044777550-4c0a9e32f1d4?w=300&q=80', alt: 'Golden hour campaign shoot' },
    { src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=300&q=80', alt: 'Beauty look test' },
    { src: 'https://images.unsplash.com/photo-1462804993656-fac4ff489837?w=300&q=80', alt: 'Runway moment' },
    { src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&q=80', alt: 'Commercial campaign' },
  ],
};

export const contact = {
  title: 'Get in Touch',
  subtitle: 'For bookings, collaborations, and press inquiries.',
  email: 'management@isabellamoreau.com',
  phone: '+33 1 23 45 67 89',
  location: 'Paris, France / New York, USA',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83998.94722604135!2d2.277019176367759!3d48.85883773902208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sParis%2C+France!5e0!3m2!1sen!2sus!4v1',
  socialLinks: [
    { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { name: 'TikTok', url: 'https://tiktok.com', icon: 'tiktok' },
    { name: 'Pinterest', url: 'https://pinterest.com', icon: 'pinterest' },
    { name: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
  ],
};

export const footer = {
  quickLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Campaigns', href: '#campaigns' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  copyright: `© ${new Date().getFullYear()} Isabella Moreau. All rights reserved.`,
  builtWith: 'Built with elegance',
};
