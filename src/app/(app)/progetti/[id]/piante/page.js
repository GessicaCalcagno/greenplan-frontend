"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { ARCHETYPES, COMPAT, archetypeLabel } from "@/lib/plants";
import Flori from "@/components/flori/Flori";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ArchetypeIcon from "@/components/plants/ArchetypeIcon";

function PlantCard({ plant, projectId }) {
    const compat = COMPAT[plant.compatibility?.level];
    const reasons = (plant.compatibility?.reasons ?? []).filter(
        (r) => r.severity !== "ok",
    );
    const warnings = plant.compatibility?.warnings ?? [];

    return (
        <Link href={`/progetti/${projectId}/piante/${plant.id}`} className="block">
            <Card className="transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col gap-2 text-left">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                            <ArchetypeIcon archetype={plant.archetype} size={48} className="shrink-0" />
                            <h2 className="text-lg">{plant.common_name}</h2>
                        </div>
                        <Badge variant="secondary">{archetypeLabel(plant.archetype)}</Badge>
                    </div>

                    {compat && (
                        <span
                            className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${compat.className}`}
                        >
                            {compat.label}
                        </span>
                    )}

                    {reasons.length > 0 && (
                        <ul className="list-disc pl-5 text-sm text-muted-foreground">
                            {reasons.slice(0, 2).map((r, i) => (
                                <li key={i}>{r.message}</li>
                            ))}
                        </ul>
                    )}

                    {warnings.map((w, i) => (
                        <p key={i} className="text-sm font-semibold text-destructive">
                            ⚠ {w.message}
                        </p>
                    ))}

                    <p className="text-xs text-muted-foreground">
                        {plant.verified
                            ? "Tossicità verificata (ASPCA)"
                            : "Tossicità non verificata"}
                    </p>
                </CardContent>
            </Card>
        </Link>
    );
}

export default function CercaPiantePage() {
    const { id } = useParams();
    const [text, setText] = useState("");
    const [query, setQuery] = useState("");
    const [archetype, setArchetype] = useState("");
    const [plants, setPlants] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const t = setTimeout(() => setQuery(text.trim()), 300);
        return () => clearTimeout(t);
    }, [text]);

    useEffect(() => {
        let cancelled = false;
        const params = new URLSearchParams({ project_id: id, limit: "50" });
        if (query) params.set("query", query);
        if (archetype) params.set("archetype", archetype);

        api(`/plants?${params.toString()}`)
            .then((data) => {
                if (cancelled) return;
                setError("");
                const sorted = [...data].sort(
                    (a, b) =>
                        (COMPAT[a.compatibility?.level]?.order ?? 9) -
                        (COMPAT[b.compatibility?.level]?.order ?? 9),
                );
                setPlants(sorted);
            })
            .catch((err) => {
                if (!cancelled) setError(err.message || "Qualcosa è andato storto");
            });
        return () => {
            cancelled = true;
        };
    }, [id, query, archetype]);

    return (
        <div className="flex flex-col gap-4 py-6">
            <Link
                href={`/progetti/${id}`}
                className="text-sm text-muted-foreground hover:underline"
            >
                ← Torna al progetto
            </Link>
            <h1 className="text-2xl">Cerca piante</h1>

            <Input
                aria-label="Cerca una pianta"
                placeholder="Cerca per nome (es. lavanda)"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <div className="flex flex-wrap gap-2">
                {[["", "Tutte"], ...Object.entries(ARCHETYPES)].map(([value, label]) => (
                    <button
                        key={value}
                        type="button"
                        onClick={() => setArchetype(value)}
                        className={`rounded-full border-2 px-3 py-1 text-sm ${archetype === value
                            ? "border-primary bg-secondary font-semibold"
                            : "border-border bg-card"
                            }`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {error && (
                <p role="alert" className="text-destructive">
                    {error}
                </p>
            )}

            {!error && plants === null && (
                <p className="py-6 text-center text-muted-foreground">Cerco...</p>
            )}

            {!error && plants && plants.length === 0 && (
                <div className="flex flex-col items-center gap-3 py-8 text-center">
                    <Flori size={96} mood="ignored" />
                    <p className="text-muted-foreground">
                        Non trovo piante con questi filtri.
                    </p>
                </div>
            )}

            {plants && plants.length > 0 && (
                <div className="flex flex-col gap-3">
                    {plants.map((p) => (
                        <PlantCard key={p.id} plant={p} projectId={id} />
                    ))}
                </div>
            )}

            <p className="text-center text-xs text-muted-foreground">
                Indicazione basata sui dati disponibili, non una garanzia.
            </p>
        </div>
    );
}