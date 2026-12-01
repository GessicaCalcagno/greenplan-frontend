export const SPACE_TYPES = {
  balcony: "Balcone",
  terrace: "Terrazzo",
  garden: "Giardino",
  indoor: "Interno",
};

export const ORIENTATIONS = {
  north: "Nord",
  east: "Est",
  south: "Sud",
  west: "Ovest",
};

export const SUNLIGHT_OUTDOOR = {
  full_sun: "Pieno sole",
  partial_shade: "Mezz'ombra",
  shade: "Ombra",
};

export const SUNLIGHT_INDOOR = {
  full_sun: "Vicino a una finestra, con sole diretto",
  partial_shade: "Luce brillante ma indiretta",
  shade: "Poca luce",
};

export const SUN_PERIODS = {
  morning: "Mattina",
  afternoon: "Pomeriggio",
  all_day: "Tutto il giorno",
  none: "Mai sole diretto",
};

export const WIND = {
  low: "Poco ventoso",
  medium: "Moderato",
  high: "Molto ventoso",
};

export const COVER = {
  covered: "Coperto",
  partial: "Parzialmente coperto",
  open: "Scoperto",
};

export const CLIMATE_ZONES = {
  alpine: "Alpina",
  po_valley: "Padana",
  apennine: "Appenninica",
  adriatic: "Adriatica",
  ligurian_tyrrhenian: "Ligure-tirrenica",
  mediterranean: "Mediterranea",
};

export const CLIMATE_HINTS = {
  alpine: "Alpi e valli di montagna",
  po_valley: "Pianura Padana",
  apennine: "Appennini e zone interne",
  adriatic: "Costa adriatica",
  ligurian_tyrrhenian: "Liguria e costa tirrenica",
  mediterranean: "Sud, isole e coste calde",
};

// Periodi di sole ammessi per ogni livello di luce (stesse regole del backend)
export const PERIODS_BY_SUNLIGHT = {
  full_sun: ["all_day", "afternoon"],
  partial_shade: ["morning", "afternoon", "all_day"],
  shade: ["none", "morning"],
};

// Luce consigliata dall'orientamento
export const SUNLIGHT_SUGGESTION = {
  south: "full_sun",
  north: "shade",
  east: "partial_shade",
  west: "partial_shade",
};

export function spaceLabel(value) {
  return SPACE_TYPES[value] ?? value;
}

export function orientationLabel(value) {
  return ORIENTATIONS[value] ?? value;
}