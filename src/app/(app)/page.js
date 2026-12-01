"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { orientationLabel, spaceLabel } from "@/lib/labels";
import Flori from "@/components/flori/Flori";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function ProjectCard({ project }) {
  return (
    <Link href={`/progetti/${project.id}`} className="block">
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="flex flex-col gap-2">
          <h2 className="text-lg">{project.name}</h2>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{spaceLabel(project.space_type)}</Badge>
            {project.orientation && (
              <Badge variant="secondary">
                {orientationLabel(project.orientation)}
              </Badge>
            )}
            {project.area_m2 && (
              <Badge variant="secondary">{Number(project.area_m2)} m²</Badge>
            )}
            {project.has_pets && <Badge variant="secondary">Con animali</Badge>}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function HomePage() {
  const [projects, setProjects] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    api("/projects")
      .then((data) => {
        if (!cancelled) setProjects(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Qualcosa è andato storto");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <p role="alert" className="py-10 text-center text-destructive">
        {error}
      </p>
    );
  }

  if (projects === null) {
    return (
      <p className="py-10 text-center text-muted-foreground">
        Carico i tuoi progetti...
      </p>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <Flori size={120} />
        <h1 className="text-2xl">Iniziamo dal tuo spazio</h1>
        <p className="text-muted-foreground">
          Raccontami il tuo balcone, terrazzo, giardino o una stanza di casa:
          ti dirò quali piante ci stanno bene.
        </p>
        <Button asChild>
          <Link href="/progetti/nuovo">Crea il primo progetto</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 py-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl">I tuoi progetti</h1>
        <Button asChild>
          <Link href="/progetti/nuovo">Nuovo progetto</Link>
        </Button>
      </div>
      <div className="flex flex-col gap-3">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}