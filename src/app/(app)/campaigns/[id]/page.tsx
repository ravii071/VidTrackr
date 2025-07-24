'use client';

import { useAppState } from '@/lib/store';
import { notFound, useParams } from 'next/navigation';
import { InfluencerTable } from '@/components/influencer-table';
import { format } from 'date-fns';
import { Calendar } from 'lucide-react';
import { useMemo } from 'react';

export default function CampaignDetailPage() {
  const { campaigns } = useAppState();
  const params = useParams();
  const campaignId = params.id as string;

  const campaign = useMemo(() => {
    return campaigns.find((c) => c.id === campaignId)
  }, [campaigns, campaignId]);


  if (!campaign) {
    // This can briefly happen on the client while state is loading.
    // A better implementation would be a loading skeleton.
    return null;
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
