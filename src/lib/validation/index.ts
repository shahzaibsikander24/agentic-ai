import { z } from "zod";
import { ValidationError } from "@/lib/errors";

export const paymentMethodSchema = z.enum([
  "card_on_delivery",
  "cash_on_delivery",
  "wallet",
]);

export const orderStatusSchema = z.enum([
  "pending",
  "preparing",
  "out_for_delivery",
  "delivered",
]);

export const registrationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(12).max(128),
  displayName: z.string().min(1).max(80),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const profileSchema = z.object({
  displayName: z.string().min(1).max(80),
});

export const addressSchema = z.object({
  label: z.string().min(1).max(40),
  line1: z.string().min(1).max(160),
  line2: z.string().max(160).optional(),
  city: z.string().min(1).max(80),
  postalCode: z.string().min(1).max(20),
  country: z.string().length(2),
  isDefault: z.boolean().optional(),
});

export const cartAddSchema = z.object({
  foodItemId: z.string().min(1),
  quantity: z.number().int().min(1).max(50),
});

export const cartUpdateSchema = z.object({
  quantity: z.number().int().min(1).max(50),
});

export const orderSchema = z.object({
  addressId: z.string().min(1),
  paymentMethod: paymentMethodSchema,
});

export const statusSchema = z.object({
  toStatus: orderStatusSchema,
});

export const restaurantSchema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().max(500).optional(),
});

export const categorySchema = z.object({
  restaurantId: z.string().min(1),
  name: z.string().min(1).max(80),
});

export const foodItemSchema = z.object({
  restaurantId: z.string().min(1),
  categoryId: z.string().min(1),
  name: z.string().min(1).max(120),
  description: z.string().max(500).optional(),
  priceMinorUnits: z.number().int().positive(),
  available: z.boolean().optional(),
});

export const foodItemUpdateSchema = foodItemSchema.partial().omit({
  restaurantId: true,
});

export function parseOrThrow<T extends z.ZodTypeAny>(
  schema: T,
  value: unknown,
): z.infer<T> {
  const result = schema.safeParse(value);
  if (!result.success) {
    const issue = result.error.issues[0];
    throw new ValidationError(issue?.message ?? "Invalid input");
  }
  return result.data;
}
