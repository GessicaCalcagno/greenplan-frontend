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
    SPACE_TYPES,
    SUN_PERIODS,
    SUNLIGHT_INDOOR,
    SUNLIGHT_OUTDOOR,
    WIND,
} from "@/lib/labels";
import Flori from "@/components/flori/Flori";
import ProjectPlants from "@/components/plants/ProjectPlants";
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

function Row({ label, value }) {
    if (value === null || value === undefined || value === "") return null;
    return (
        <div className="flex justify-between gap-4 border-b border-border py-2 last:border-0">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-semibold">{value}</dd>
        </div>
    );
}

export default function ProgettoPage() {
    const { id } = useParams();
    const router = useRouter();
    const [project, setProject] = useState(null);
    const [error, setError] = useState("");
    const [notFound, setNotFound] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        let cancelled = false;
        api(`/projects/${id}`)
            .then((data) => {
                if (!cancelled) setProject(data);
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

    async function remove() {
        setDeleting(true);
        try {
            await api(`/projects/${id}`, { method: "DELETE" });
            toast("Progetto eliminato");
            router.replace("/");
        } catch (err) {
            toast(err.message || "Non sono riuscita a eliminarlo, riprova");
            setDeleting(false);
            setConfirmOpen(false);
        }
    }

    if (notFound) {
        return (
            <div className="flex flex-col items-center gap-4 py-10 text-center">
                <Flori size={100} mood="ignored" />
                <h1 className="text-2xl">Non trovo questo progetto</h1>
                <Button asChild>
                    <Link href="/">Torna ai progetti</Link>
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

    if (!project) {
        return (
            <p className="py-10 text-center text-muted-foreground">Carico...</p>
        );
    }

    const outdoor = project.space_type !== "indoor";
    const sunlightMap = outdoor ? SUNLIGHT_OUTDOOR : SUNLIGHT_INDOOR;

    return (
        <div className="flex flex-col gap-5 py-6">
            <Link href="/" className="text-sm text-muted-foreground hover:underline">
                ← I tuoi progetti
            </Link>

            <div className="flex items-center gap-3">
                <Flori size={64} />
                <h1 className="text-2xl">{project.name}</h1>
            </div>

            <Card>
                <CardContent>
                    <dl>
                        <Row label="Tipo di spazio" value={SPACE_TYPES[project.space_type]} />
                        <Row
                            label="Superficie"
                            value={project.area_m2 ? `${Number(project.area_m2)} m²` : null}
                        />
                        <Row
                            label="Orientamento"
                            value={ORIENTATIONS[project.orientation]}
                        />
                        <Row label={outdoor ? "Sole" : "Luce"} value={sunlightMap[project.sunlight]} />
                        <Row label="Periodo di sole" value={SUN_PERIODS[project.sun_period]} />
                        <Row label="Vento" value={WIND[project.wind_exposure]} />
                        <Row label="Copertura" value={COVER[project.cover_type]} />
                        <Row label="Zona climatica" value={CLIMATE_ZONES[project.climate_zone]} />
                        <Row label="Animali domestici" value={project.has_pets ? "Sì" : "No"} />
                    </dl>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="flex flex-col gap-3">
                    <h2 className="text-lg">Le piante di questo spazio</h2>
                    <ProjectPlants projectId={id} />
                    <Button asChild>
                        <Link href={`/progetti/${id}/piante`}>Cerca piante</Link>
                    </Button>
                </CardContent>
            </Card>

            <ActionButton tone="edit" asChild>
                <Link href={`/progetti/${id}/modifica`}>Modifica progetto</Link>
            </ActionButton>

            <ActionButton
                tone="danger"
                onClick={() => setConfirmOpen(true)}
                disabled={deleting}
            >
                Elimina progetto
            </ActionButton>

            <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Eliminare «{project.name}»?</DialogTitle>
                        <DialogDescription>
                            Verranno eliminate anche le sue piante, il diario e i promemoria.
                            Non si può tornare indietro.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="ghost"
                            onClick={() => setConfirmOpen(false)}
                            disabled={deleting}
                        >
                            Annulla
                        </Button>
                        <ActionButton
                            tone="danger"
                            onClick={remove}
                            disabled={deleting}
                        >
                            {deleting ? "Elimino..." : "Sì, elimina"}
                        </ActionButton>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}