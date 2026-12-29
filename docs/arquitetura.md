# Arquitetura

## Pastas

```
src/
  app/          Rotas do Expo Router. Só ligam a URL à tela.
  screens/      Telas. Cada uma com index.tsx e styles.ts, e, se precisar, components/ e hooks/.
  components/   Componentes usados por mais de uma tela.
  services/     API: RTK Query, tipos, mocks e armazenamento dos tokens.
  store/        Redux: slices, listeners e hooks tipados.
  providers/    ThemeProvider (tema, fontes e splash).
  shared/       Tema, interfaces, formatadores e dados de exemplo.
  config/       Variáveis de ambiente e toasts.
  devtools/     Reactotron, só em desenvolvimento.
assets/         Fontes, imagens e ícones (SVG como componente).
plugins/        Config plugins do Expo.
```

O atalho `@/` aponta para `src/`.

## Navegação

| Rota | Tela |
| --- | --- |
| `/` | Login |
| `/register/*` | Cadastro, um arquivo por passo |
| `/authenticated` | Home |
| `/authenticated/map` | Mapa |
| `/authenticated/profile` | Perfil |
| `/edit-profile` | Editar perfil, por cima das abas |

- Home, Mapa e Perfil ficam em abas, com uma `TabBar` própria.
- No cadastro, a rota decide o próximo passo e o passa para a tela em `handleContinue`. A tela não conhece a ordem do fluxo. A barra de progresso vem de `stepByRoute`, em `src/app/register/_layout.tsx`.
- **As rotas de `/authenticated` e a `/edit-profile` ainda não são protegidas.** Um deep link abre a tela sem login.

## Estado

| Parte do store | Conteúdo |
| --- | --- |
| `auth` | Tokens e usuário |
| `register` | Respostas do cadastro, até o envio |
| `preferences` | Gostos editados no perfil, só em memória |
| `api` | Cache do RTK Query |

`store/listeners.ts` cuida dos efeitos da sessão: salva os tokens quando mudam e, no logout, limpa os tokens e o cache.

Use `useAppSelector` e `useAppDispatch`, que já são tipados.

## Convenções

- **Tela nova:** crie em `screens/` e deixe o arquivo em `app/` só com a chamada.
- **Endpoint novo:** use `api.injectEndpoints` em `services/endpoints/`.
- **Cor:** use `theme.colors`, nunca o valor direto. Exceção: cor igual nos dois temas, que vem de `theme.palette`.
- **Prop só de estilo:** prefixo `$` (ex.: `$selected`), para não vazar para o componente nativo.
- **Dado falso:** marque com `TODO`, dizendo quando sai.

Ainda não há testes automatizados. Antes de abrir um PR, rode `npm run lint` e `npx tsc --noEmit`.
