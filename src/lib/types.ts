export type Influencer = {
  id: string;
  name: string;
  platform: 'YouTube' | 'TikTok' | 'Instagram' | 'Twitter' | 'Other';
  contentLink: string;
  views: number;
  likes: number;
  comments: number;
  mediaFileName?: string;
};

export type Campaign = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  influencers: Influencer[];
};
