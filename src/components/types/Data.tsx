import type { Category, Slide, Template } from ".";


export const categories: Category[] = [
    { id: 'wedding', name: 'Wedding', icon: '💒', color: 'from-pink-500 to-rose-500', count: 45 },
    { id: 'birthday', name: 'Birthday', icon: '🎂', color: 'from-purple-500 to-indigo-500', count: 32 },
    { id: 'anniversary', name: 'Anniversary', icon: '💕', color: 'from-red-500 to-pink-500', count: 28 },
    { id: 'party', name: 'Party', icon: '🎉', color: 'from-yellow-500 to-orange-500', count: 41 },
    { id: 'babyshower', name: 'Baby Shower', icon: '👶', color: 'from-blue-400 to-cyan-400', count: 24 },
    { id: 'engagement', name: 'Engagement', icon: '💍', color: 'from-emerald-500 to-teal-500', count: 19 },
    { id: 'corporate', name: 'Corporate', icon: '🏢', color: 'from-slate-500 to-gray-600', count: 15 },
    { id: 'haldi', name: 'Haldi', icon: '🌼', color: 'from-yellow-400 to-amber-500', count: 22 },
];

export const templates: Template[] = [
    { id: 1, name: 'Royal Elegance', category: 'wedding', duration: '60s', thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400', premium: true },
    { id: 2, name: 'Golden Dreams', category: 'wedding', duration: '45s', thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400', premium: false },
    { id: 3, name: 'Floral Paradise', category: 'wedding', duration: '30s', thumbnail: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400', premium: true },
    { id: 4, name: 'Modern Love', category: 'wedding', duration: '60s', thumbnail: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=400', premium: false },
    { id: 5, name: 'Celebration Vibes', category: 'birthday', duration: '30s', thumbnail: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400', premium: false },
    { id: 6, name: 'Party Night', category: 'party', duration: '45s', thumbnail: 'https://images.unsplash.com/photo-1496843916299-590492c751f4?w=400', premium: true },
    { id: 7, name: 'Baby Joy', category: 'babyshower', duration: '30s', thumbnail: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400', premium: false },
    { id: 8, name: 'Corporate Excellence', category: 'corporate', duration: '60s', thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400', premium: true },
];

export const createDefaultSlides = (_templateId: number): Slide[] => [
    { id: 'slide-1', type: 'intro', title: 'Save the Date', fields: { headline: 'You Are Invited', subtext: 'Join us for a celebration' }, order: 0 },
    { id: 'slide-2', type: 'names', title: 'The Couple', fields: { name1: 'Priya', name2: 'Rahul', quote: 'Two souls, one heart' }, order: 1 },
    { id: 'slide-3', type: 'event', title: 'Haldi Ceremony', fields: { date: '15th December 2024', time: '10:00 AM', venue: 'Royal Garden, Mumbai' }, order: 2 },
    { id: 'slide-4', type: 'event', title: 'Mehendi Night', fields: { date: '16th December 2024', time: '6:00 PM', venue: 'Sunset Terrace, Mumbai' }, order: 3 },
    { id: 'slide-5', type: 'event', title: 'Sangeet Party', fields: { date: '17th December 2024', time: '7:00 PM', venue: 'Grand Ballroom, Taj Hotel' }, order: 4 },
    { id: 'slide-6', type: 'event', title: 'Wedding Ceremony', fields: { date: '18th December 2024', time: '11:00 AM', venue: 'Temple Gardens, Mumbai' }, order: 5 },
    { id: 'slide-7', type: 'event', title: 'Reception', fields: { date: '18th December 2024', time: '7:00 PM', venue: 'Crystal Hall, Mumbai' }, order: 6 },
    { id: 'slide-8', type: 'closing', title: 'We Await Your Presence', fields: { message: 'Your presence will make our day special', contact: '+91 98765 43210' }, order: 7 },
];
