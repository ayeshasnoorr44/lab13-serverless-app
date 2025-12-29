'use server';

import { z } from 'zod';

// Define state types
type TicketPriceState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  data?: {
    basePrice: number;
    demand: number;
    daysUntilEvent: number;
    finalPrice: number;
    priceIncrease: number;
  } | null;
  errors?: {
    basePrice?: string[];
    demand?: string[];
    daysUntilEvent?: string[];
  } | null;
};

// Zod schema for ticket price form
const ticketPriceSchema = z.object({
  basePrice: z.coerce.number({ invalid_type_error: 'Must be a number.' }).positive({ message: 'Must be positive.' }),
  demand: z.coerce.number({ invalid_type_error: 'Must be a number.' }).positive({ message: 'Must be positive.' }),
  daysUntilEvent: z.coerce.number({ invalid_type_error: 'Must be a number.' }).int({ message: 'Must be an integer.' }).nonnegative({ message: 'Cannot be negative.' }),
});

export async function calculateTicketPrice(
  prevState: TicketPriceState,
  formData: FormData
): Promise<TicketPriceState> {
  // Validate form data
  const validatedFields = ticketPriceSchema.safeParse({
    basePrice: formData.get('basePrice'),
    demand: formData.get('demand'),
    daysUntilEvent: formData.get('daysUntilEvent'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'Invalid input. Please correct the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { basePrice, demand, daysUntilEvent } = validatedFields.data;

  // Paste your DigitalOcean serverless function URL here
  const functionUrl = 'https://faas-blr1-8177d592.doserverless.co/api/v1/web/fn-309fbb7d-40f1-4e5d-9ed1-c4a1d3e01da4/default/dynamic-ticket-pricing';

  try {
    const response = await fetch(functionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ basePrice, demand, daysUntilEvent }),
    });

    if (!response.ok) {
        const errorText = await response.text().catch(() => "Could not read error response.");
        return { status: 'error', message: `API Error: ${response.statusText} - ${errorText}` };
    }

    const result = await response.json();

    return {
      status: 'success',
      message: 'Calculation successful!',
      data: result,
    };
  } catch (error) {
    if (error instanceof Error) {
        // Network errors or other fetch-related issues
        if (error.cause) {
            const nodeError = error.cause as NodeJS.ErrnoException;
            if (nodeError.code === 'ENOTFOUND') {
                return { status: 'error', message: `Network Error: Cannot resolve hostname. Check your connection or the function URL.` };
            }
        }
        return { status: 'error', message: `Request Failed: ${error.message}` };
    }
    return {
      status: 'error',
      message: 'An unknown error occurred.',
    };
  }
}

// Define state types for sum function
type SumState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  data?: {
    sum: number;
  } | null;
  errors?: {
    num1?: string[];
    num2?:string[];
  } | null;
};

// Zod schema for sum form
const sumSchema = z.object({
    num1: z.coerce.number({ invalid_type_error: 'Must be a number.' }),
    num2: z.coerce.number({ invalid_type_error: 'Must be a number.' }),
});

export async function calculateSum(
  prevState: SumState,
  formData: FormData
): Promise<SumState> {
    // Validate form data
    const validatedFields = sumSchema.safeParse({
        num1: formData.get('num1'),
        num2: formData.get('num2'),
    });

    if (!validatedFields.success) {
        return {
        status: 'error',
        message: 'Invalid input. Please correct the errors below.',
        errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const { num1, num2 } = validatedFields.data;
    
    // Paste your DigitalOcean serverless function URL here
    const functionUrl = 'https://faas-blr1-8177d592.doserverless.co/api/v1/web/fn-5955f625-a929-42e7-a44c-93100c093668/default/sum-function';

    try {
        const response = await fetch(functionUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ num1, num2 }),
        });

        if (!response.ok) {
            const errorText = await response.text().catch(() => "Could not read error response.");
            return { status: 'error', message: `API Error: ${response.statusText} - ${errorText}` };
        }

        const result = await response.json();
        
        return {
            status: 'success',
            message: 'Calculation successful!',
            data: result,
        };
    } catch (error) {
        if (error instanceof Error) {
            // Network errors or other fetch-related issues
            if (error.cause) {
                const nodeError = error.cause as NodeJS.ErrnoException;
                if (nodeError.code === 'ENOTFOUND') {
                    return { status: 'error', message: `Network Error: Cannot resolve hostname. Check your connection or the function URL.` };
                }
            }
            return { status: 'error', message: `Request Failed: ${error.message}` };
        }
        return {
            status: 'error',
            message: 'An unknown error occurred.',
        };
    }
}
