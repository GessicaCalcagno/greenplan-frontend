"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import Flori from "@/components/flori/Flori";

export default function FloriBuddy({ projectId }) {
  const [buddy, setBuddy] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api(`/buddy/message?project_id=${projectId}`)
      .then((data) => {
        if (!cancelled) setBuddy(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  if (!buddy) return null;

  return (
    <div className="flex items-center gap-3 text-left">
      <Flori size={72} mood={buddy.mood} className="shrink-0" />
      <div
        className="flex flex-col gap-2 rounded-2xl px-4 py-3"
        style={{ background: "var(--flori-soft)", color: "var(--flori-ink)" }}
      >
        <p>{buddy.message}</p>
        {buddy.project_plant_id && (
          <Link
            href={`/progetti/${projectId}/esemplari/${buddy.project_plant_id}`}
            className="text-sm font-semibold underline"
          >
            Vai alla pianta
          </Link>
        )}
      </div>
    </div>
  );
}