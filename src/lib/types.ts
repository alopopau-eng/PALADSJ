import React from 'react';

export type ViewState = 'HOME' | 'PRIVACY' | 'SECURITY' | 'COOKIES' | 'CHAT';

export interface LinkItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  action: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}