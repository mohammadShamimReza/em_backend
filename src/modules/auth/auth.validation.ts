import { z } from 'zod';

export const longin_schema = z.object({
  body: z.object({
    email: z
      .string()
      .trim()
      .min(1, 'Email is required')
      .email('Please enter a valid email address'),
    password: z.string(),
  }),
});


export const sign_up_schema = z.object({
  body: z.object({
    name: z.string(),
    email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
    password: z.string(),
    role: z.enum(["attendee", "organizer"]).default("attendee"),
  }),
});




export type longin_schema = z.infer<typeof longin_schema>;
export type sign_up_schema = z.infer<typeof sign_up_schema>;

