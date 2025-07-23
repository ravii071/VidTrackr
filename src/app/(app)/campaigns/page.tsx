'use client';

import { useState } from 'react';
import { useAppState } from '@/lib/store';
import { CampaignCard } from '@/components/campaign-card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CampaignForm } from '@/components/campaign-form';
import { PlusCircle } from 'lucide-react';

export default function CampaignsPage() {
  const { campaigns } = useAppState();
  const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground">Manage and track your influencer campaigns.</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Campaign
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline">Create a new campaign</DialogTitle>
              <DialogDescription>
                Fill in the details below to start a new campaign.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <CampaignForm onFinished={() => setCreateDialogOpen(false)} />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {campaigns.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card p-12 text-center">
            <h3 className="text-xl font-semibold tracking-tight">No campaigns yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">Get started by creating your first campaign.</p>
            <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogTrigger asChild>
                    <Button className="mt-4">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create Campaign
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                    <DialogTitle className="font-headline">Create a new campaign</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to start a new campaign.
                    </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                    <CampaignForm onFinished={() => setCreateDialogOpen(false)} />
                    </div>
                </DialogContent>
            </Dialog>
        </div>
      )}
    </div>
  );
}
