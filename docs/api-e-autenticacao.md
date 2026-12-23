# API e autenticação

O endereço vem de `EXPO_PUBLIC_API_URL`. As chamadas passam pelo RTK Query, em `src/services/api.ts`.

## Rotas usadas

| Método | Rota | Hook | Mock |
| --- | --- | --- | --- |
| POST | `/auth/signin` | `useSignInMutation` | Sim |
| POST | `/auth/refresh` | Interno | Não |
| GET | `/auth/logout` | `useLogoutMutation` | Não |
| POST | `/user` | `useCreateUserMutation` | Não |
| GET | `/user/profile` | `useLazyGetProfileQuery` | Sim |

`useGetPlacesQuery` existe, mas não chama a API: devolve lista vazia. Veja [Mapa](mapa.md).

A API responde `{ statusCode, message, data }`. Os endpoints entregam só o `data`.

## Sessão

1. **Login:** guarda os tokens no Redux. Um listener os salva no SecureStore.
2. **Abertura do app:** `useRestoreSession` lê os tokens salvos e busca o perfil. Se der certo, vai para a Home. Se der erro, apaga a sessão, **mesmo que seja só falta de internet**.
3. **Token vencido:** ao receber 401, o app renova o token e repete a chamada. Se várias chamadas falharem juntas, todas esperam a mesma renovação.
4. **Renovação recusada:** a sessão é apagada. O app ainda não leva a pessoa de volta ao login sozinho.
5. **Logout:** avisa a API e apaga tokens e cache. A sessão local termina mesmo se a API falhar.

## Cadastro

`buildCreateUserPayload`, em `src/shared/utils/register.ts`, monta o corpo do `POST /user`:

| Campo | Origem |
| --- | --- |
| `firstName`, `lastName` | Nome digitado, separado no primeiro espaço |
| `email` | Sem espaços e em minúsculas |
| `phone` | Só números |
| `birthday` | De `dd/mm/aaaa` para ISO 8601, em UTC |
| `password` | Como digitada |

## Erros

`getApiErrorMessage(error, padrão)` transforma o erro em texto para a pessoa. Cobre falta de conexão, tempo esgotado (15 s) e as mensagens da API.

## Mock de login

Com `EXPO_PUBLIC_MOCK_AUTH=true`, login e perfil usam `src/services/mocks/auth.ts`:

- Aceita qualquer e-mail e senha.
- Cada resposta demora 5 segundos (`MOCK_DELAY_MS`).
- Nunca liga em build de produção.
- As outras rotas continuam indo para a API. O logout chama a API com um token falso; ela pode recusar, mas a sessão local termina do mesmo jeito.
