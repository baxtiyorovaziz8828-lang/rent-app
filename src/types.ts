export type CarCategory = 'Econom' | 'Standard' | 'Comfort' | 'Premium';

export interface Car {
  id?: string;
  name: string;
  category: CarCategory;
  pricePerDay: number;
  image: string;
  description: string;
   count: number;
  isAvailable: boolean;
}

export interface Booking {
  carId: string;
  userName: string;
  bookingDate: string;
}