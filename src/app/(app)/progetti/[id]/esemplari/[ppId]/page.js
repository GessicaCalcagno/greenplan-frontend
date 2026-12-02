"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import {
  ACTIVITY_LABELS,
  OTHER_ACTIVITIES,
  formatDate,
  formatDateTime,
} from "@/lib/care";
import Flori from "@/components/flori/Flori";
import ArchetypeIcon from "@/components/plants/ArchetypeIcon";
import { ActionButton } from "@/components/ui/action-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function EsemplarePage() {
  const { id, ppId } = useParams();
  const router = useRouter();
  const [item, setItem] = useState(null);
  const [events, setEvents] = useState([]);
  const [reminder, setReminder] = useState(null);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState(false);

  const [showInterval, setShowInterval] = useState(false);
  const [days, setDays] = useState("");
  const [intervalError, setIntervalError] = useState("");

  const [activity, setActivity] = useState("fertilizing");
  const [note, setNote] = useState("");

  const [nick, setNick] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      api(`/projects/${id}/plants`),
      api(`/projects/${id}/plants/${ppId}/care-events`).catch(() => []),
      api(`/reminders?project_plant_id=${ppId}&status=pending`).catch(() => []),
    ])
      .then(([plants, evs, rems]) => {
        if (cancelled) return;
        const found = plants.find((p) => p.id === ppId);
        if (!found) {
          setNotFound(true);
          return;
        }
        setItem(found);
        setNick(found.nickname ?? "");
        setEvents(evs);
        setReminder(rems.find((r) => r.activity_type === "watering") ?? null);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Qualcosa è andato storto");
      });
    return () => {
      cancelled = true;
    };
  }, [id, ppId, refresh]);

  function reload() {
    setRefresh((r) => r + 1);
  }

  async function water() {
    setBusy(true);
    try {
      const res = await api(`/projects/${id}/plants/${ppId}/care-events`, {
        method: "POST",
        body: { activity_type: "watering" },
      });
      toast("Annaffiata registrata!");
      if (res.suggest_reminder) {
        setDays("");
        setIntervalError("");
        setShowInterval(true);
      }
      reload();
    } catch (err) {
      toast(err.message || "Non sono riuscita a registrarla, riprova");
    } finally {
      setBusy(false);
    }
  }

  async function logActivity() {
    setBusy(true);
    const body = { activity_type: activity };
    if (note.trim()) body.note = note.trim();
    try {
      await api(`/projects/${id}/plants/${ppId}/care-events`, {
        method: "POST",
        body,
      });
      toast("Intervento registrato");
      setNote("");
      reload();
    } catch (err) {
      toast(err.message || "Non sono riuscita a registrarlo, riprova");
    } finally {
      setBusy(false);
    }
  }

  async function removeEvent(eventId) {
    try {
      await api(`/care-events/${eventId}`, { method: "DELETE" });
      reload();
    } catch (err) {
      toast(err.message || "Non sono riuscita a eliminarlo, riprova");
    }
  }

  async function saveInterval(value) {
    setIntervalError("");
    let n = null;
    if (value !== null) {
      n = Number(days);
      if (!Number.isInteger(n) || n < 1 || n > 90) {
        setIntervalError("Scegli un numero intero tra 1 e 90");
        return;
      }
    }
    setBusy(true);
    try {
      await api(`/projects/${id}/plants/${ppId}`, {
        method: "PATCH",
        body: { watering_interval_days: n },
      });
      toast(n === null ? "Promemoria tolto" : "Promemoria impostato!");
      setShowInterval(false);
      reload();
    } catch (err) {
      setIntervalError(err.message || "Qualcosa è andato storto, riprova");
    } finally {
      setBusy(false);
    }
  }

  async function saveNickname() {
    setBusy(true);
    try {
      await api(`/projects/${id}/plants/${ppId}`, {
        method: "PATCH",
        body: { nickname: nick.trim() || null },
      });
      toast("Nome salvato");
      reload();
    } catch (err) {
      toast(err.message || "Non sono riuscita a salvarlo, riprova");
    } finally {
      setBusy(false);
    }
  }

  async function markOwned() {
    setBusy(true);
    try {
      await api(`/projects/${id}/plants/${ppId}`, {
        method: "PATCH",
        body: { status: "owned" },
      });
      toast("Ora è tra le tue piante!");
      reload();
    } catch (err) {
      toast(err.message || "Qualcosa è andato storto, riprova");
    } finally {
      setBusy(false);
    }
  }

  async function removePlant() {
    setBusy(true);
    try {
      await api(`/projects/${id}/plants/${ppId}`, { method: "DELETE" });
      toast("Pianta rimossa dal progetto");
      router.replace(`/progetti/${id}`);
    } catch (err) {
      toast(err.message || "Non sono riuscita a rimuoverla, riprova");
      setBusy(false);
      setConfirmOpen(false);
    }
  }

  if (notFound) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <Flori size={100} mood="ignored" />
        <h1 className="text-2xl">Non trovo questa pianta</h1>
        <Button asChild>
          <Link href={`/progetti/${id}`}>Torna al progetto</Link>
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

  if (!item) {
    return <p className="py-10 text-center text-muted-foreground">Carico...</p>;
  }

  const plant = item.plant;
  const owned = item.status === "owned";
  const guide = plant.care_data?.watering_guide;
  const displayName = item.nickname || plant.common_name;

  return (
    <div className="flex flex-col gap-4 py-6">
      <Link
        href={`/progetti/${id}`}
        className="text-sm text-muted-foreground hover:underline"
      >
        ← Torna al progetto
      </Link>

      <div className="flex items-center gap-3">
        <ArchetypeIcon archetype={plant.archetype} size={64} />
        <div className="text-left">
          <h1 className="text-2xl">{displayName}</h1>
          <p className="text-sm text-muted-foreground">
            {item.nickname ? `${plant.common_name} · ` : ""}
            <span className="italic">{plant.scientific_name}</span>
          </p>
        </div>
      </div>

      <ActionButton tone="soft" asChild>
        <Link href={`/progetti/${id}/piante/${item.plant_id}`}>
          Vedi la scheda della pianta
        </Link>
      </ActionButton>

      {!owned && (
        <Card>
          <CardContent className="flex flex-col gap-3 text-center">
            <p className="text-muted-foreground">
              Questa pianta è nella lista dei desideri: il diario e i promemoria
              sono per le piante che hai già.
            </p>
            <ActionButton tone="edit" onClick={markOwned} disabled={busy}>
              Ora ce l`ho!
            </ActionButton>
          </CardContent>
        </Card>
      )}

      {owned && (
        <>
          <Button size="lg" onClick={water} disabled={busy}>
            Annaffiata oggi
          </Button>

          <Card>
            <CardContent className="flex flex-col gap-3 text-left">
              <h2 className="text-lg">Promemoria di irrigazione</h2>
              {item.watering_interval_days ? (
                <p>
                  Ogni <strong>{item.watering_interval_days}</strong> giorni
                  {reminder
                    ? ` · prossimo: ${formatDate(reminder.due_date)}`
                    : ""}
                </p>
              ) : (
                <p className="text-muted-foreground">
                  Nessun promemoria impostato.
                </p>
              )}

              {!showInterval && (
                <ActionButton
                  tone="edit"
                  onClick={() => {
                    setDays(
                      item.watering_interval_days
                        ? String(item.watering_interval_days)
                        : "",
                    );
                    setIntervalError("");
                    setShowInterval(true);
                  }}
                >
                  {item.watering_interval_days
                    ? "Cambia intervallo"
                    : "Imposta promemoria"}
                </ActionButton>
              )}

              {showInterval && (
                <div className="flex flex-col gap-2">
                  <label className="font-semibold">
                    Ogni quanti giorni vuoi che te lo ricordi?
                  </label>
                  {guide && (
                    <p className="text-sm text-muted-foreground">{guide}</p>
                  )}
                  <Input
                    inputMode="numeric"
                    placeholder="Da 1 a 90"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                  />
                  {intervalError && (
                    <p role="alert" className="text-sm text-destructive">
                      {intervalError}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <ActionButton
                      tone="save"
                      onClick={() => saveInterval(days)}
                      disabled={busy}
                    >
                      Imposta
                    </ActionButton>
                    <Button
                      variant="ghost"
                      onClick={() => setShowInterval(false)}
                      disabled={busy}
                    >
                      Non ora
                    </Button>
                    {item.watering_interval_days && (
                      <ActionButton
                        tone="danger"
                        onClick={() => saveInterval(null)}
                        disabled={busy}
                      >
                        Togli promemoria
                      </ActionButton>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-3 text-left">
              <h2 className="text-lg">Registra un intervento</h2>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="h-10 rounded-2xl border-2 border-input bg-card px-3"
              >
                {Object.entries(OTHER_ACTIVITIES).map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
              <Input
                placeholder="Nota (facoltativa)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <ActionButton tone="edit" onClick={logActivity} disabled={busy}>
                Registra
              </ActionButton>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-3 text-left">
              <h2 className="text-lg">Diario</h2>
              {events.length === 0 ? (
                <p className="text-muted-foreground">
                  Ancora nessun intervento registrato.
                </p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {events.map((ev) => (
                    <li
                      key={ev.id}
                      className="flex items-start justify-between gap-3 border-b border-border pb-2 last:border-0"
                    >
                      <div>
                        <p className="font-semibold">
                          {ACTIVITY_LABELS[ev.activity_type] ?? ev.activity_type}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatDateTime(ev.done_at)}
                        </p>
                        {ev.note && <p className="text-sm">{ev.note}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeEvent(ev.id)}
                        className="text-sm font-semibold text-red-600 underline hover:text-red-700"
                      >
                        Elimina
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      )}

      <Card>
        <CardContent className="flex flex-col gap-3 text-left">
          <h2 className="text-lg">Nome proprio</h2>
          <Input
            placeholder="Es. Pippo"
            maxLength={60}
            value={nick}
            onChange={(e) => setNick(e.target.value)}
          />
          <ActionButton tone="save" onClick={saveNickname} disabled={busy}>
            Salva nome
          </ActionButton>
        </CardContent>
      </Card>

      <ActionButton
        tone="danger"
        onClick={() => setConfirmOpen(true)}
        disabled={busy}
      >
        Rimuovi dal progetto
      </ActionButton>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rimuovere «{displayName}»?</DialogTitle>
            <DialogDescription>
              Verranno eliminati anche il diario e i promemoria di questa
              pianta. Non si può tornare indietro.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setConfirmOpen(false)}
              disabled={busy}
            >
              Annulla
            </Button>
            <ActionButton tone="danger" onClick={removePlant} disabled={busy}>
              {busy ? "Rimuovo..." : "Sì, rimuovi"}
            </ActionButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}