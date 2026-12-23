import { useGetPlacesQuery } from "@/services/endpoints/places";
import type { MapBounds } from "@/shared/interfaces/place";
import type { ViewStateChangeEvent } from "@maplibre/maplibre-react-native";
import { useCallback, useState } from "react";
import type { NativeSyntheticEvent } from "react-native";

/** Abaixo desse zoom a área é grande demais para buscar locais. */
const MIN_ZOOM_TO_FETCH = 13;

/** Tamanho da grade (em graus, ~1 km) usada para arredondar a área. */
const GRID = 0.01;

/**
 * Arredonda a área para fora, na grade. Pequenos movimentos do mapa
 * geram a mesma área, então o RTK Query reaproveita o cache.
 */
const snapBounds = ([west, south, east, north]: MapBounds): MapBounds => [
  Math.floor(west / GRID) * GRID,
  Math.floor(south / GRID) * GRID,
  Math.ceil(east / GRID) * GRID,
  Math.ceil(north / GRID) * GRID,
];

const sameBounds = (a: MapBounds | null, b: MapBounds) =>
  !!a && a.every((value, index) => Math.abs(value - b[index]) < GRID / 2);

/** Busca os locais da área visível sempre que o mapa para de mexer. */
export const useMapPlaces = () => {
  const [bounds, setBounds] = useState<MapBounds | null>(null);

  const onRegionDidChange = useCallback(
    ({ nativeEvent }: NativeSyntheticEvent<ViewStateChangeEvent>) => {
      if (nativeEvent.zoom < MIN_ZOOM_TO_FETCH) return;

      const next = snapBounds(nativeEvent.bounds);
      setBounds((current) => (sameBounds(current, next) ? current : next));
    },
    [],
  );

  // `data` mantém os pins antigos enquanto a nova área carrega.
  const {
    data: places = [],
    isFetching,
    isError,
  } = useGetPlacesQuery({ bounds: bounds as MapBounds }, { skip: !bounds });

  return { places, isFetching, isError, onRegionDidChange };
};
