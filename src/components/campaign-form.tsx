'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import type { Campaign } from '@/lib/types';
import { useAppDispatch } from '@/lib/store';

const formSchema = z.object({
  name: z.string().min(3, 'Campaign name must be at least 3 characters.'),
  startDate: z.date({ required_error: 'A start date is required.' }),
  endDate: z.date({ required_error: 'An end date is required.' }),
});

type CampaignFormValues = z.infer<typeof formSchema>;

interface CampaignFormProps {
  campaign?: Campaign;
  onFinished: () => void;
}

export function CampaignForm({ campaign, onFinished }: CampaignFormProps) {
  const dispatch = useAppDispatch();

  const form = useForm<CampaignFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: campaign?.name || '',
      startDate: campaign ? new Date(campaign.startDate) : undefined,
      endDate: campaign ? new Date(campaign.endDate) : undefined,
    },
  });

  function onSubmit(values: CampaignFormValues) {
    if (campaign) {
      dispatch({
        type: 'UPDATE_CAMPAIGN',
        payload: {
          ...campaign,
          name: values.name,
          startDate: values.startDate.toISOString().split('T')[0],
          endDate: values.endDate.toISOString().split('T')[0],
        },
      });
    } else {
      dispatch({
        type: 'ADD_CAMPAIGN',
        payload: {
          id: `campaign-${Date.now()}`,
          name: values.name,
          startDate: values.startDate.toISOString().split('T')[0],
          endDate: values.endDate.toISOString().split('T')[0],
          influencers: [],
        },
      });
    }
    onFinished();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Campaign Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Summer Product Launch" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
            control={form.control}
            name="startDate"
            render={({ field }) => (
                <FormItem className="flex flex-col">
                <FormLabel>Start Date</FormLabel>
                <Popover>
                    <PopoverTrigger asChild>
                    <FormControl>
                        <Button
                        variant={'outline'}
                        className={cn('pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                        >
                        {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                    </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                    </PopoverContent>
                </Popover>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="endDate"
            render={({ field }) => (
                <FormItem className="flex flex-col">
                <FormLabel>End Date</FormLabel>
                <Popover>
                    <PopoverTrigger asChild>
                    <FormControl>
                        <Button
                        variant={'outline'}
                        className={cn('pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                        >
                        {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                    </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                    </PopoverContent>
                </Popover>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <Button type="submit">{campaign ? 'Save Changes' : 'Create Campaign'}</Button>
      </form>
    </Form>
  );
}
