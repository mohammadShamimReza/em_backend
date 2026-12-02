export interface IEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  date: Date;
  location: string;
  total_seats: number;
  available_seats: number;
  price: number;
  organizer_id: string;
  created_at: Date;
  updated_at: Date;
  organizer?: {
    id: string;
    name: string;
    email: string;
  };
}