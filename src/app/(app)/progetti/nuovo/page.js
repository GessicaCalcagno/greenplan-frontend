"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import {
  CLIMATE_HINTS,
  CLIMATE_ZONES,
  COVER,
  ORIENTATIONS,
  PERIODS_BY_SUNLIGHT,
  SPACE_TYPES,
  SUN_PERIODS,
  SUNLIGHT_INDOOR,
  SUNLIGHT_OUTDOOR,
  SUNLIGHT_SUGGESTION,
  WIND,
} from "@/lib/labels";
import Flori from "@/components/flori/Flori";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ActionButton } from "@/components/ui/action-button";

function Choices({ options, value, onChoose }) {
  return (
    <div className="flex w-full flex-col gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChoose(o.value)}
          className={`rounded-2xl border-2 px-4 py-3 text-left transition-colors ${value === o.value
            ? "border-primary bg-secondary"
            : "border-border bg-card hover:bg-muted"
            }`}
        >
          <span className="block font-semibold">{o.label}</span>
          {o.hint && (
            <span className="block text-sm text-muted-foreground">
              {o.hint}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

const toOptions = (map, hints = {}) =>
  Object.entries(map).map(([value, label]) => ({
    value,
    label,
    hint: hints[value],
  }));

export default function NuovoProgettoPage() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [data, setData] = useState({ has_pets: false });
  const [area, setArea] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const outdoor = !!data.space_type && data.space_type !== "indoor";

  const steps = ["name", "space", "pets", "orientation", "light"];
  if (outdoor) {
    if (data.sunlight) steps.push("period");
    steps.push("wind", "cover", "zone");
  }
  steps.push("area");

  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;

  function next() {
    setStepIndex((i) => i + 1);
  }

  function back() {
    setError("");
    if (stepIndex === 0) router.push("/");
    else setStepIndex((i) => i - 1);
  }

  function choose(key, value) {
    setData((d) => {
      const nextData = { ...d, [key]: value };
      if (key === "sunlight") {
        const allowed = value ? PERIODS_BY_SUNLIGHT[value] : [];
        if (!allowed.includes(nextData.sun_period)) nextData.sun_period = undefined;
      }
      return nextData;
    });
    next();
  }

  function skip(...keys) {
    setData((d) => {
      const nextData = { ...d };
      keys.forEach((k) => (nextData[k] = undefined));
      return nextData;
    });
    next();
  }

  async function submit() {
    setError("");
    let areaValue;
    if (area.trim() !== "") {
      areaValue = Number(area.replace(",", "."));
      if (Number.isNaN(areaValue) || areaValue <= 0) {
        setError("Inserisci un numero maggiore di zero");
        return;
      }
    }

    const body = {
      name: data.name.trim(),
      space_type: data.space_type,
      has_pets: data.has_pets,
    };
    if (data.orientation) body.orientation = data.orientation;
    if (data.sunlight) body.sunlight = data.sunlight;
    if (outdoor) {
      if (data.sun_period) body.sun_period = data.sun_period;
      if (data.wind_exposure) body.wind_exposure = data.wind_exposure;
      if (data.cover_type) body.cover_type = data.cover_type;
      if (data.climate_zone) body.climate_zone = data.climate_zone;
    }
    if (areaValue !== undefined) body.area_m2 = areaValue;

    setSaving(true);
    try {
      await api("/projects", { method: "POST", body });
      toast("Progetto creato!");
      router.replace("/");
    } catch (err) {
      setError(err.message || "Qualcosa è andato storto, riprova");
      setSaving(false);
    }
  }

  const sunlightMap = outdoor ? SUNLIGHT_OUTDOOR : SUNLIGHT_INDOOR;
  const suggested = data.orientation
    ? SUNLIGHT_SUGGESTION[data.orientation]
    : null;
  const lightOptions = toOptions(
    sunlightMap,
    suggested ? { [suggested]: "Consigliata da Florì in base all'orientamento" } : {},
  );
  const periodOptions = (PERIODS_BY_SUNLIGHT[data.sunlight] ?? []).map((v) => ({
    value: v,
    label: SUN_PERIODS[v],
  }));

  return (
    <div className="flex flex-col items-center gap-5 py-6 text-center">
      <p className="text-sm text-muted-foreground">
        Passo {stepIndex + 1} di {steps.length}
      </p>
      <Flori size={96} />

      {step === "name" && (
        <>
          <h1 className="text-2xl">Come vuoi chiamare questo spazio?</h1>
          <Input
            aria-label="Nome del progetto"
            placeholder="Es. Balcone sud"
            maxLength={100}
            value={data.name ?? ""}
            onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))}
          />
          <Button
            className="w-full"
            disabled={!data.name || data.name.trim() === ""}
            onClick={next}
          >
            Avanti
          </Button>
        </>
      )}

      {step === "space" && (
        <>
          <h1 className="text-2xl">Che tipo di spazio è?</h1>
          <Choices
            options={toOptions(SPACE_TYPES)}
            value={data.space_type}
            onChoose={(v) => choose("space_type", v)}
          />
        </>
      )}

      {step === "pets" && (
        <>
          <h1 className="text-2xl">Ci sono animali domestici?</h1>
          <p className="text-muted-foreground">
            Così ti avviso se una pianta è tossica per loro.
          </p>
          <Choices
            options={[
              { value: false, label: "No" },
              { value: true, label: "Sì" },
            ]}
            value={data.has_pets}
            onChoose={(v) => choose("has_pets", v)}
          />
        </>
      )}

      {step === "orientation" && (
        <>
          <h1 className="text-2xl">Verso dove guarda?</h1>
          <p className="text-muted-foreground">
            {outdoor ? "L'esposizione dello spazio." : "Dove si affaccia la finestra."}
          </p>
          <Choices
            options={toOptions(ORIENTATIONS)}
            value={data.orientation}
            onChoose={(v) => choose("orientation", v)}
          />
          <Button variant="ghost" onClick={() => skip("orientation")}>
            Non lo so, salta
          </Button>
        </>
      )}

      {step === "light" && (
        <>
          <h1 className="text-2xl">
            {outdoor ? "Quanto sole prende?" : "Quanta luce c'è?"}
          </h1>
          <Choices
            options={lightOptions}
            value={data.sunlight}
            onChoose={(v) => choose("sunlight", v)}
          />
          <Button variant="ghost" onClick={() => skip("sunlight", "sun_period")}>
            Non lo so, salta
          </Button>
        </>
      )}

      {step === "period" && (
        <>
          <h1 className="text-2xl">Quando prende il sole?</h1>
          <Choices
            options={periodOptions}
            value={data.sun_period}
            onChoose={(v) => choose("sun_period", v)}
          />
          <Button variant="ghost" onClick={() => skip("sun_period")}>
            Non lo so, salta
          </Button>
        </>
      )}

      {step === "wind" && (
        <>
          <h1 className="text-2xl">Quanto è ventoso?</h1>
          <Choices
            options={toOptions(WIND)}
            value={data.wind_exposure}
            onChoose={(v) => choose("wind_exposure", v)}
          />
          <Button variant="ghost" onClick={() => skip("wind_exposure")}>
            Non lo so, salta
          </Button>
        </>
      )}

      {step === "cover" && (
        <>
          <h1 className="text-2xl">È coperto?</h1>
          <Choices
            options={toOptions(COVER)}
            value={data.cover_type}
            onChoose={(v) => choose("cover_type", v)}
          />
          <Button variant="ghost" onClick={() => skip("cover_type")}>
            Non lo so, salta
          </Button>
        </>
      )}

      {step === "zone" && (
        <>
          <h1 className="text-2xl">In che zona d`Italia ti trovi?</h1>
          <Choices
            options={toOptions(CLIMATE_ZONES, CLIMATE_HINTS)}
            value={data.climate_zone}
            onChoose={(v) => choose("climate_zone", v)}
          />
          <Button variant="ghost" onClick={() => skip("climate_zone")}>
            Non lo so, salta
          </Button>
        </>
      )}

      {step === "area" && (
        <>
          <h1 className="text-2xl">Quanti metri quadri circa?</h1>
          <p className="text-muted-foreground">Facoltativo.</p>
          <Input
            aria-label="Superficie in metri quadri"
            inputMode="decimal"
            placeholder="Es. 6"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />
        </>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {isLast && (
        <ActionButton tone="save" className="w-full" onClick={submit} disabled={saving}>
          {saving ? "Un attimo..." : "Crea progetto"}
        </ActionButton>
      )}

      <Button variant="ghost" onClick={back} disabled={saving}>
        Indietro
      </Button>
    </div>
  );
}