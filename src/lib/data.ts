import type { Campaign } from './types';

export const initialData: Campaign[] = [
  {
    id: 'campaign-1',
    name: 'Summer Splash Launch',
    startDate: '2024-06-01',
    endDate: '2024-06-30',
    influencers: [
      {
        id: 'inf-1-1',
        name: 'AlexStream',
        platform: 'YouTube',
        contentLink: 'https://youtube.com/watch?v=123',
        views: 150000,
        likes: 12000,
        comments: 800,
      },
      {
        id: 'inf-1-2',
        name: 'BellaCreates',
        platform: 'Instagram',
        contentLink: 'https://instagram.com/p/abc',
        views: 75000,
        likes: 8500,
        comments: 300,
        mediaFileName: 'bella_screenshot.png'
      },
    ],
  },
  {
    id: 'campaign-2',
    name: 'Tech Gadget Expo',
    startDate: '2024-07-10',
    endDate: '2024-08-10',
    influencers: [
      {
        id: 'inf-2-1',
        name: 'TechWithTom',
        platform: 'TikTok',
        contentLink: 'https://tiktok.com/v/xyz',
        views: 500000,
        likes: 45000,
        comments: 2500,
      },
    ],
  },
  {
    id: 'campaign-3',
    name: 'Autumn Fashion Line',
    startDate: '2024-09-01',
    endDate: '2024-09-30',
    influencers: [],
  },
];
