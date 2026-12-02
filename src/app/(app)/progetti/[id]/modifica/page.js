"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import {
  CLIMATE_ZONES,
  COVER,
  ORIENTATIONS,
  PERIODS_BY_SUNLIGHT,
  SPACE_TYPES,
  SUN_PERIODS,
  SUNLIGHT_INDOOR,
  SUNLIGHT_OUTDOOR,
  WIND,
} from "@/lib/labels";
import { ActionButton } from "@/components/ui/action-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Field({ label, children, hint }) {
  return (
    <label className="flex flex-col gap-1 text-left">
      <span className="font-semibold">{label}</span>
      {children}
      {hint && <span className="text-sm text-muted-foreground">{hint}</span>}
    </label>
  );
}

function SelectField({ label, value, onChange, options, hint, disabled }) {
  return (
    <Field label={label} hint={hint}>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || null)}
        disabled={disabled}
        className="h-10 rounded-2xl border-2 border-input bg-card px-3 disabled:opacity-50"
      >
        <option value="">Non specificato</option>
        {Object.entries(options).map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </Field>
  );
}

export default function ModificaProgettoPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState(null);
  const [area, setArea] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api(`/projects/${id}`)
      .then((p) => {
        if (cancelled) return;
        setForm({
          name: p.name,
          space_type: p.space_type,
          has_pets: p.has_pets,
          orientation: p.orientation,
          sunlight: p.sunlight,
          sun_period: p.sun_period,
          wind_exposure: p.wind_exposure,
          cover_type: p.cover_type,
          climate_zone: p.climate_zone,
        });
        setArea(p.area_m2 ? String(Number(p.area_m2)) : "");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 404) setNotFound(true);
        else setError(err.message || "Qualcosa è andato storto");
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  function set(key, value) {
    setForm((f) => {
      const next = { ...f, [key]: value };
      if (key === "sunlight") {
        const allowed = value ? PERIODS_BY_SUNLIGHT[value] : [];
        if (!allowed.includes(next.sun_period)) next.sun_period = null;
      }
      return next;
    });
  }

  async function save(e) {
    e.preventDefault();
    setError("");

    let areaValue = null;
    if (area.trim() !== "") {
      areaValue = Number(area.replace(",", "."));
      if (Number.isNaN(areaValue) || areaValue <= 0) {
        setError("La superficie deve essere un numero maggiore di zero");
        return;
      }
    }

    const outdoor = form.space_type !== "indoor";
    const body = {
      name: form.name.trim(),
      space_type: form.space_type,
      has_pets: form.has_pets,
      orientation: form.orientation,
      sunlight: form.sunlight,
      area_m2: areaValue,
      sun_period: outdoor ? form.sun_period : null,
      wind_exposure: outdoor ? form.wind_exposure : null,
      cover_type: outdoor ? form.cover_type : null,
      climate_zone: outdoor ? form.climate_zone : null,
    };

    setSaving(true);
    try {
      await api(`/projects/${id}`, { method: "PATCH", body });
      toast("Progetto aggiornato");
      router.replace(`/progetti/${id}`);
    } catch (err) {
      setError(err.message || "Qualcosa è andato storto, riprova");
      setSaving(false);
    }
  }

  if (notFound) {
    return (
      <div className="py-10 text-center">
        <p className="mb-4">Non trovo questo progetto.</p>
        <Button asChild>
          <Link href="/">Torna ai progetti</Link>
        </Button>
      </div>
    );
  }

  if (!form) {
    return (
      <p className="py-10 text-center text-muted-foreground">
        {error || "Carico..."}
      </p>
    );
  }

  const outdoor = form.space_type !== "indoor";
  const periodOptions = Object.fromEntries(
    (PERIODS_BY_SUNLIGHT[form.sunlight] ?? []).map((v) => [v, SUN_PERIODS[v]]),
  );

  return (
    <form onSubmit={save} className="flex flex-col gap-4 py-6">
      <Link
        href={`/progetti/${id}`}
        className="text-sm text-muted-foreground hover:underline"
      >
        ← Torna al progetto
      </Link>
      <h1 className="text-2xl">Modifica progetto</h1>

      <Field label="Nome">
        <Input
          value={form.name}
          maxLength={100}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>

      <SelectField
        label="Tipo di spazio"
        value={form.space_type}
        onChange={(v) => v && set("space_type", v)}
        options={SPACE_TYPES}
      />

      <Field label="Animali domestici">
        <select
          value={form.has_pets ? "yes" : "no"}
          onChange={(e) => set("has_pets", e.target.value === "yes")}
          className="h-10 rounded-2xl border-2 border-input bg-card px-3"
        >
          <option value="no">No</option>
          <option value="yes">Sì</option>
        </select>
      </Field>

      <SelectField
        label="Orientamento"
        value={form.orientation}
        onChange={(v) => set("orientation", v)}
        options={ORIENTATIONS}
      />

      <SelectField
        label={outdoor ? "Sole" : "Luce"}
        value={form.sunlight}
        onChange={(v) => set("sunlight", v)}
        options={outdoor ? SUNLIGHT_OUTDOOR : SUNLIGHT_INDOOR}
      />

      {outdoor && (
        <>
          <SelectField
            label="Periodo di sole"
            value={form.sun_period}
            onChange={(v) => set("sun_period", v)}
            options={periodOptions}
            disabled={!form.sunlight}
            hint={!form.sunlight ? "Scegli prima il sole" : undefined}
          />
          <SelectField
            label="Vento"
            value={form.wind_exposure}
            onChange={(v) => set("wind_exposure", v)}
            options={WIND}
          />
          <SelectField
            label="Copertura"
            value={form.cover_type}
            onChange={(v) => set("cover_type", v)}
            options={COVER}
          />
          <SelectField
            label="Zona climatica"
            value={form.climate_zone}
            onChange={(v) => set("climate_zone", v)}
            options={CLIMATE_ZONES}
          />
        </>
      )}

      <Field label="Superficie (m²)">
        <Input
          inputMode="decimal"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Es. 6"
        />
      </Field>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <ActionButton
        tone="save"
        type="submit"
        disabled={saving || form.name.trim() === ""}
      >
        {saving ? "Salvo..." : "Salva modifiche"}
      </ActionButton>
    </form>
  );
}