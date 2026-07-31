import type { Product, CollectionKey } from "@/types/product";

/**
 * BSI product catalogue — 36 products across 5 collections.
 * Dimensions, lead times, MOQs and indicative pricing are realistic
 * placeholders pending verified client figures.
 */
export const products: Product[] = [
  // MSINGI
  { id: "BSI-001", collection: "msingi", name: "Apex", form: "Woven table lamp, tapered body", sizes: ["XS", "S", "M", "L", "XL"], price: "On request", desc: "A tapered table lamp whose woven body narrows to a quiet point — a calm anchor for a console or bedside.", use: "Bedrooms, reading nooks and reception desks." },
  { id: "BSI-002", collection: "msingi", name: "Cube", form: "Box-form shade", sizes: ["XS", "S", "M", "L", "XL"], price: "On request", desc: "A crisp box-form shade that trades curves for architecture — structured light for considered interiors.", use: "Studies, side tables and modern living rooms." },
  { id: "BSI-003", collection: "msingi", name: "Drum", form: "Drum-form diffuser shade", sizes: ["XS", "S", "M", "L", "XL"], price: "On request", desc: "The classic drum, hand-woven — an even, golden diffusion that flatters any setting.", use: "Living rooms, suites and lounges." },
  // NGUZO
  { id: "BSI-004", collection: "nguzo", name: "Solo", form: "Floor stand lamp", sizes: ["M"], price: "On request", desc: "A single upright gesture — a floor lamp that holds a corner without crowding it.", use: "Reading corners and lobby seating." },
  { id: "BSI-005", collection: "nguzo", name: "Rise", form: "Orb shade & stand", sizes: ["XL"], price: "On request", desc: "An oversized woven orb lifted on a slender stand — presence without weight.", use: "Double-height lobbies and lounges." },
  { id: "BSI-006", collection: "nguzo", name: "Mini", form: "Tapered stand", sizes: ["M"], price: "On request", desc: "A compact tapered floor lamp for tighter footprints that still want warmth.", use: "Apartments and boutique rooms." },
  { id: "BSI-007", collection: "nguzo", name: "Curve", form: "Compact accent stand", sizes: ["S"], price: "On request", desc: "A softly curved accent stand — small in scale, generous in glow.", use: "Entryways and bedside floors." },
  { id: "BSI-008", collection: "nguzo", name: "Unity", form: "Sculptural floor lamp", sizes: ["M"], price: "On request", desc: "A sculptural column where weave and form read as one continuous gesture.", use: "Galleries, suites and lounges." },
  { id: "BSI-009", collection: "nguzo", name: "Tall", form: "Shade & stand, focal scale", sizes: ["L"], price: "On request", desc: "A focal-scale floor lamp pairing a broad shade with a confident stand.", use: "Living rooms and hotel lounges." },
  { id: "BSI-010", collection: "nguzo", name: "Grande", form: "Floor stand", sizes: ["M"], price: "On request", desc: "A balanced floor stand built to carry a room's mid-height light.", use: "Residential and hospitality interiors." },
  { id: "BSI-011", collection: "nguzo", name: "Prime", form: "Elongated vertical stand", sizes: ["L"], price: "On request", desc: "An elongated vertical form that draws the eye upward.", use: "Stairwells and tall living spaces." },
  { id: "BSI-012", collection: "nguzo", name: "Twin", form: "Statement floor lamp", sizes: ["L"], price: "On request", desc: "A statement floor lamp with a doubled silhouette — a deliberate centrepiece.", use: "Hotel lobbies and large lounges." },
  { id: "BSI-013", collection: "nguzo", name: "Canopy", form: "Oversized floor lamp", sizes: ["XL"], price: "On request", desc: "An oversized woven canopy on a floor stand — shelter and light in one.", use: "Atriums and grand interiors." },
  // ANGA
  { id: "BSI-014", collection: "anga", name: "One", form: "Spherical orb pendant", sizes: ["M"], price: "On request", desc: "A spherical hand-woven pendant that reads as sculpture by day and casts a warm, golden diffusion by night.", use: "Dining rooms, lobbies and double-height entries." },
  { id: "BSI-015", collection: "anga", name: "Weave", form: "Tiered drum pendant", sizes: ["M"], price: "On request", desc: "A tiered drum pendant whose layered weave breaks light into soft rings.", use: "Dining and hospitality settings." },
  { id: "BSI-016", collection: "anga", name: "Flow", form: "Tiered drum pendant", sizes: ["M"], price: "On request", desc: "Stacked woven tiers that flow downward — movement held still.", use: "Stairwells and feature ceilings." },
  { id: "BSI-017", collection: "anga", name: "Nest", form: "Sculptural pendant", sizes: ["M"], price: "On request", desc: "A nested, organic pendant form — texture you want to look up at.", use: "Lounges and reading rooms." },
  { id: "BSI-018", collection: "anga", name: "Halo", form: "Dappled-glow pendant", sizes: ["M"], price: "On request", desc: "An open weave that scatters a dappled halo of light across the ceiling.", use: "Bedrooms and intimate dining." },
  { id: "BSI-019", collection: "anga", name: "Drop", form: "Woven pendant", sizes: ["M"], price: "On request", desc: "A single graceful drop — the quietest way to mark a table.", use: "Kitchen islands and bistros." },
  { id: "BSI-020", collection: "anga", name: "Grand", form: "Oversized ceiling light", sizes: ["XL"], price: "On request", desc: "An oversized woven ceiling light built to hold a large volume.", use: "Banquet halls and lobbies." },
  { id: "BSI-021", collection: "anga", name: "Wide", form: "Wide-span ceiling light", sizes: ["XL"], price: "On request", desc: "A wide-span form that spreads light evenly across broad rooms.", use: "Open-plan living and dining." },
  { id: "BSI-022", collection: "anga", name: "Statement", form: "Anchor ceiling light", sizes: ["XL"], price: "On request", desc: "An anchor ceiling piece designed to be the room's defining gesture.", use: "Hotel lobbies and atriums." },
  { id: "BSI-023", collection: "anga", name: "Loom", form: "Grand-entry ceiling light", sizes: ["XL"], price: "On request", desc: "A grand woven form for first impressions — the loom made luminous.", use: "Entrances and reception halls." },
  { id: "BSI-024", collection: "anga", name: "Canopy", form: "High-impact ceiling light", sizes: ["XL"], price: "On request", desc: "A high-impact canopy of sisal that crowns the spaces beneath it.", use: "Grand interiors and event spaces." },
  // MWANGA
  { id: "BSI-025", collection: "mwanga", name: "Arc", form: "Tiered wall light", sizes: ["M"], price: "On request", desc: "A tiered wall light that throws a soft arc of glow up the wall.", use: "Hallways and feature walls." },
  { id: "BSI-026", collection: "mwanga", name: "Frame", form: "Sculptural wall accent", sizes: ["M"], price: "On request", desc: "A sculptural woven frame that lights and decorates in one move.", use: "Lounges and gallery walls." },
  { id: "BSI-027", collection: "mwanga", name: "Fold", form: "Globe-form wall light", sizes: ["M"], price: "On request", desc: "A half-globe wall light with a folded weave — gentle, rounded light.", use: "Bedrooms and corridors." },
  { id: "BSI-028", collection: "mwanga", name: "Mini", form: "Cylinder wall light", sizes: ["S"], price: "On request", desc: "A compact woven cylinder for tight walls that still want warmth.", use: "Powder rooms and nooks." },
  { id: "BSI-029", collection: "mwanga", name: "Bold", form: "Rectangular sconce", sizes: ["S"], price: "On request", desc: "A confident rectangular sconce — graphic and grounded.", use: "Stairwells and entry walls." },
  { id: "BSI-030", collection: "mwanga", name: "Long", form: "Half-orb wall wash", sizes: ["L"], price: "On request", desc: "An elongated half-orb that washes a generous span of wall.", use: "Corridors and lobby walls." },
  // UHAI
  { id: "BSI-031", collection: "uhai", name: "Round", form: "Round table", sizes: ["L"], price: "On request", desc: "A round woven-frame table — sisal as structure, not just shade.", use: "Lounges and breakout spaces." },
  { id: "BSI-032", collection: "uhai", name: "Stool", form: "Round table / stool", sizes: ["M"], price: "On request", desc: "A dual-purpose round stool and side table in hardwearing sisal.", use: "Bedrooms, balconies and cafés." },
  { id: "BSI-033", collection: "uhai", name: "Reflect", form: "Round woven-frame mirror", sizes: ["M"], price: "On request", desc: "A round mirror wrapped in a hand-woven sisal frame — texture around reflection.", use: "Entryways and dressing rooms." },
  { id: "BSI-034", collection: "uhai", name: "Hold", form: "Curtain holder / tie-back", sizes: ["M"], price: "On request", desc: "A woven curtain tie-back — a small, tactile detail that finishes a window.", use: "Residential and suite drapery." },
  { id: "BSI-035", collection: "uhai", name: "Accent", form: "Décor accent object", sizes: ["S"], price: "On request", desc: "A standalone woven accent object — sculpture for a shelf or table.", use: "Styling and merchandising." },
  { id: "BSI-036", collection: "uhai", name: "Centerpiece", form: "Radial décor centerpiece", sizes: ["L"], price: "On request", desc: "A radial woven centerpiece designed to hold the middle of a table.", use: "Dining tables and consoles." },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCollection(collection: CollectionKey): Product[] {
  return products.filter((p) => p.collection === collection);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  const sameCollection = products.filter(
    (p) => p.collection === product.collection && p.id !== product.id
  );
  if (sameCollection.length >= count) return sameCollection.slice(0, count);
  const rest = products
    .filter((p) => p.collection !== product.collection)
    .slice(0, count - sameCollection.length);
  return [...sameCollection, ...rest];
}

export function collectionCount(collection: CollectionKey): number {
  return products.filter((p) => p.collection === collection).length;
}

export { collections } from "@/lib/collections";
