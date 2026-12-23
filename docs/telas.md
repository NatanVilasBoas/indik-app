# Telas

Situação em dezembro de 2026.

| Tela | Visual | Dados |
| --- | --- | --- |
| Login | Pronto | API ou mock |
| Cadastro | Pronto | API, com pendências |
| Home | Pronto | De exemplo |
| Mapa | Só o fundo | Nenhum |
| Perfil | Pronto | Nome vem da API; o resto é fixo |

## Login

Entra com e-mail e senha, carrega o perfil e vai para a Home. Se já houver sessão salva, entra direto.

**Falta:** "Esqueci minha senha", "Entrar com Google" e "Entrar com Apple" aparecem, mas não fazem nada.

## Cadastro

| Passo | Regra |
| --- | --- |
| 1. E-mail | Precisa ter `@` e `.` |
| 2. Código do e-mail | 6 dígitos |
| 3. Nome | Primeiro nome com 2 letras ou mais |
| 4. Celular | Celular brasileiro completo, com DDD |
| 5. Nascimento | Data real, de 18 a 100 anos |
| 6 a 9. Música, comida, bebida e tempo livre | Pelo menos uma opção |
| 10. Dias da semana | Pelo menos um |
| 11. Senha | 8 caracteres, maiúscula, minúscula, símbolo e 2 números |

A conta só é criada no último passo.

**Falta:**

- **Código do e-mail:** qualquer código passa, nada é enviado e o e-mail mostrado na tela é fixo.
- **Preferências e dias:** são coletados, mas não vão para a API.
- **Sobrenome:** é opcional no app, mas a API recusa o cadastro sem ele.

## Home

Carrossel com indicador de página, busca, categorias e "Feitos para você". Os dados vêm de `src/shared/mocks/home.ts`.

**Falta:** a busca não aceita texto, e tocar em cards, categorias ou favoritos não faz nada. O sino troca o tema (sistema, claro, escuro). É provisório.

## Mapa

Mostra só a cor de fundo, porque o provedor ainda não foi escolhido. Veja [Mapa](mapa.md).

## Perfil

Mostra nome e iniciais do usuário, atalhos, dias em que costuma sair e o menu. "Sair da conta" encerra a sessão.

**Falta:** "Pessoa noturna" e os dias marcados são fixos. Fora o "Sair da conta", os botões não fazem nada.
