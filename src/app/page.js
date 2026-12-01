import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 p-4">
      <h1 className="text-3xl font-semibold">GreenPlan</h1>
      <p className="text-muted-foreground">Prova dei colori e dei font.</p>

      <Card>
        <CardHeader>
          <CardTitle>Pippo</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Badge>Compatibilità elevata</Badge>
          <Input placeholder="Dai un nome alla pianta" />
          <Button>Annaffiata oggi</Button>
        </CardContent>
      </Card>

      <div className="rounded-2xl bg-flori-soft p-4 font-bold text-flori-ink">
        Ho sete! Tocca la terra prima di annaffiare.
      </div>
    </main>
  );
}