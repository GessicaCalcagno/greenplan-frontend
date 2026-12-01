export const ARCHETYPES = {
  aromatic: "Aromatiche",
  succulent: "Succulente",
  flower: "Fiori",
  shrub: "Arbusti",
  climber: "Rampicanti",
  tree: "Alberi",
  foliage: "Da foglia",
  grass: "Graminacee",
  edible: "Commestibili",
};

export const COMPAT = {
  high: {
    label: "Compatibilità elevata",
    className: "bg-green-100 text-green-900",
    order: 0,
  },
  partial: {
    label: "Compatibilità parziale",
    className: "bg-amber-100 text-amber-900",
    order: 1,
  },
  low: {
    label: "Compatibilità bassa",
    className: "bg-rose-100 text-rose-900",
    order: 2,
  },
};

export const LIGHT_NEEDS = {
  full_sun: "Pieno sole",
  partial_shade: "Mezz'ombra",
  shade: "Ombra",
};

export const WATER_NEED = {
  low: "Poca acqua",
  medium: "Acqua media",
  high: "Molta acqua",
};

export const WIND_TOLERANCE = {
  low: "Teme il vento",
  medium: "Tollera un po' di vento",
  high: "Resiste bene al vento",
};

export const TOXICITY = {
  toxic: "Tossica",
  non_toxic: "Non tossica",
  unknown: "Dato non disponibile",
};

export const REASON_ICONS = {
  ok: "✓",
  note: "ℹ",
  penalty: "⚠",
  blocking: "⛔",
};

export function archetypeLabel(value) {
  return ARCHETYPES[value] ?? value;
}