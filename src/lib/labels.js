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

export function spaceLabel(value) {
  return SPACE_TYPES[value] ?? value;
}

export function orientationLabel(value) {
  return ORIENTATIONS[value] ?? value;
}