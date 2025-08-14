"use server";

import { z } from 'zod';
import { aiRestockAlert } from '@/ai/flows/ai-restock-alert';

const formSchema = z.object({
  branchId: z.coerce.number().min(1, 'Branch ID is required.'),
  salesHistory: z.string().min(1, 'Sales history is required.'),
  predictedDemand: z.string().min(1, 'Predicted demand is required.'),
});

export async function getRestockRecommendation(
  prevState: any,
  formData: FormData
) {
  const data = Object.fromEntries(formData);
  const parsed = formSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await aiRestockAlert(parsed.data);
    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
