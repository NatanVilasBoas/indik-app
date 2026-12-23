import type { MapBounds, Place } from "@/shared/interfaces/place";
import { api } from "../api";

export interface GetPlacesRequest {
  bounds: MapBounds;
}

export const placesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Locais dentro da área visível do mapa.
     *
     * TODO: ligar à fonte de dados quando ela for definida. Até lá devolve
     * lista vazia, sem chamada de rede. A tela só conhece o tipo `Place`,
     * então basta trocar este `queryFn`.
     */
    getPlaces: builder.query<Place[], GetPlacesRequest>({
      queryFn: () => ({ data: [] }),
    }),
  }),
});

export const { useGetPlacesQuery } = placesApi;
