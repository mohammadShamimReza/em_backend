import { z } from 'zod';

export const create_event_schema = z.object({
  body: z.object({
    title: z.string().min(1),

    description: z.string().min(1),
    category: z.string().min(1),
    date: z.string().min(1),
    location: z.string().min(1),
    total_seats: z.number().min(1),
    price: z.number().min(0),
  }),
});


export const update_event_schema = z.object({
  body: z.object({
    title: z.string().min(1).optional(),
    description: z.string().min(1).optional(),
    category: z.string().min(1).optional(),
    date: z.string().min(1).optional(),
    location: z.string().min(1).optional(),
    total_seats: z.number().min(1).optional(),
    price: z.number().min(0).optional(),
  }),
});




export type create_event_schema = z.infer<typeof create_event_schema>;
export type update_event_schema = z.infer<typeof update_event_schema>;

