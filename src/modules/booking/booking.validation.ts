import { z } from 'zod';

export const create_booking_schema = z.object({
  body: z.object({
    event_id: z.number(),

    tickets_booked: z.number(),

  }),
});



export type create_booking_schema = z.infer<typeof create_booking_schema>;

