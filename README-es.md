# dsh-clinic

**Verifica un plugin de DeepSeek Harness en una sola ejecución: desde la estructura del paquete y los contratos Cordis hasta el arranque en sandbox sin clave y las listas del ecosistema.**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Aviso de herramientas: estas capacidades también están integradas en el CLI unificado `dsh-dev` (`npx dsh-dev clinic`); este repositorio sigue como punto de entrada compatible. No confundir con el paquete npm no relacionado `dsh-plugin-doctor`.

### Primera prueba tras instalar

> Ejecuta `/doctor ./my-plugin` o llama a `plugin_doctor` para ejecutar la revisión estática `R` (estructura del paquete) y `K` (contratos Cordis v4 + 0.4.1 PTC).

## Descripción

`dsh-clinic` es un detector estático sin dependencias y verificador de arranque en sandbox sin clave para plugins de DeepSeek Harness. Organiza la validación en cuatro grupos (`R`, `K`, `D`, `CC`) más el contrato de host `X`, emitiendo seis estados y siete códigos de salida deterministas (`0`–`6`).

## Inicio rápido

1. Instala como plugin DSH o ejecútalo como CLI:

```sh
dsh plugin --profile web add dsh-clinic
```

2. Ejecuta los controles estáticos sin conexión:

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. Úsalo en GitHub Actions mediante `action.yml` o `plugin-doctor.yml`.

## Capacidades clave

- **R | Estructura del paquete (`R0`–`R9`)**: Verifica metadatos, `dsh.bundle.patch`, tarball, `cordis.patch.yml`, exports, línea base Node `^24.22.3 || >=26.13.1` (`R6`), `files` e higiene de instalación (`R9`).
- **K | Contratos Cordis (`K1`–`K17`)**: Detecta `inject` sin declarar, serialización de `ctx`, listeners fuera de `ctx.effect`, APIs v3 (`K7`), waterfall `next()` (`K10`), nombres de herramientas reservados (`K11`), activation spec anidados (`K15`) y liberación en hot-reload (`K17`).
- **D | Arranque en sandbox sin clave (`D0`–`D3`, `D9`)**: Ejecuta `npm pack`, `dsh plugin add`, `--dump-config` y arranque headless en un directorio desechable.
- **CC | Listas del ecosistema (`CC1`–`CC5`) y X | Contrato de host (`X1`–`X5`)**: Soporta `--format check` y evita aprobaciones silenciosas (grupo desconocido sale con `2`; grupo completo sin ejecutar sale con `6`).

## Cómo funciona

![Embudo de verificación de cinco carriles y códigos de salida de dsh-clinic](docs/assets/dsh-clinic-flow-v5-light.svg)

Un solo motor impulsa tanto el CLI (`doctor.mjs`) como el lado host (`plugin_doctor` y `/doctor`); el estado más grave determina el código de salida `0`–`6`.

## Comandos, herramientas e interfaz

| Entrada | Tipo | Descripción |
| :--- | :--- | :--- |
| `dsh-clinic` | Comando CLI | Emite informe legible, JSON o contrato de tres estados con códigos `0`–`6` |
| `plugin_doctor` | Herramienta | Verificador de solo lectura en el host que marca explícitamente grupos degradados |
| `/doctor` | Comando slash | Dispara la autocomprobación en el chat y devuelve el informe completo |
| `action.yml` | GitHub Action | Acción de puerta CI lista para usar |

## Configuración

Consulta [docs/configuration.md](docs/configuration.md). Se controla mediante banderas CLI y parámetros de herramienta:

| Parámetro | Por defecto | Descripción |
| :--- | :--- | :--- |
| `--repo <path>` | Obligatorio | Ruta del repositorio de plugin a verificar |
| `--only <groups>` | Todos | Selecciona grupos: `R`, `K`, `D`, `CC` |
| `--no-smoke` | Desactivado | Omite la prueba en sandbox y ejecuta solo verificación estática |
| `--dsh <version>` | Mínimo peer | Versión de host usada en la prueba de arranque |
| `--json <path>` | Ninguno | Escribe el informe JSON en archivo (`-` para stdout) |
| `--format check` | `doctor` | Vista de contrato de tres estados (`PASS` / `WARN` / `FAIL`) |
| `--workspace <root>` | Automático | Raíz del workspace familiar (`CC1`–`CC5` y `K14`) |
| `--allow-degraded` | Desactivado | Acepta explícitamente un grupo completo sin ejecutar (si no, sale con `6`) |
| `--no-nested-activation` | Activado | Desactiva la comprobación `K15` de activation spec anidados |

## Límites de seguridad, permisos y limitaciones

- **No es certificación oficial**: `pass` solo indica que las comprobaciones no fallaron.
- **Sin ejecución de código de terceros en modo estático**: `R` y `K` solo leen archivos.
- **Nota de migración**: Desinstala `@perrylink/dsh-plugin-doctor` antes de instalar `dsh-clinic` para evitar conflicto en `id: plugin-doctor`.

## Compatibilidad

DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Cero dependencias en tiempo de ejecución

## Extensiones y uso avanzado

- Copia `plugin-doctor.yml` a `.github/workflows/` para insignias CI propias (ver [FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- Consulta [SPEC.md](SPEC.md) y [SURVEY.md](SURVEY.md) para la trazabilidad completa de reglas.

## FAQ

- **¿Por qué importa el código de salida 6?** Evita que una ejecución donde todo el grupo se omitió aparezca en verde en CI.
- **¿Funciona sin conexión en CI?** Sí, usando `--only R,K --no-smoke`.
- **¿`dsh-plugin-doctor` es el mismo paquete?** No; usa siempre `dsh-clinic`.

## Ecosistema e interoperabilidad

`dsh-clinic` pertenece a la familia DSH de PerryLink y se integra con `dsh-codemod`, `dsh-test-drive` y `dsh-score`. Catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm run check
```

Licencia: [Apache-2.0](LICENSE).
