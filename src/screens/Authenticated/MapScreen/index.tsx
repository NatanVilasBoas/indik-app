import { Camera, Map, Marker } from "@maplibre/maplibre-react-native";
import type { Place } from "@/shared/interfaces/place";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { useTheme } from "styled-components/native";
import PlacePin from "./components/PlacePin";
import { useMapPlaces } from "./hooks/useMapPlaces";
import { buildMapStyle } from "./mapStyle";
import { Container } from "./styles";

// TODO: trocar pela localização do usuário.
const BOTUCATU_CENTER: [number, number] = [-48.4451, -22.8858];
const INITIAL_ZOOM = 14.5;
const PIN_PRESS_GUARD_MS = 400;

const MapScreen = () => {
  const theme = useTheme();
  const mapStyle = useMemo(() => buildMapStyle(theme.map), [theme.map]);
  const { places, onRegionDidChange } = useMapPlaces();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // O toque no pin também chega ao mapa logo depois. Guarda a hora do
  // toque no pin para o mapa não desfazer a seleção.
  const lastPinPressAt = useRef(0);

  const handlePinPress = useCallback((place: Place) => {
    lastPinPressAt.current = Date.now();
    setSelectedId(place.id);
  }, []);

  const handleMapPress = useCallback(() => {
    if (Date.now() - lastPinPressAt.current < PIN_PRESS_GUARD_MS) return;
    setSelectedId(null);
  }, []);

  return (
    <Container>
      <Map
        style={{ flex: 1 }}
        mapStyle={mapStyle}
        logo={false}
        compass={false}
        // Sem dados de terceiros no mapa, não há crédito para mostrar.
        attribution={false}
        onRegionDidChange={onRegionDidChange}
        onPress={handleMapPress}
      >
        <Camera
          initialViewState={{ center: BOTUCATU_CENTER, zoom: INITIAL_ZOOM }}
        />
        {places.map((place) => (
          <Marker
            key={place.id}
            id={place.id}
            lngLat={place.coordinate}
            // O bico do balão aponta para o local.
            anchor="bottom"
          >
            <PlacePin
              place={place}
              selected={place.id === selectedId}
              onPress={handlePinPress}
            />
          </Marker>
        ))}
      </Map>
    </Container>
  );
};

export default MapScreen;
