'use client';

import type { ChangeEvent } from 'react';
import React, { useState, useRef } from 'react';
import type { Campaign, Influencer } from '@/lib/types';
import { useAppDispatch } from '@/lib/store';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Trash2, PlusCircle, Download, Sparkles, Loader2 } from 'lucide-react';
import { campaignPerformanceSummary } from '@/ai/flows/campaign-performance-summary';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useToast } from '@/hooks/use-toast';

interface InfluencerTableProps {
  campaign: Campaign;
}

type EditableCell = {
  influencerId: string;
  field: keyof Influencer;
} | null;

export function InfluencerTable({ campaign }: InfluencerTableProps) {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const [editingCell, setEditingCell] = useState<EditableCell>(null);
  const [aiSummary, setAiSummary] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const fileInputRef = useRef<Record<string, HTMLInputElement | null>>({});

  const handleUpdate = (influencerId: string, field: keyof Influencer, value: any) => {
    const influencer = campaign.influencers.find((i) => i.id === influencerId);
    if (influencer) {
      const updatedValue = ['views', 'likes', 'comments'].includes(field) ? Number(value) : value;
      dispatch({
        type: 'UPDATE_INFLUENCER',
        payload: { campaignId: campaign.id, influencer: { ...influencer, [field]: updatedValue } },
      });
    }
  };
  
  const handleInputBlur = () => {
    setEditingCell(null);
  };
  
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>, influencerId: string, field: keyof Influencer) => {
     handleUpdate(influencerId, field, e.target.value);
  }

  const handleSelectChange = (value: string, influencerId: string, field: keyof Influencer) => {
    handleUpdate(influencerId, field, value);
  };
  
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, influencerId: string) => {
    if (e.target.files && e.target.files[0]) {
      handleUpdate(influencerId, 'mediaFileName', e.target.files[0].name);
       toast({ title: "Media Uploaded", description: `"${e.target.files[0].name}" has been linked.` });
    }
  };

  const addInfluencer = () => {
    dispatch({
      type: 'ADD_INFLUENCER',
      payload: {
        campaignId: campaign.id,
        influencer: {
          id: `inf-${campaign.id}-${Date.now()}`,
          name: 'New Influencer',
          platform: 'Other',
          contentLink: '',
          views: 0,
          likes: 0,
          comments: 0,
        },
      },
    });
  };

  const deleteInfluencer = (influencerId: string) => {
    dispatch({
      type: 'DELETE_INFLUENCER',
      payload: {
        campaignId: campaign.id,
        influencerId,
      },
    });
  };

  const generateAiSummary = async () => {
    setIsAiLoading(true);
    setAiSummary('');
    try {
      const result = await campaignPerformanceSummary({
        campaignName: campaign.name,
        startDate: campaign.startDate,
        endDate: campaign.endDate,
        campaignGoals: "Maximize views and engagement.",
        influencers: campaign.influencers.map(i => ({
            platform: i.platform,
            contentLink: i.contentLink,
            views: i.views,
            likes: i.likes,
            comments: i.comments
        }))
      });
      setAiSummary(result.summary);
    } catch (error) {
      console.error('AI Summary failed:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate AI summary. Please try again.",
      })
    } finally {
      setIsAiLoading(false);
    }
  }

  const exportToCsv = () => {
    const headers = ['Influencer', 'Platform', 'Content Link', 'Views', 'Likes', 'Comments', 'Media File'];
    const rows = campaign.influencers.map(i => 
      [i.name, i.platform, i.contentLink, i.views, i.likes, i.comments, i.mediaFileName || ''].join(',')
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${campaign.name.replace(/\s+/g, '_')}_data.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderCell = (influencer: Influencer, field: keyof Influencer) => {
    const isEditing = editingCell?.influencerId === influencer.id && editingCell?.field === field;
    if (isEditing) {
      return (
        <Input
          type={['views', 'likes', 'comments'].includes(field) ? 'number' : 'text'}
          defaultValue={influencer[field] as string | number}
          onChange={(e) => handleInputChange(e, influencer.id, field)}
          onBlur={handleInputBlur}
          autoFocus
          className="h-8"
        />
      );
    }
    return (
      <div onClick={() => setEditingCell({ influencerId: influencer.id, field })} className="min-h-[2rem] flex items-center p-2 -m-2 rounded-md hover:bg-muted/50 cursor-pointer">
        {influencer[field]?.toLocaleString() || <span className="text-muted-foreground/50">...</span>}
      </div>
    );
  };

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline text-lg">Influencer Performance</CardTitle>
                    <CardDescription>Add, edit, and track influencer data below.</CardDescription>
                </div>
                 <div className="flex gap-2">
                    <Button variant="outline" onClick={exportToCsv} disabled={campaign.influencers.length === 0}><Download className="mr-2 h-4 w-4" />Export CSV</Button>
                    <Button onClick={generateAiSummary} disabled={campaign.influencers.length === 0 || isAiLoading}>
                        {isAiLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Smart Summary
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-lg border">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[200px]">Influencer</TableHead>
                        <TableHead className="w-[150px]">Platform</TableHead>
                        <TableHead>Content Link</TableHead>
                        <TableHead className="w-[100px] text-right">Views</TableHead>
                        <TableHead className="w-[100px] text-right">Likes</TableHead>
                        <TableHead className="w-[100px] text-right">Comments</TableHead>
                        <TableHead className="w-[150px]">Media</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {campaign.influencers.map((influencer) => (
                        <TableRow key={influencer.id}>
                            <TableCell>{renderCell(influencer, 'name')}</TableCell>
                            <TableCell>
                            <Select
                                value={influencer.platform}
                                onValueChange={(value) => handleSelectChange(value, influencer.id, 'platform')}
                            >
                                <SelectTrigger className="h-8"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="YouTube">YouTube</SelectItem>
                                    <SelectItem value="TikTok">TikTok</SelectItem>
                                    <SelectItem value="Instagram">Instagram</SelectItem>
                                    <SelectItem value="Twitter">Twitter</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            </TableCell>
                            <TableCell>{renderCell(influencer, 'contentLink')}</TableCell>
                            <TableCell className="text-right">{renderCell(influencer, 'views')}</TableCell>
                            <TableCell className="text-right">{renderCell(influencer, 'likes')}</TableCell>
                            <TableCell className="text-right">{renderCell(influencer, 'comments')}</TableCell>
                            <TableCell>
                            <input
                                type="file"
                                ref={(el) => (fileInputRef.current[influencer.id] = el)}
                                className="hidden"
                                onChange={(e) => handleFileChange(e, influencer.id)}
                            />
                            <Button variant="outline" size="sm" onClick={() => fileInputRef.current[influencer.id]?.click()}>
                                <Upload className="mr-2 h-4 w-4"/>
                                {influencer.mediaFileName ? <span className="truncate max-w-[80px]">{influencer.mediaFileName}</span> : 'Upload'}
                            </Button>
                            </TableCell>
                            <TableCell>
                                <Button variant="ghost" size="icon" onClick={() => deleteInfluencer(influencer.id)}>
                                    <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                                </Button>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </div>
                <Button variant="link" onClick={addInfluencer} className="mt-4 px-0">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Influencer
                </Button>
            </CardContent>
        </Card>

        {(isAiLoading || aiSummary) && (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg flex items-center gap-2"><Sparkles className="text-accent" /> AI Summary</CardTitle>
                    <CardDescription>A generative summary of your campaign's performance.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isAiLoading && <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Analyzing data...</div>}
                    {aiSummary && <p className="text-sm whitespace-pre-wrap">{aiSummary}</p>}
                </CardContent>
            </Card>
        )}
    </div>
  );
}
