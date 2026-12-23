/** Categorias de local mostradas no mapa. */
export type PlaceCategory = "restaurant" | "bar" | "event";

/** Coordenada no formato do MapLibre: [longitude, latitude]. */
export type LngLat = [longitude: number, latitude: number];

/** Área visível do mapa: [oeste, sul, leste, norte]. */
export type MapBounds = [
  west: number,
  south: number,
  east: number,
  north: number,
];

/**
 * Local do app. Modelo próprio, sem depender da fonte de dados.
 */
export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  coordinate: LngLat;
  address: string | null;
  /** Nota de 0 a 5. `null` quando a fonte não informa. */
  rating: number | null;
  /** Faixa de preço em reais. `null` quando a fonte não informa. */
  priceRange: { min: number; max: number } | null;
}
