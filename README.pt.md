# dsh-clinic

**Verifique um plugin do DeepSeek Harness em uma única execução: estrutura do pacote, contratos Cordis, teste de fumaça em sandbox e listas do ecossistema.**

[简体中文](README.md) · [English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [हिन्दी](README.hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-clinic?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-clinic) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-clinic/smoke.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-clinic/actions/workflows/smoke.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-clinic?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-clinic?ref=badge)

> Aviso de consolidação da cadeia de ferramentas: esta capacidade foi consolidada em `dsh-dev` (prefira `npx dsh-dev clinic` em novos fluxos); este repositório permanece para compatibilidade retroativa. Anteriormente `@perrylink/dsh-plugin-doctor`; não confunda com o pacote npm sem escopo `dsh-plugin-doctor` de outro autor.

## Visão geral

`dsh-clinic` é um verificador estático sem dependências e detector de fumaça em sandbox sem chaves para plugins do DeepSeek Harness. Ele divide a verificação em quatro grupos —`R` (estrutura do pacote), `K` (contratos Cordis v4), `D` (fumaça em sandbox descartável) e `CC` (checklists de diretório do ecossistema)— além de verificações de superfície do host `X`, produzindo veredictos de seis estados e códigos de saída determinísticos `0`–`6`.

## Início rápido

1. Instale como plugin DSH ou execute diretamente via CLI:

```sh
dsh plugin --profile web add dsh-clinic
```

2. Execute barreiras estáticas offline sem instalações ou rede:

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. Use diretamente no GitHub Actions via `action.yml` (`uses: PerryLink/dsh-clinic@main`) ou pelo workflow incluído `plugin-doctor.yml`.

## Capacidades principais

- **R | Estrutura do pacote (`R0`–`R8`)**: valida campos do manifesto, `dsh.bundle.patch`, conteúdo do tarball, `cordis.patch.yml`, exportações de entrada, escopos de dependências, `engines` e listas `files`.
- **K | Contratos Cordis (`K1`–`K16`)**: sinaliza declarações `inject` ausentes, riscos de serialização de `ctx`, timers/listeners fora de `ctx.effect`, APIs removidas da v3 e especificações de ativação aninhadas (`K15`).
- **D | Fumaça em sandbox sem chaves (`D0`–`D3`, `D9`)**: executa `npm pack`, `dsh plugin add`, `--dump-config` e inicialização headless sem chaves em um diretório temporário descartável até que `MISSING_CREDENTIAL` comprove o boot limpo.
- **CC | Checklists do ecossistema (`CC1`–`CC5`)**: verifica o registro de certificação v1, restrições de catálogo e campos `dshWorkshop`; inclui saída tri-estado `--format check` e códigos contra falso positivo (`2` para grupos desconhecidos, `6` para execuções degradadas totalmente ignoradas).

## Como funciona

![Funil de verificação de cinco vias e fluxo de códigos de saída do dsh-clinic](docs/assets/dsh-clinic-flow-v5-light.svg)

Um único motor sem dependências alimenta tanto a CLI (`doctor.mjs`) quanto o plugin do host DSH (`plugin_doctor` / `/doctor`). Os grupos estáticos `R` e `K` inspecionam `src/` (ou recorrem a `lib/`), `D` inicializa um sandbox isolado e o pior status determina o veredicto e o código de saída `0`–`6`.

## Comandos, ferramentas e interface

| Entrada | Tipo | Descrição |
| :--- | :--- | :--- |
| `dsh-clinic` | Binário CLI | Verificador de plugins sem dependências que gera relatórios humanos, JSON ou `--format check` com códigos de saída `0`–`6` |
| `plugin_doctor` | Ferramenta do modelo | Ferramenta somente leitura do host que expõe grupos degradados explicitamente |
| `/doctor` | Comando slash | Executa a verificação do plugin diretamente dentro de uma sessão DSH |
| `action.yml` | GitHub Action | Barreira CI pronta para uso com suporte a `only: R,K` |

## Configuração

Consulte [docs/configuration.md](docs/configuration.md) para detalhes completos. O `dsh-clinic` não possui esquema Config em nível de plugin; controle o comportamento via opções de CLI e argumentos de ferramenta:

| Opção | Padrão | Descrição |
| :--- | :--- | :--- |
| `--repo <path>` | Obrigatório | Caminho do repositório do plugin ou pacote instalado |
| `--only <groups>` | Todos | Grupos separados por vírgula: `R`, `K`, `D`, `CC` (use aliases ASCII em CI) |
| `--no-smoke` | Desligado | Pula o teste dinâmico em sandbox; executa apenas grupos estáticos e checklists |
| `--dsh <version>` | Piso peer | Versão do DSH alvo para o teste em sandbox |
| `--json <path>` | Nenhum | Grava o relatório JSON em arquivo (`-` grava em stdout) |
| `--format check` | `doctor` | Emite o contrato tri-estado do ecossistema (`PASS` / `WARN` / `FAIL`) |
| `--workspace <root>` | Automático | Diretório raiz do workspace da família para `CC1`–`CC5` e `K14` |
| `--allow-degraded` | Desligado | Aceita explicitamente grupos totalmente ignorados (caso contrário sai com `6`) |
| `--no-nested-activation` | Ligado | Desativa a verificação `K15` de ativação aninhada |

## Limites de segurança, permissões e limitações conhecidas

- **Não é certificação nem auditoria de segurança**: uma aprovação apenas confirma que as verificações avaliadas não falharam; `dsh.standards` tem padrão `not-run`.
- **Zero execução no modo estático**: `R` e `K` nunca instalam nem executam o código alvo; apenas `D` executa `npm pack` e boot sem chaves em um diretório temporário descartável.
- **Migração de `@perrylink/dsh-plugin-doctor`**: remova o pacote antigo antes de adicionar `dsh-clinic` para que ambos não registrem `id: plugin-doctor`.

## Compatibilidade

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero dependências de runtime · Última verificação em `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **3,808** (2026-11-01 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-clinic); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Adote badges de CI self-service (Path A) copiando o `plugin-doctor.yml` incluído para `.github/workflows/` (veja [FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- A proveniência completa das regras e linhas de base históricas estão em [SPEC.md](SPEC.md) e [SURVEY.md](SURVEY.md).

## Perguntas frequentes

- **Por que existe o código de saída 6?** Se todas as verificações de um grupo solicitado forem puladas (ex.: sem `src/` ou `lib/`), o código `6` evita um sinal verde falso no CI.
- **Pode rodar offline no CI?** Sim — passe `--only R,K --no-smoke`.
- **O pacote `dsh-plugin-doctor` sem escopo no npm é o mesmo projeto?** Não; esse pacote pertence a outro autor. Use sempre `dsh-clinic`.

## Ecossistema e interoperabilidade

O `dsh-clinic` faz parte da família de plugins PerryLink DSH ao lado de `dsh-codemod`, `dsh-test-drive` e `dsh-score`. Veja [docs/family.md](docs/family.md) para o catálogo completo de 99 plugins.

## Desenvolvimento e licença

```sh
npm test
npm run check:readmes
```

Licença: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-clinic) · [npm](https://www.npmjs.com/package/dsh-clinic)
<!-- /automd:footer -->
