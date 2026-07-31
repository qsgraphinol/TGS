import type { Collection, CollectionKey } from "@/types/product";

export const collections: Record<CollectionKey, Collection> = {
  msingi: {
    key: "msingi",
    name: "Msingi",
    meaning: "foundation",
    type: "Table Lamps & Shades",
    blurb:
      "The grounding pieces — table lamps and woven shades that set a room's tone.",
  },
  nguzo: {
    key: "nguzo",
    name: "Nguzo",
    meaning: "pillar",
    type: "Floor Lamps & Standing Forms",
    blurb:
      "Standing forms that anchor a space — sculptural floor lamps at human scale.",
  },
  anga: {
    key: "anga",
    name: "Anga",
    meaning: "sky",
    type: "Ceiling Lights & Pendants",
    blurb:
      "Overhead gestures — pendants and ceiling lights that float like the sky.",
  },
  mwanga: {
    key: "mwanga",
    name: "Mwanga",
    meaning: "light",
    type: "Wall Lights & Sconces",
    blurb: "Light against the wall — sconces that wash and whisper.",
  },
  uhai: {
    key: "uhai",
    name: "Uhai",
    meaning: "life",
    type: "Furniture & Home Décor",
    blurb:
      "Beyond lighting — sisal as furniture, mirrors and objects for living.",
  },
};

export const collectionList = Object.values(collections);

export const collectionArc = [
  "The Land",
  "The Hands",
  "The Forms",
  "The Light",
  "The Living",
];
