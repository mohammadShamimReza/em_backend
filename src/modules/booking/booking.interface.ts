export interface IBooking {
  id: string;
  event_id: string;
  attendee_id: string;
  tickets_booked: number;
  total_price: number;
  status: 'confirmed' | 'cancelled';
  created_at: Date;
  updated_at: Date;
}
