"use client";

import { useFormState } from "react-dom";
import { calculateTicketPrice } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

export default function TicketPriceForm() {
  const initialState = { status: 'idle', message: '', data: null, errors: null };
  const [state, formAction] = useFormState(calculateTicketPrice, initialState);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Dynamic Ticket Pricing</CardTitle>
        <CardDescription>Calculate ticket price based on demand and time.</CardDescription>
      </CardHeader>
      <form action={formAction} className="flex flex-col flex-grow">
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="basePrice">Base Price ($)</Label>
            <Input id="basePrice" name="basePrice" type="number" placeholder="100" defaultValue="100" step="0.01" required />
            {state.errors?.basePrice && <p className="text-sm font-medium text-destructive">{state.errors.basePrice[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="demand">Demand (Multiplier)</Label>
            <Input id="demand" name="demand" type="number" placeholder="1.2" defaultValue="1.2" step="0.1" required />
            {state.errors?.demand && <p className="text-sm font-medium text-destructive">{state.errors.demand[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="daysUntilEvent">Days Until Event</Label>
            <Input id="daysUntilEvent" name="daysUntilEvent" type="number" placeholder="30" defaultValue="30" step="1" required />
            {state.errors?.daysUntilEvent && <p className="text-sm font-medium text-destructive">{state.errors.daysUntilEvent[0]}</p>}
          </div>
        </CardContent>
        <div className="flex-grow" />
        <CardFooter className="flex flex-col items-start gap-4 pt-0">
          <SubmitButton pendingText="Calculating...">Calculate Ticket Price</SubmitButton>
          {state.status !== 'idle' && (
            <Alert variant={state.status === 'error' ? 'destructive' : 'default'} className="w-full">
              <Terminal className="h-4 w-4" />
              <AlertTitle>{state.status === 'error' ? 'Error' : 'Result'}</AlertTitle>
              <AlertDescription>
                <div className="break-words">{state.message}</div>
                {state.status === 'success' && state.data && (
                  <pre className="mt-2 w-full overflow-x-auto rounded-md bg-secondary p-4 font-code text-sm">
                    <code>
                      {JSON.stringify(state.data, null, 2)}
                    </code>
                  </pre>
                )}
              </AlertDescription>
            </Alert>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
