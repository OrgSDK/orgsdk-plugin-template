# @orgsdk/plugin-template

## Current npm distribution and execution checks

Updated **31 October 2026**. This public-release candidate uses `@orgsdk/plugins@0.2.2`
and `@orgsdk/executor@0.1.0` (with the tracked packaging compatibility patch).
`bun run build:npm` creates a public Apache-2.0 npm payload; `bun run test:executor`
downloads the extracted npm entry into an empty executor store and executes every exported function headlessly.
`bun run test:registration` verifies fresh-project registration using the npm host.
See [npm distribution, CI activation and verification](docs/npm-distribution.md)
for prerequisites, commands, fixtures and release settings. Publication remains
an explicit release operation; source-root `private: true` is retained.

## Current installation and credential contract

Configure the generated `dist/npm/plugin.catalog.json` as an OrgSDK release
catalogue, then add its pinned external release to a project. Installing npm files
alone does not register the plugin. Its package URL addresses the immutable npm
version through jsDelivr; that URL becomes available only after publication.
The catalogue retains the bundle's SHA256 digest. No release is published by
building or testing locally.

Native Google, Twitter, LinkedIn and Facebook OAuth connections are owned by the
OrgSDK host. Plugins receive only `{source: "byo", secret_accessToken}` under
their provider key. Client and refresh secrets stay on the host. The retired
first-party relay is unsupported. Generic token providers receive their stored
secret record. See [the current distribution guide](docs/npm-distribution.md).

## Historical author-source and hosted-catalogue reference

The material below preserves the original extraction and legacy authoring
workflows. Its callback/relay, source-archive publication and private-licence
claims describe the former host. The current npm, authentication and licensing
contract above supersedes those claims.


GitHub template repository for official OrgSDK plugins. Use this to bootstrap
a new plugin with the correct structure, tooling, and CI.

[![CI](https://github.com/OrgSDK/orgsdk-plugin-template/actions/workflows/ci.yml/badge.svg)](https://github.com/OrgSDK/orgsdk-plugin-template/actions/workflows/ci.yml)

## How to use this template

1. On GitHub, choose **Use this template** and then **Create a new repository**. Name your copy, then download it to your computer.

   ```bash
   # Paste the HTTPS clone URL of your new repository between the quotes.
   git clone "YOUR_REPOSITORY_URL" my-plugin

   # Run the remaining commands inside your new copy.
   cd my-plugin
   ```

2. Search-replace these placeholders across the repo:

   | Placeholder | Where | Replace with |
   |---|---|---|
   | `my-plugin` | `plugin/.plugin.json` (`name`, `marketplace.displayName`) | your slug |
   | `my-service` | `plugin/.plugin.json`, `plugin/auth-provider.ts`, `plugin/functions.ts` | your credential provider key |
   | `My Plugin` / `My Service` | manifest, README, docs | your plugin name |
   | `@orgsdk/plugin-template` | `package.json` | `@orgsdk/plugin-<slug>` |

3. Replace the placeholder code:
   - `plugin/functions.ts` — your safe functions.
   - `plugin/auth-provider.ts` — your auth flow (token or OAuth2).
   - `plugin/index.ts` — your config schema and `onLoad` hook.
   - `plugin/.plugin.json` — manifest fields, marketplace metadata.
   - `plugin/docs/overview.md` — user-facing docs.

4. Install, validate, and run:

   ```bash
   # Install the project tools.
   bun install

   # Check the plugin and create its package.
   bun run build
   ```

5. Push to GitHub — CI runs automatically.

## Repository layout

```
orgsdk-plugin-template/
├── .github/workflows/
│   ├── ci.yml                 # calls the shared reusable CI workflow (OrgSDK/plugins)
│   └── publish-catalog.yml    # calls the shared reusable publish workflow (opt-in; manual dry-run)
├── plugin/                    # the publishable plugin folder
│   ├── .plugin.json           # manifest (slug, version, auth, marketplace)
│   ├── index.ts               # entry — factory(ctx) → PluginModule
│   ├── auth-provider.ts       # token auth provider (placeholder)
│   ├── functions.ts           # safe functions (placeholder)
│   └── docs/overview.md       # plugin-local docs
├── tests/                     # bun:test — manifest, source purity, plugin shape
├── docs/                      # contract migration, release/promotion contract
├── package.json
├── tsconfig.json
├── biome.json
└── README.md
```

## Local development

Requires [Bun](https://bun.sh) ≥ 1.3.x.

```bash
bun install          # install dependencies

# Check the source and tests.
bun run check        # biome lint + format check
bun run typecheck    # tsc --noEmit
bun run test         # bun test

# Validate and package the plugin.
bun run validate     # manifest + source purity validation (orgsdk-plugin validate)
bun run package      # stage artifact into dist/ (orgsdk-plugin package)
bun run build        # full pipeline: typecheck → validate → package
```

The `validate`, `package`, `version-guard`, and `publish` npm scripts delegate to
the [`orgsdk-plugin`](https://www.npmjs.com/package/@orgsdk/plugins) CLI shipped
by the `@orgsdk/plugins` dev dependency. There are no local management scripts —
validation, packaging, version guarding, and (dry-run-by-default) publishing are
all handled by the CLI.

## Manifest & version rules

- The manifest lives at `plugin/.plugin.json`.
- `version` is the **source of truth** for the catalog — bump it on every
  publishable content change (the CI version guard enforces this).
- `package.json` → `version` is kept in sync with the manifest (enforced by
  the version guard).
- Versions are **write-once** in the catalog: re-publishing the same
  `(slug, version)` with identical content is idempotent; differing content is
  rejected (HTTP 409). Treat every publish as forward-only.
- See [docs/release.md](docs/release.md) for the automatic publish model and
  the repository settings a new plugin must configure.

## CI/CD

CI and catalog publishing delegate to centrally maintained **reusable
workflows** in [OrgSDK/plugins](https://github.com/OrgSDK/plugins), pinned to an
immutable commit. The caller workflows (`.github/workflows/`) only wire up
triggers, the opt-in gate, artifact names, and secrets — no plugin mechanics are
duplicated. See the
[reusable-workflows docs](https://github.com/OrgSDK/plugins/blob/main/docs/reusable-workflows.md)
for the full contract.

## Security constraints

- Credentials are injected at call time via `requiredCredentials` — they are
  **never** hardcoded, logged, or persisted in plugin source.
- Source purity is enforced: no imports from private `@orgsdk/*` packages,
  no cross-plugin imports, no runtime value imports from the authoring SDK.
- Publish credentials (`ORGSDK_PUBLISH_TOKEN`) live as a GitHub secret
  (repository-level or `catalog-publish` environment); they are never committed
  to the repo. This template contains no real credentials or endpoints.

## Authoring contract

The plugin authoring types come from the public
[`@orgsdk/plugins`](https://www.npmjs.com/package/@orgsdk/plugins) npm package,
imported type-only (`import type { … } from "@orgsdk/plugins"`). The SDK is a
dev-only dependency; the runtime artifact carries only `zod`. See
[docs/contract-migration.md](docs/contract-migration.md).

## License

Apache-2.0. See [LICENSE](LICENSE), [NOTICE](NOTICE) and [TRADEMARKS.md](TRADEMARKS.md).
