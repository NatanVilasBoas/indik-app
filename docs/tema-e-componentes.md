# Tema e componentes

## Tema

Fica em `src/shared/theme/` e segue o Figma.

| Parte | Uso |
| --- | --- |
| `theme.colors` | Cores por função (`textPrimary`, `border`), que mudam com o tema |
| `theme.palette` | Cores fixas, iguais nos dois temas |
| `theme.gradients` | Gradientes. `null` quer dizer cor sólida naquele tema |
| `theme.map` | Cores do mapa e dos pins |
| `theme.fonts` | Famílias e tamanhos |
| `theme.mode` | `"light"` ou `"dark"` |

```ts
export const Title = styled.Text`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.UnageoSemiBold};
`;
```

Para ler ou trocar o tema:

```ts
const { mode, preference, setPreference } = useThemeMode();
setPreference("dark"); // "system" | "light" | "dark"
```

A pessoa troca em **Perfil → Aparência**. A escolha fica salva no aparelho. O padrão é seguir o sistema.

**Cor nova:** adicione na interface `ThemeColors` e nos dois temas. O TypeScript acusa se faltar em um.

## Fontes

Unageo, DM Sans e Plus Jakarta Sans. São carregadas no `ThemeProvider`, e a splash só some depois disso.

## Componentes de base

| Componente | Uso |
| --- | --- |
| `BaseButton` | Botão com variantes: `primary`, `secondary`, `ghost`, `ghostLight` e `link` |
| `CTAButton` | Botão de avançar do cadastro |
| `BaseInput`, `BasePasswordInput` | Campos de texto e senha |
| `BaseTokenInput` | Código de 6 dígitos |
| `BaseChip` | Opção de múltipla escolha |
| `BaseRadioButton` | Opção de lista |
| `GradientText` | Texto curto, de uma linha, com gradiente radial |
| `Header`, `RegisterScreen` | Topo com progresso e moldura do cadastro |
| `TabBar` | Barra de abas |
| `Icon` | Todos os ícones |

`BaseLinkInput` e `BaseValueInput` existem, mas nenhuma tela usa hoje.

## Ícones

```tsx
<Icon name="heartOutline" size={20} color="textPrimary" />
```

`color` aceita nomes de `theme.colors` e de `theme.palette`. A prop `gradient` só funciona em `homeFill`, `mapFill` e `profileFill`.

**Ícone novo:** crie o SVG em `assets/icons/`, usando `IconBase`, e registre em `src/components/Icon/index.tsx`.

## Toasts

```ts
Toast.show({ type: "success", text1: "Título", text2: "Detalhe" });
```

Tipos: `success` e `error`. Com `text2`, o título diminui. O estilo fica em `src/config/toastConfig.tsx`.
