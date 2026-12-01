"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import {
  COMPAT,
  LIGHT_NEEDS,
  REASON_ICONS,
  TOXICITY,
  WATER_NEED,
  WIND_TOLERANCE,
  archetypeLabel,
} from "@/lib/plants";
import Flori from "@/components/flori/Flori";
import AddToProject from "@/components/plants/AddToProject";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ArchetypeIcon from "@/components/plants/ArchetypeIcon";

function Section({ title, children }) {
  if (!children) return null;
  return (
    <Card>
      <CardContent className="flex flex-col gap-2 text-left">
        <h2 className="text-lg">{title}</h2>
        {children}
      </CardContent>
    </Card>
  );
}

function Line({ label, value }) {
  if (!value) return null;
  return (
    <p>
      <span className="font-semibold">{label}: </span>
      {value}
    </p>
  );
}

export default function SchedaPiantaPage() {
  const { id, plantId } = useParams();
  const [plant, setPlant] = useState(null);
  const [compat, setCompat] = useState(null);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      api(`/plants/${plantId}?project_id=${id}`),
      api(`/projects/${id}/compatibility/${plantId}`),
    ])
      .then(([p, c]) => {
        if (cancelled) return;
        setPlant(p);
        setCompat(c.compatibility ?? c);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 404) setNotFound(true);
        else setError(err.message || "Qualcosa è andato storto");
      });
    return () => {
      cancelled = true;
    };
  }, [id, plantId]);

  const back = (
    <Link
      href={`/progetti/${id}/piante`}
      className="text-sm text-muted-foreground hover:underline"
    >
      ← Torna alla ricerca
    </Link>
  );

  if (notFound) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <Flori size={100} mood="ignored" />
        <h1 className="text-2xl">Non trovo questa pianta</h1>
        <Button asChild>
          <Link href={`/progetti/${id}/piante`}>Torna alla ricerca</Link>
        </Button>
      </div>
    );
  }

  if (error) {
    return (
      <p role="alert" className="py-10 text-center text-destructive">
        {error}
      </p>
    );
  }

  if (!plant || !compat) {
    return <p className="py-10 text-center text-muted-foreground">Carico...</p>;
  }

  const level = COMPAT[compat.level];
  const care = plant.care_data ?? {};
  const tox = plant.toxicity ?? {};
  const sources = (tox.source ?? "")
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.startsWith("http"));
  const lights = (plant.light_needs ?? []).map((l) => LIGHT_NEEDS[l] ?? l);
  const issues = care.common_issues ?? [];

  return (
    <div className="flex flex-col gap-4 py-6">
      {back}

      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <ArchetypeIcon archetype={plant.archetype} size={56} className="shrink-0" />
            <h1 className="text-2xl">{plant.common_name}</h1>
          </div>
          <Badge variant="secondary">{archetypeLabel(plant.archetype)}</Badge>
        </div>
        {plant.scientific_name && (
          <p className="italic text-muted-foreground">{plant.scientific_name}</p>
        )}
        {!plant.verified && (
          <p className="text-sm text-muted-foreground">
            Luce, acqua e temperature sono indicazioni di massima.
          </p>
        )}
      </div>

      <Card>
        <CardContent className="flex flex-col gap-3 text-left">
          {level && (
            <span
              className={`w-fit rounded-full px-3 py-1 font-semibold ${level.className}`}
            >
              {level.label} con questo spazio
            </span>
          )}
          {(compat.reasons ?? []).length > 0 && (
            <ul className="flex flex-col gap-1">
              {compat.reasons.map((r, i) => (
                <li key={i}>
                  {REASON_ICONS[r.severity] ?? "•"} {r.message}
                </li>
              ))}
            </ul>
          )}
          {(compat.warnings ?? []).map((w, i) => (
            <p key={i} className="font-semibold text-destructive">
              ⚠ {w.message}
            </p>
          ))}
          {compat.disclaimer && (
            <p className="text-xs text-muted-foreground">{compat.disclaimer}</p>
          )}
        </CardContent>
      </Card>

      <AddToProject projectId={id} plantId={plantId} />

      <Section title="Luce e clima">
        <>
          <Line label="Luce" value={lights.join(" · ")} />
          <Line label="Vento" value={WIND_TOLERANCE[plant.wind_tolerance]} />
          <Line
            label="Temperatura minima"
            value={
              plant.min_temp_c !== null && plant.min_temp_c !== undefined
                ? `${Number(plant.min_temp_c)} °C`
                : null
            }
          />
        </>
      </Section>

      <Section title="Acqua">
        <>
          <Line label="Fabbisogno" value={WATER_NEED[plant.water_need]} />
          <p>{care.watering_guide}</p>
        </>
      </Section>

      {(care.soil || care.fertilizing || care.repotting) && (
        <Section title="Cura">
          <>
            <Line label="Terreno" value={care.soil} />
            <Line label="Concimazione" value={care.fertilizing} />
            <Line label="Rinvaso" value={care.repotting} />
          </>
        </Section>
      )}

      <Section title="Tossicità">
        <>
          {tox.pets !== undefined && (
            <Line label="Per cani e gatti" value={TOXICITY[tox.pets]} />
          )}
          <Line label="Per le persone" value={TOXICITY[tox.humans]} />
          <p className="text-xs text-muted-foreground">
            {plant.verified
              ? "Tossicità per gli animali verificata su ASPCA."
              : "Tossicità per gli animali non ancora verificata."}
          </p>
          {sources.map((s, i) => (
            <a
              key={i}
              href={s}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary underline"
            >
              Fonte {sources.length > 1 ? i + 1 : ""}
            </a>
          ))}
        </>
      </Section>

      {issues.length > 0 && (
        <Section title="Problemi comuni">
          <ul className="flex flex-col gap-3">
            {issues.map((it, i) => (
              <li key={i}>
                <p className="font-semibold">{it.symptom}</p>
                <p className="text-sm text-muted-foreground">
                  Possibile causa: {it.likely_cause}
                </p>
                <p className="text-sm">{it.what_to_do}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {care.notes && (
        <Section title="Note">
          <p>{care.notes}</p>
        </Section>
      )}
    </div>
  );
}