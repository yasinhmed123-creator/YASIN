
export interface User {
  id: string;
  name: string;
  email: string;
  city: string;
  profilePhotoUrl: string;
  role: 'user' | 'admin';
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  city: string;
  imageUrl: string;
  seller: User;
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export interface Chat {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  messages: ChatMessage[];
}

export type Filters = {
  city: string;
  category: string;
  priceMin: number;
  priceMax: number;
  searchQuery: string;
};
