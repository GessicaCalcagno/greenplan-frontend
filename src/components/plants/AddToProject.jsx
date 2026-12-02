"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { ActionButton } from "@/components/ui/action-button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const STATUS = [
  { value: "owned", label: "Ce l'ho" },
  { value: "wishlist", label: "La voglio" },
];

export default function AddToProject({ projectId, plantId }) {
  const router = useRouter();
  const [nickname, setNickname] = useState("");
  const [status, setStatus] = useState("owned");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function add() {
    setError("");
    setSaving(true);
    const body = { plant_id: plantId, status };
    if (nickname.trim()) body.nickname = nickname.trim();
    try {
      await api(`/projects/${projectId}/plants`, { method: "POST", body });
      toast("Pianta aggiunta al progetto!");
      router.push(`/progetti/${projectId}`);
    } catch (err) {
      setError(err.message || "Qualcosa è andato storto, riprova");
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 text-left">
        <h2 className="text-lg">Aggiungi al progetto</h2>

        <div className="flex gap-2">
          {STATUS.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setStatus(s.value)}
              className={`flex-1 rounded-2xl border-2 px-3 py-2 font-semibold ${
                status === s.value
                  ? "border-primary bg-secondary"
                  : "border-border bg-card"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-semibold">Nome proprio (facoltativo)</span>
          <Input
            placeholder="Es. Pippo"
            maxLength={60}
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <ActionButton tone="save" onClick={add} disabled={saving}>
          {saving ? "Aggiungo..." : "Aggiungi"}
        </ActionButton>
      </CardContent>
    </Card>
  );
}