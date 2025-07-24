'use client';

import type { ReactNode } from 'react';
import React, { createContext, useContext, useEffect, useReducer } from 'react';
import type { Campaign, Influencer } from './types';
import { initialData } from './data';
import { useAuth } from './auth';

type State = {
  campaigns: Campaign[];
};

type Action =
  | { type: 'ADD_CAMPAIGN'; payload: Campaign }
  | { type: 'UPDATE_CAMPAIGN'; payload: Campaign }
  | { type: 'DELETE_CAMPAIGN'; payload: { campaignId: string } }
  | { type: 'ADD_INFLUENCER'; payload: { campaignId: string; influencer: Influencer } }
  | { type: 'UPDATE_INFLUENCER'; payload: { campaignId: string; influencer: Influencer } }
  | { type: 'DELETE_INFLUENCER'; payload: { campaignId: string; influencerId: string } }
  | { type: 'SET_STATE'; payload: State };

const AppStateContext = createContext<State | undefined>(undefined);
const AppDispatchContext = createContext<React.Dispatch<Action> | undefined>(undefined);

const appReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_CAMPAIGN':
      return { ...state, campaigns: [...state.campaigns, action.payload] };
    case 'UPDATE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.map((c) => (c.id === action.payload.id ? action.payload : c)),
      };
    case 'DELETE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.filter((c) => c.id !== action.payload.campaignId),
      };
    case 'ADD_INFLUENCER': {
      const campaign = state.campaigns.find((c) => c.id === action.payload.campaignId);
      if (!campaign) return state;
      const updatedCampaign = {
        ...campaign,
        influencers: [...campaign.influencers, action.payload.influencer],
      };
      return {
        ...state,
        campaigns: state.campaigns.map((c) => (c.id === action.payload.campaignId ? updatedCampaign : c)),
      };
    }
    case 'UPDATE_INFLUENCER': {
      const campaign = state.campaigns.find((c) => c.id === action.payload.campaignId);
      if (!campaign) return state;
      const updatedCampaign = {
        ...campaign,
        influencers: campaign.influencers.map((i) => (i.id === action.payload.influencer.id ? action.payload.influencer : i)),
      };
      return {
        ...state,
        campaigns: state.campaigns.map((c) => (c.id === action.payload.campaignId ? updatedCampaign : c)),
      };
    }
    case 'DELETE_INFLUENCER': {
      const campaign = state.campaigns.find((c) => c.id === action.payload.campaignId);
      if (!campaign) return state;
      const updatedCampaign = {
        ...campaign,
        influencers: campaign.influencers.filter((i) => i.id !== action.payload.influencerId),
      };
      return {
        ...state,
        campaigns: state.campaigns.map((c) => (c.id === action.payload.campaignId ? updatedCampaign : c)),
      };
    }
    case 'SET_STATE':
        return action.payload;
    default:
      return state;
  }
};

const getLocalStorageKey = (userId: string) => `vidtrackr_lite_data_${userId}`;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(appReducer, { campaigns: [] });
  const [isLoaded, setIsLoaded] = React.useState(false);

  useEffect(() => {
    if (!user) return;
    
    const LOCAL_STORAGE_KEY = getLocalStorageKey(user.uid);

    try {
      const storedState = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedState) {
        dispatch({ type: 'SET_STATE', payload: JSON.parse(storedState) });
      } else {
        // Load initial mock data if nothing is in local storage for this user
        dispatch({ type: 'SET_STATE', payload: { campaigns: initialData } });
      }
    } catch (error) {
      console.error('Failed to load state from localStorage', error);
      dispatch({ type: 'SET_STATE', payload: { campaigns: initialData } });
    } finally {
        setIsLoaded(true);
    }
  }, [user]);

  useEffect(() => {
    if (!user || !isLoaded) return;
    
    const LOCAL_STORAGE_KEY = getLocalStorageKey(user.uid);
    try {
        if(state.campaigns.length > 0) {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
        }
    } catch (error) {
      console.error('Failed to save state to localStorage', error);
    }
  }, [state, user, isLoaded]);

  if (!isLoaded) {
      return null;
  }
  
  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>{children}</AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context;
};

export const useAppDispatch = () => {
  const context = useContext(AppDispatchContext);
  if (context === undefined) {
    throw new Error('useAppDispatch must be used within an AppProvider');
  }
  return context;
};
