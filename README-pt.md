# dsh-clinic

**Valide um plugin DeepSeek Harness em uma única execução — da estrutura do pacote e contratos Cordis ao smoke em sandbox sem chave e listagens do ecossistema.**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Aviso de ferramentas: essas verificações também estão no CLI unificado `dsh-dev` (`npx dsh-dev clinic`); este repositório permanece como entrada compatível. Não confunda com o pacote npm não relacionado `dsh-plugin-doctor`.

### Primeiro teste após instalar

> Execute `/doctor ./my-plugin` ou chame `plugin_doctor` para rodar a checagem estática `R` (estrutura do pacote) e `K` (contratos Cordis v4 + 0.4.1 PTC).

## Visão geral

`dsh-clinic` é um detector estático sem dependências e verificador de smoke em sandbox sem chave para plugins DeepSeek Harness. Divide a validação em quatro grupos (`R`, `K`, `D`, `CC`) mais o contrato de host `X`, emitindo seis estados e códigos de saída determinísticos (`0`–`6`).

## Início rápido

1. Instale como plugin DSH ou execute via CLI:

```sh
dsh plugin --profile web add dsh-clinic
```

2. Rode os gates estáticos offline:

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. Use no GitHub Actions com `action.yml` ou `plugin-doctor.yml`.

## Recursos principais

- **R | Estrutura do pacote (`R0`–`R9`)**: Verifica metadados, `dsh.bundle.patch`, tarball, `cordis.patch.yml`, exports, Node `^24.22.3 || >=26.13.1` (`R6`), `files` e higiene de instalação (`R9`).
- **K | Contratos Cordis (`K1`–`K17`)**: Detecta `inject` ausente, serialização de `ctx`, listeners fora de `ctx.effect`, APIs v3 (`K7`), waterfall `next()` (`K10`), colisão de nomes reservados (`K11`), activation spec aninhados (`K15`) e liberação em hot-reload (`K17`).
- **D | Smoke em sandbox sem chave (`D0`–`D3`, `D9`)**: Executa `npm pack`, `dsh plugin add`, `--dump-config` e boot headless em diretório descartável.
- **CC | Ecossistema (`CC1`–`CC5`) e X | Contrato de host (`X1`–`X5`)**: Suporta `--format check` e evita falso positivo silencioso (grupo desconhecido sai com `2`; grupo inteiro não executado sai com `6`).

## Como funciona

![Funil de verificação de cinco faixas e códigos de saída do dsh-clinic](docs/assets/dsh-clinic-flow-v5-light.svg)

Um único motor alimenta o CLI (`doctor.mjs`) e o host (`plugin_doctor` e `/doctor`), definindo o código de saída `0`–`6` pelo pior status.

## Comandos, ferramentas e interface

| Entrada | Tipo | Descrição |
| :--- | :--- | :--- |
| `dsh-clinic` | Comando CLI | Emite relatório legível, JSON ou contrato de três estados com códigos `0`–`6` |
| `plugin_doctor` | Ferramenta | Verificador somente leitura no host que sinaliza grupos degradados |
| `/doctor` | Comando slash | Dispara autoverificação no chat e retorna o relatório completo |
| `action.yml` | GitHub Action | Gate pronto para CI |

## Configuração

Detalhes completos em [docs/configuration.md](docs/configuration.md). Controlado por flags CLI e argumentos de ferramenta:

| Parâmetro | Padrão | Descrição |
| :--- | :--- | :--- |
| `--repo <path>` | Obrigatório | Caminho do repositório de plugin a verificar |
| `--only <groups>` | Todos | Seleciona grupos: `R`, `K`, `D`, `CC` |
| `--no-smoke` | Desligado | Pula o smoke em sandbox e executa apenas checagens estáticas |
| `--dsh <version>` | Piso peer | Versão de host usada no smoke |
| `--json <path>` | Nenhum | Grava relatório JSON em arquivo (`-` para stdout) |
| `--format check` | `doctor` | Visão de contrato de três estados (`PASS` / `WARN` / `FAIL`) |
| `--workspace <root>` | Auto | Raiz do workspace familiar (`CC1`–`CC5` e `K14`) |
| `--allow-degraded` | Desligado | Aceita explicitamente grupo inteiro não executado (senão sai com `6`) |
| `--no-nested-activation` | Ligado | Desativa verificação `K15` de activation spec aninhados |

## Limites de segurança, permissões e limitações

- **Não é certificação oficial**: `pass` indica apenas ausência de falhas nos checks.
- **Sem execução de código de terceiros em modo estático**: `R` e `K` fazem apenas leitura.
- **Nota de migração**: Remova `@perrylink/dsh-plugin-doctor` antes de instalar `dsh-clinic` para evitar conflito de `id: plugin-doctor`.

## Compatibilidade

DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Zero dependências em tempo de execução

## Extensões e uso avançado

- Copie `plugin-doctor.yml` para `.github/workflows/` para badges próprios de CI (veja [FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- Consulte [SPEC.md](SPEC.md) e [SURVEY.md](SURVEY.md) para a proveniência das regras.

## FAQ

- **Por que o código de saída 6 importa?** Impede que uma execução vazia apareça verde no CI.
- **Funciona offline no CI?** Sim, com `--only R,K --no-smoke`.
- **`dsh-plugin-doctor` é o mesmo pacote?** Não; use sempre `dsh-clinic`.

## Ecossistema e interoperabilidade

`dsh-clinic` integra a família DSH da PerryLink junto a `dsh-codemod`, `dsh-test-drive` e `dsh-score`. Catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm run check
```

Licença: [Apache-2.0](LICENSE).
