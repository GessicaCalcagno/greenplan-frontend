export const ACTIVITY_LABELS = {
  watering: "Annaffiatura",
  fertilizing: "Concimazione",
  pruning: "Potatura",
  repotting: "Rinvaso",
  pest_check: "Controllo parassiti",
  maintenance: "Manutenzione",
};

// Interventi registrabili a mano (l'annaffiatura ha il suo pulsante)
export const OTHER_ACTIVITIES = {
  fertilizing: "Concimazione",
  pruning: "Potatura",
  repotting: "Rinvaso",
  pest_check: "Controllo parassiti",
  maintenance: "Manutenzione",
};

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString("it-IT", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("it-IT", { dateStyle: "medium" });
}