import { z } from 'zod';

export const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  company: z.string().optional(),
  country: z.string().min(1, 'Selecciona un país'),
  cardNumber: z.string().min(16, 'Número de tarjeta inválido'),
  cardExpiry: z.string().min(4, 'Fecha requerida'),
  paymentMethod: z.enum(['card', 'paypal', 'crypto']).default('card'),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
