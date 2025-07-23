'use client';

import { useAppState } from '@/lib/store';
import { notFound } from 'next/navigation';
import { InfluencerTable } from '@/components/influencer-table';
import { format } from 'date-fns';
import { Calendar } from 'lucide-react';

export default function CampaignDetailPage({ params }: { params: { id: string } }) {
  const { campaigns } = useAppState();
  const campaign = campaigns.find((c) => c.id === params.id);

  if (!campaign) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">{campaign.name}</h1>
        <p className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>
            {format(new Date(campaign.startDate), 'MMMM d, yyyy')} - {format(new Date(campaign.endDate), 'MMMM d, yyyy')}
          </span>
        </p>
      </div>

      <InfluencerTable campaign={campaign} />
    </div>
  );
}
