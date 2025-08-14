"use client";

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getRestockRecommendation } from './actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Loader2 } from 'lucide-react';

const sampleSalesHistory = JSON.stringify(
  [
    { productId: 1, date: '2023-10-01', quantity: 10 },
    { productId: 2, date: '2023-10-01', quantity: 25 },
    { productId: 1, date: '2023-11-01', quantity: 12 },
    { productId: 2, date: '2023-11-01', quantity: 30 },
  ],
  null,
  2
);

const samplePredictedDemand = JSON.stringify(
  [
    { productId: 1, predicted_quantity: 15 },
    { productId: 2, predicted_quantity: 40 },
  ],
  null,
  2
);

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Lightbulb className="mr-2 h-4 w-4" />
      )}
      Generate Recommendation
    </Button>
  );
}

export function RestockAlertForm() {
  const [state, formAction] = useActionState(getRestockRecommendation, null);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>AI Restock Alert</CardTitle>
          <CardDescription>
            Provide branch data to get an AI-powered restock recommendation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div>
              <Label htmlFor="branchId">Branch ID</Label>
              <Input
                id="branchId"
                name="branchId"
                type="number"
                placeholder="e.g., 1"
                required
                defaultValue="1"
              />
            </div>
            <div>
              <Label htmlFor="salesHistory">Sales History (JSON)</Label>
              <Textarea
                id="salesHistory"
                name="salesHistory"
                rows={8}
                placeholder="Enter sales history as JSON array"
                defaultValue={sampleSalesHistory}
                required
              />
            </div>
            <div>
              <Label htmlFor="predictedDemand">Predicted Demand (JSON)</Label>
              <Textarea
                id="predictedDemand"
                name="predictedDemand"
                rows={8}
                placeholder="Enter predicted demand as JSON array"
                defaultValue={samplePredictedDemand}
                required
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      <div className="flex items-start justify-center">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Recommendation Result</CardTitle>
            <CardDescription>
              The AI's suggestion will appear here after generation.
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[200px]">
            {state?.success ? (
              <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>AI Recommendation</AlertTitle>
                <AlertDescription className="prose-sm max-w-none dark:prose-invert">
                  {state.data?.restockRecommendation}
                </AlertDescription>
              </Alert>
            ) : state?.error ? (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  {typeof state.error === 'string'
                    ? state.error
                    : 'Please check the format of your JSON inputs and try again.'}
                </AlertDescription>
              </Alert>
            ) : (
              <div className="pt-10 text-center text-muted-foreground">
                Awaiting input to generate recommendation...
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
