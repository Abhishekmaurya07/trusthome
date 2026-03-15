export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  beds: number | string;
  baths: number;
  sqft: number;
  trust: number;
  match?: number;
  verified: boolean;
  rareFind?: boolean;
  tags: string[];
  image: string;
}

export interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  role: 'Applicant' | 'Owner' | '';
  online?: boolean;
}

export interface Message {
  id: number;
  sender: 'me' | 'other';
  text: string;
  time: string;
  avatar?: string;
  name?: string;
}
