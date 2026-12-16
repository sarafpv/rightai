import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function AIIntake() {
  return (
    <Card className="rounded-2xl border-border bg-card">

      <CardHeader>
        <CardTitle className="text-xl">
          Describe your workload
        </CardTitle>

        <CardDescription>
          Tell us how your application uses AI
          in your own words.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground">
          AI-assisted input will appear here.
        </p>
      </CardContent>

    </Card>
  );
}