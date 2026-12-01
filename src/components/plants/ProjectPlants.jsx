"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { COMPAT } from "@/lib/plants";
import FloriBuddy from "@/components/flori/FloriBuddy";
import ArchetypeIcon from "@/components/plants/ArchetypeIcon";

function PlantRow({ item, projectId }) {
  const plant = item.plant;
  const compat = COMPAT[plant.compatibility?.level];
  const warning = (plant.compatibility?.warnings ?? [])[0];

  return (
    <Link
      href={`/progetti/${projectId}/esemplari/${item.id}`}
      className="flex items-center gap-3 rounded-2xl border-2 border-border bg-card px-3 py-3 text-left transition-colors hover:bg-muted"
    >
      <ArchetypeIcon archetype={plant.archetype} size={52} className="shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{item.nickname || plant.common_name}</p>
        {item.nickname && (
          <p className="text-sm text-muted-foreground">{plant.common_name}</p>
        )}
        <div className="mt-1 flex flex-wrap items-center gap-2">
          {compat && (
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${compat.className}`}
            >
              {compat.label}
            </span>
          )}
          {warning && (
            <span className="text-xs font-semibold text-destructive">
              ⚠ {warning.message}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function Group({ title, items, projectId }) {
  if (items.length === 0) return null;
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-left font-semibold">{title}</h3>
      {items.map((it) => (
        <PlantRow key={it.id} item={it} projectId={projectId} />
      ))}
    </div>
  );
}

export default function ProjectPlants({ projectId }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    api(`/projects/${projectId}/plants`)
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Qualcosa è andato storto");
      });
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  if (error) {
    return (
      <p role="alert" className="text-destructive">
        {error}
      </p>
    );
  }

  if (items === null) {
    return <p className="text-muted-foreground">Carico le piante...</p>;
  }

  if (items.length === 0) {
    return (
      <p className="text-muted-foreground">
        Ancora nessuna pianta in questo spazio.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <FloriBuddy projectId={projectId} />
      <Group
        title="Le mie piante"
        items={items.filter((i) => i.status === "owned")}
        projectId={projectId}
      />
      <Group
        title="Lista dei desideri"
        items={items.filter((i) => i.status === "wishlist")}
        projectId={projectId}
      />
    </div>
  );
}