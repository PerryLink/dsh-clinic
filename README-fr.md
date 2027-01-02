# dsh-clinic

**Vérifiez un plugin DeepSeek Harness en une seule exécution : structure du paquet, contrats Cordis, démarrage sandbox sans clé et contrôles d'écosystème.**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Note outillage : ces contrôles sont aussi intégrés au CLI unifié `dsh-dev` (`npx dsh-dev clinic`) ; ce dépôt reste un point d'entrée compatible. Ne pas confondre avec le paquet npm tiers `dsh-plugin-doctor`.

### Premier essai après installation

> Lancez `/doctor ./my-plugin` ou appelez `plugin_doctor` pour exécuter les contrôles statiques `R` (structure du paquet) et `K` (contrats Cordis v4 + 0.4.1 PTC).

## Présentation

`dsh-clinic` est un détecteur statique sans dépendance et un vérificateur smoke en sandbox sans clé pour les plugins DeepSeek Harness. Il couvre quatre groupes (`R`, `K`, `D`, `CC`) plus les contrats hôte `X`, avec six états et sept codes de sortie déterministes (`0`–`6`).

## Démarrage rapide

1. Installez comme plugin DSH ou lancez en CLI :

```sh
dsh plugin --profile web add dsh-clinic
```

2. Exécutez les portes statiques hors ligne :

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. Utilisez `action.yml` ou `plugin-doctor.yml` dans GitHub Actions.

## Fonctionnalités clés

- **R | Structure du paquet (`R0`–`R9`)** : Vérifie métadonnées, `dsh.bundle.patch`, tarball, `cordis.patch.yml`, exports, Node `^24.22.3 || >=26.13.1` (`R6`), `files` et hygiène d'installation (`R9`).
- **K | Contrats Cordis (`K1`–`K17`)** : Détecte `inject` manquant, sérialisation `ctx`, écouteurs hors `ctx.effect`, API v3 (`K7`), waterfall `next()` (`K10`), masquage de noms réservés (`K11`), activation spec imbriqués (`K15`) et libération hot-reload (`K17`).
- **D | Smoke sandbox sans clé (`D0`–`D3`, `D9`)** : Exécute `npm pack`, `dsh plugin add`, `--dump-config` et démarrage headless dans un répertoire jetable.
- **CC | Écosystème (`CC1`–`CC5`) et X | Contrats hôte (`X1`–`X5`)** : Prend en charge `--format check` et empêche les validations silencieuses (groupe inconnu sort avec `2`, groupe entier non exécuté sort avec `6`).

## Fonctionnement

![Entonnoir de vérification à cinq voies et codes de sortie de dsh-clinic](docs/assets/dsh-clinic-flow-v5-light.svg)

Un seul moteur pilote le CLI (`doctor.mjs`) et l'hôte (`plugin_doctor` / `/doctor`) ; le pire statut détermine le code de sortie `0`–`6`.

## Commandes, outils et interface

| Entrée | Type | Description |
| :--- | :--- | :--- |
| `dsh-clinic` | Commande CLI | Produit un rapport lisible, JSON ou contrat à trois états avec codes `0`–`6` |
| `plugin_doctor` | Outil agent | Vérificateur hôte en lecture seule signalant explicitement les groupes dégradés |
| `/doctor` | Commande slash | Déclenche l'autovérification dans le chat et renvoie le rapport complet |
| `action.yml` | GitHub Action | Porte CI prête à l'emploi |

## Configuration

Détails dans [docs/configuration.md](docs/configuration.md). Piloté par options CLI et paramètres d'outil :

| Paramètre | Défaut | Description |
| :--- | :--- | :--- |
| `--repo <path>` | Requis | Chemin du dépôt plugin à vérifier |
| `--only <groups>` | Tous | Sélectionne les groupes : `R`, `K`, `D`, `CC` |
| `--no-smoke` | Désactivé | Ignore le smoke sandbox et n'exécute que les contrôles statiques |
| `--dsh <version>` | Plancher peer | Version d'hôte utilisée pour le smoke |
| `--json <path>` | Aucun | Écrit le rapport JSON dans un fichier (`-` pour stdout) |
| `--format check` | `doctor` | Vue contrat à trois états (`PASS` / `WARN` / `FAIL`) |
| `--workspace <root>` | Auto | Racine du workspace familial (`CC1`–`CC5` et `K14`) |
| `--allow-degraded` | Désactivé | Accepte explicitement un groupe entier non exécuté (sinon code `6`) |
| `--no-nested-activation` | Activé | Désactive le contrôle `K15` des activation spec imbriqués |

## Limites de sécurité, autorisations et restrictions

- **Pas de certification officielle** : `pass` signifie seulement qu'aucun contrôle n'a échoué.
- **Aucune exécution de code tiers en mode statique** : `R` et `K` sont strictement en lecture seule.
- **Migration** : Désinstallez `@perrylink/dsh-plugin-doctor` avant d'installer `dsh-clinic` pour éviter le conflit `id: plugin-doctor`.

## Compatibilité

DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Zéro dépendance d'exécution

## Extensions et usages avancés

- Copiez `plugin-doctor.yml` dans `.github/workflows/` pour vos badges CI (voir [FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- Voir [SPEC.md](SPEC.md) et [SURVEY.md](SURVEY.md) pour la provenance des règles.

## FAQ

- **Pourquoi le code de sortie 6 est-il important ?** Il empêche une exécution vide de passer au vert en CI.
- **Peut-on l'exécuter hors ligne en CI ?** Oui, avec `--only R,K --no-smoke`.
- **Le paquet `dsh-plugin-doctor` est-il le même ?** Non ; utilisez toujours `dsh-clinic`.

## Écosystème et interopérabilité

`dsh-clinic` fait partie de la famille DSH PerryLink aux côtés de `dsh-codemod`, `dsh-test-drive` et `dsh-score`. Catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```sh
pnpm run check
```

Licence : [Apache-2.0](LICENSE).
