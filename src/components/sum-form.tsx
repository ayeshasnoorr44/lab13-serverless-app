"use client";

import { useFormState } from "react-dom";
import { calculateSum } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

export default function SumForm() {
  const initialState = { status: 'idle', message: '', data: null, errors: null };
  const [state, formAction] = useFormState(calculateSum, initialState);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Sum Function</CardTitle>
        <CardDescription>Calculate the sum of two numbers.</CardDescription>
      </CardHeader>
      <form action={formAction} className="flex flex-col flex-grow">
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="num1">Number 1</Label>
            <Input id="num1" name="num1" type="number" placeholder="5" defaultValue="5" required />
            {state.errors?.num1 && <p className="text-sm font-medium text-destructive">{state.errors.num1[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="num2">Number 2</Label>
            <Input id="num2" name="num2" type="number" placeholder="10" defaultValue="10" required />
            {state.errors?.num2 && <p className="text-sm font-medium text-destructive">{state.errors.num2[0]}</p>}
          </div>
        </CardContent>
        <div className="flex-grow" />
        <CardFooter className="flex flex-col items-start gap-4 pt-0">
          <SubmitButton pendingText="Calculating...">Calculate Sum</SubmitButton>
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
