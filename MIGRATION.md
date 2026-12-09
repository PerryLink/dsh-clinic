# Migration: dsh-plugin-doctor -> dsh-clinic

This project was previously published as `@perrylink/dsh-plugin-doctor`.

- New package: `dsh-clinic`
- New repository: https://github.com/PerryLink/dsh-clinic
- Old repository: https://github.com/PerryLink/dsh-plugin-doctor (archived, kept as a pointer)
- Old npm package: deprecated, points here

## Migrate in three steps

1. Remove the old package from every profile that has it. The `plugin remove` verb
   needs the profile, and `--profile` is required by the CLI:

   ```sh
   dsh plugin --profile <name> remove @perrylink/dsh-plugin-doctor
   # for example, the web profile:
   dsh plugin --profile web remove @perrylink/dsh-plugin-doctor
   ```

2. Install the successor into the same profile:

   ```sh
   dsh plugin --profile <name> add dsh-clinic
   ```

3. Restart `dsh`, then confirm exactly one `plugin-doctor` row:

   ```sh
   dsh --profile <name> --dump-config | grep -A2 'id: plugin-doctor'
   ```

## Do not install both

The old and the new package both insert the same patch row, `id: plugin-doctor`
(both tarballs ship a `cordis.patch.yml` that inserts that id). Installing both:

- makes `dsh --dump-config` list two rows with the same id, so the row cannot be
  addressed uniquely;
- registers the `plugin_doctor` tool and the `/doctor` command twice.

Remove the old package before installing the new one. If a profile already has
both, remove the old package and restart.

## Command names

Both command names work in this release:

```sh
dsh-clinic
dsh-plugin-doctor   # legacy alias
```

The old package still receives a final pointer release; new work happens here. It
is deprecated on npm and stays installable only so existing lockfiles keep
resolving; do not add it to new profiles.
