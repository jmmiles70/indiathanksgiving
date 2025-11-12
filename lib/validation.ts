import { z } from 'zod'

export const DishSchema = z.object({
  category: z.enum(['APPETIZER', 'MAIN', 'SIDE', 'DESSERT'], {
    errorMap: () => ({ message: 'Please select a dish category' }),
  }),
  name: z.string().min(1, 'Dish name is required').max(100, 'Dish name must be less than 100 characters'),
})

export const RsvpSchema = z.object({
  familyName: z
    .string()
    .min(2, 'Family name must be at least 2 characters')
    .max(60, 'Family name must be less than 60 characters')
    .transform((val) => val.trim().replace(/\s+/g, ' ')),
  guests: z
    .number()
    .int('Number of guests must be a whole number')
    .min(1, 'At least 1 guest is required')
    .max(40, 'Maximum 40 guests allowed'),
  dishes: z.array(DishSchema).min(1, 'Please add at least one dish'),
  notes: z.string().optional(),
})

export const MessageSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters')
    .transform((val) => val.trim()),
  body: z
    .string()
    .min(1, 'Message is required')
    .max(500, 'Message must be less than 500 characters')
    .transform((val) => val.trim()),
})

export type RsvpInput = z.infer<typeof RsvpSchema>
export type MessageInput = z.infer<typeof MessageSchema>
