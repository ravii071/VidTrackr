'use client';

import { useAppState } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Send, Eye, Heart, MessageCircle } from 'lucide-react';
import { useMemo } from 'react';

export default function DashboardPage() {
  const { campaigns } = useAppState();

  const stats = useMemo(() => {
    const totalInfluencers = campaigns.reduce((acc, c) => acc + c.influencers.length, 0);
    const totalViews = campaigns.reduce((acc, c) => acc + c.influencers.reduce((iAcc, i) => iAcc + i.views, 0), 0);
    const totalLikes = campaigns.reduce((acc, c) => acc + c.influencers.reduce((iAcc, i) => iAcc + i.likes, 0), 0);
    const totalComments = campaigns.reduce((acc, c) => acc + c.influencers.reduce((iAcc, i) => iAcc + i.comments, 0), 0);
    return {
      totalCampaigns: campaigns.length,
      totalInfluencers,
      totalViews,
      totalLikes,
      totalComments,
    };
  }, [campaigns]);
  
  const formatNumber = (num: number) => {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's a summary of your campaigns.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCampaigns}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Influencers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalInfluencers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(stats.totalViews)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(stats.totalLikes)}</div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Comments</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(stats.totalComments)}</div>
          </CardContent>
        </Card>
      </div>

       <Card>
          <CardHeader>
            <CardTitle className="font-headline">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {campaigns.length > 0 ? (
                <ul className="space-y-2">
                    {campaigns.slice(0, 5).map(c => (
                        <li key={c.id} className="text-sm text-muted-foreground">
                            Campaign <span className="font-medium text-foreground">"{c.name}"</span> was recently updated.
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-muted-foreground">No recent activity. Create a new campaign to get started!</p>
            )}
          </CardContent>
        </Card>
    </div>
  );
}
