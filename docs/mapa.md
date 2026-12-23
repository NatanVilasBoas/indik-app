# Mapa

**Situação:** a tela existe, mas mostra só a cor de fundo. Falta escolher de onde vêm o desenho das ruas e a lista de locais.

## O que está pronto

| Parte | Arquivo |
| --- | --- |
| Tela, com seleção de pin | `src/screens/Authenticated/MapScreen/index.tsx` |
| Pin com ícone, nota e preço | `MapScreen/components/PlacePin/` |
| Categorias: restaurante, bar e evento | `MapScreen/placeCategories.ts` |
| Busca pela área visível | `MapScreen/hooks/useMapPlaces.ts` |
| Estilo do mapa | `MapScreen/mapStyle.ts` |
| Tipo `Place` | `src/shared/interfaces/place.ts` |
| Cores do Figma, claro e escuro | `theme.map` |

O mapa abre fixo no centro de Botucatu.

## Como os locais chegam na tela

1. O mapa para de mexer e informa a área visível.
2. `useMapPlaces` ignora zoom menor que 13 e arredonda a área (cerca de 1 km), para reaproveitar o cache.
3. `getPlaces` devolve uma lista de `Place`. **Hoje ela é sempre vazia.**
4. A tela desenha um `PlacePin` por local. Sem nota, o pin mostra o nome; sem preço, a categoria.

A tela só conhece o tipo `Place`. Para ligar uma fonte, troque o `queryFn` em `src/services/endpoints/places.ts`.

## Decisão em aberto

| Opção | A favor | Contra |
| --- | --- | --- |
| **Google Maps e Places** | Já traz nota, foto e preço | Pago e exige trocar o MapLibre |
| **Back-end próprio, com MapLibre** | Controle dos dados e aproveita o código atual | É preciso cadastrar os locais e escolher quem fornece o desenho do mapa |

Pontos para conferir nos termos e preços atuais antes de decidir:

- O Google não permite mostrar dados do Places em mapa de outra empresa. Por isso, usar o Places leva a usar também o mapa do Google.
- Há limites para guardar dados do Places no nosso banco.
- A chave deve ser restrita e ficar fora do git. O ideal é o back-end chamar o Places.

OpenStreetMap (locais) e OpenFreeMap (ruas) foram testados e removidos. O servidor público de busca de locais caía com frequência, e havia poucos locais cadastrados em Botucatu.

## Próximos passos

1. Escolher o provedor.
2. Ligar `getPlaces` e desenhar as ruas.
3. Usar a localização da pessoa.
4. Avisar quando a busca falhar.
5. Fazer busca, filtros, lista "Perto de você" e card do local, que já estão no Figma.
6. Agrupar pins próximos.
