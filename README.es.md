# dsh-clinic

**Verifica un plugin de DeepSeek Harness en una sola ejecución: estructura del paquete, contratos Cordis, prueba de humo en sandbox y listas del ecosistema.**

[简体中文](README.md) · [English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [हिन्दी](README.hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-clinic?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-clinic) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-clinic/smoke.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-clinic/actions/workflows/smoke.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-clinic?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-clinic?ref=badge)

> Aviso de consolidación de herramientas: esta capacidad está integrada en `dsh-dev` (se recomienda `npx dsh-dev clinic` para nuevos flujos); este repositorio se mantiene por compatibilidad histórica. Anteriormente `@perrylink/dsh-plugin-doctor`; no confundir con el paquete npm sin ámbito `dsh-plugin-doctor` de otro autor.

## Descripción general

`dsh-clinic` es un verificador estático sin dependencias y detector de humo en sandbox sin claves para plugins de DeepSeek Harness. Divide la verificación en cuatro grupos —`R` (estructura del paquete), `K` (contratos Cordis v4), `D` (prueba de humo en sandbox desechable) y `CC` (listas de directorio del ecosistema)— más comprobaciones de superficie de host `X`, devolviendo veredictos de seis estados y códigos de salida deterministas `0`–`6`.

## Inicio rápido

1. Instala como plugin de DSH o ejecútalo directamente como CLI:

```sh
dsh plugin --profile web add dsh-clinic
```

2. Ejecuta compuertas estáticas sin conexión, sin instalaciones ni red:

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. Úsalo directamente en GitHub Actions mediante `action.yml` (`uses: PerryLink/dsh-clinic@main`) o el flujo incluido `plugin-doctor.yml`.

## Capacidades principales

- **R | Estructura del paquete (`R0`–`R8`)**: valida campos del manifiesto, `dsh.bundle.patch`, contenido del tarball, `cordis.patch.yml`, exportaciones de entrada, alcance de dependencias, `engines` y listas blancas `files`.
- **K | Contratos Cordis (`K1`–`K16`)**: detecta declaraciones `inject` faltantes, riesgos de serialización de `ctx`, temporizadores/listeners fuera de `ctx.effect`, APIs eliminadas de v3 y especificaciones de activación anidadas (`K15`).
- **D | Humo en sandbox sin claves (`D0`–`D3`, `D9`)**: ejecuta `npm pack`, `dsh plugin add`, `--dump-config` y arranque sin cabeza ni claves en un directorio temporal hasta que `MISSING_CREDENTIAL` demuestre un arranque limpio.
- **CC | Listas del ecosistema (`CC1`–`CC5`)**: comprueba el registro de certificación v1, restricciones de catálogo y campos `dshWorkshop`; incluye salida tri-estado `--format check` y códigos anti-falso-positivo (`2` para grupos desconocidos, `6` para ejecuciones degradadas totalmente omitidas).

## Cómo funciona

![Embudo de verificación de cinco vías y flujo de códigos de salida de dsh-clinic](docs/assets/dsh-clinic-flow-v5-light.svg)

Un único motor sin dependencias impulsa tanto la CLI (`doctor.mjs`) como el plugin de host DSH (`plugin_doctor` / `/doctor`). Los grupos estáticos `R` y `K` inspeccionan `src/` (o recurren a `lib/`), `D` arranca un sandbox aislado y el peor estado determina el veredicto y el código de salida `0`–`6`.

## Comandos, herramientas e interfaz

| Entrada | Tipo | Descripción |
| :--- | :--- | :--- |
| `dsh-clinic` | Binario CLI | Verificador de plugins sin dependencias que emite informes legibles, JSON o `--format check` con códigos de salida `0`–`6` |
| `plugin_doctor` | Herramienta del modelo | Herramienta de host de solo lectura que muestra explícitamente los grupos degradados |
| `/doctor` | Comando slash | Ejecuta la verificación de plugins directamente dentro de una sesión DSH |
| `action.yml` | GitHub Action | Compuerta CI lista para usar compatible con `only: R,K` |

## Configuración

Consulta [docs/configuration.md](docs/configuration.md) para los detalles completos. `dsh-clinic` no tiene un esquema Config a nivel de plugin; su comportamiento se controla mediante opciones de CLI y argumentos de herramienta:

| Opción | Valor predeterminado | Descripción |
| :--- | :--- | :--- |
| `--repo <path>` | Obligatorio | Ruta del repositorio del plugin o paquete instalado |
| `--only <groups>` | Todos | Grupos separados por comas: `R`, `K`, `D`, `CC` (usa alias ASCII en CI) |
| `--no-smoke` | Desactivado | Omite el humo dinámico en sandbox; ejecuta solo grupos estáticos y listas |
| `--dsh <version>` | Piso peer | Versión de DSH destino para el humo en sandbox |
| `--json <path>` | Ninguno | Escribe el informe JSON en un archivo (`-` escribe a stdout) |
| `--format check` | `doctor` | Emite el contrato tri-estado del ecosistema (`PASS` / `WARN` / `FAIL`) |
| `--workspace <root>` | Automático | Directorio raíz del espacio de trabajo familiar para `CC1`–`CC5` y `K14` |
| `--allow-degraded` | Desactivado | Acepta explícitamente grupos totalmente omitidos (si no, sale con `6`) |
| `--no-nested-activation` | Activado | Desactiva la comprobación `K15` de activación anidada |

## Límites de seguridad, permisos y limitaciones conocidas

- **No es una certificación ni auditoría de seguridad**: un pase solo certifica que las comprobaciones evaluadas no fallaron; `dsh.standards` toma por defecto `not-run`.
- **Cero ejecución en modo estático**: `R` y `K` nunca instalan ni ejecutan código objetivo; solo `D` ejecuta `npm pack` y arranque sin claves en un directorio temporal desechable.
- **Migración desde `@perrylink/dsh-plugin-doctor`**: desinstala el paquete heredado antes de añadir `dsh-clinic` para que ambos no registren `id: plugin-doctor`.

## Compatibilidad

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Cero dependencias de ejecución · Última verificación en `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **3,808** (2026-11-01 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-clinic); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Adopta insignias CI de autoservicio (Path A) copiando el `plugin-doctor.yml` incluido en `.github/workflows/` (consulta [FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- La procedencia completa de reglas y líneas base históricas están en [SPEC.md](SPEC.md) y [SURVEY.md](SURVEY.md).

## Preguntas frecuentes

- **¿Por qué existe el código de salida 6?** Si todas las comprobaciones de un grupo solicitado se omiten (por ejemplo, sin `src/` ni `lib/`), el código `6` evita un verde falso en CI.
- **¿Puede ejecutarse sin conexión en CI?** Sí, pasa `--only R,K --no-smoke`.
- **¿El paquete `dsh-plugin-doctor` en npm es el mismo proyecto?** No; ese paquete pertenece a otro autor. Usa siempre `dsh-clinic`.

## Ecosistema e interoperabilidad

`dsh-clinic` forma parte de la familia de plugins PerryLink DSH junto con `dsh-codemod`, `dsh-test-drive` y `dsh-score`. Consulta [docs/family.md](docs/family.md) para el catálogo completo de 99 plugins.

## Desarrollo y licencia

```sh
npm test
npm run check:readmes
```

Licencia: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-clinic) · [npm](https://www.npmjs.com/package/dsh-clinic)
<!-- /automd:footer -->
