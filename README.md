# Indika

App mobile que recomenda o que fazer na cidade: cafés, restaurantes, bares, esportes e eventos, de acordo com o gosto e a rotina de cada pessoa. A primeira cidade é Botucatu (SP).

Feito com React Native e Expo, para iOS e Android. **Em desenvolvimento:** veja [o que já funciona](docs/telas.md).

## O que já tem

- Login com e-mail e senha, sessão salva no aparelho e renovação automática do token
- Cadastro em 11 passos, com validação e barra de progresso
- Home com carrossel, categorias e recomendações (dados de exemplo)
- Perfil com logout
- Tema claro e escuro, seguindo o sistema ou a escolha do usuário
- Base da tela de mapa, com pins próprios (falta definir o provedor do mapa)

## Tecnologias

| Área | Escolha |
| --- | --- |
| Base | Expo SDK 58, React Native 0.88, React 19 (com React Compiler), TypeScript |
| Navegação | Expo Router (rotas por arquivo, tipadas) |
| Estado e API | Redux Toolkit e RTK Query |
| Estilo | styled-components, com tema tipado |
| Formulário | React Hook Form e Yup |
| Animação | Reanimated |
| Dados sensíveis | Expo SecureStore |
| Mapa | MapLibre React Native |

## Como rodar

Você precisa de Node.js, npm e do ambiente nativo: Xcode com CocoaPods (iOS) ou Android Studio (Android).

> O **Expo Go não serve**: o projeto usa módulos nativos, como o MapLibre. É preciso gerar um build de desenvolvimento.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o `.env` a partir do exemplo e preencha:

   ```bash
   cp .env.example .env
   ```

   | Variável | Para que serve |
   | --- | --- |
   | `EXPO_PUBLIC_API_URL` | Endereço da API. Obrigatória: sem ela o app não abre. |
   | `EXPO_PUBLIC_MOCK_AUTH` | `true` usa login e perfil falsos. Só vale em desenvolvimento. |

   Variáveis `EXPO_PUBLIC_` vão dentro do app e podem ser lidas por qualquer pessoa. Nunca ponha segredos nelas.

3. Gere o build e abra o app:

   ```bash
   npm run ios
   # ou
   npm run android
   ```

Depois do primeiro build, `npm run dev-client` basta. Gere outro build quando instalar um pacote nativo ou mudar o `app.json`.

**Sem acesso à API?** Com `EXPO_PUBLIC_MOCK_AUTH=true`, qualquer e-mail e senha entram. O login demora uns 10 segundos, porque o mock simula uma rede lenta.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run ios` / `npm run android` | Gera o build nativo e abre o app |
| `npm run dev-client` | Inicia só o Metro, para um build já instalado |
| `npm run prebuild` | Gera as pastas `ios/` e `android/` |
| `npm run lint` | Roda o ESLint |
| `npx tsc --noEmit` | Confere os tipos |

`ios/` e `android/` são geradas pelo Expo e não ficam no git. Mudança nativa vai no `app.json` ou em `plugins/`.

## Documentação

- [Arquitetura](docs/arquitetura.md): pastas, navegação, estado e convenções
- [Telas](docs/telas.md): o que cada tela faz e o que falta
- [API e autenticação](docs/api-e-autenticacao.md): rotas, sessão, cadastro e mock
- [Tema e componentes](docs/tema-e-componentes.md): cores, ícones e componentes de base
- [Mapa](docs/mapa.md): como está montado e a decisão em aberto

## Problemas comuns

- **`EXPO_PUBLIC_API_URL não definida`**: falta o `.env`. Depois de criar, reinicie o Metro.
- **iOS bloqueia a API em HTTP**: builds Debug liberam HTTP pelo plugin `plugins/withDevHttp.js`. Em Release, a API precisa de HTTPS.
- **`pod install` falha com erro de encoding**: rode com `LANG=en_US.UTF-8`.
