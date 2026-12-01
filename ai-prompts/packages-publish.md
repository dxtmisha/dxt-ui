---
name: packages-publish
description: Audit monorepo package publication status against the npmjs registry, sort unreleased packages topologically by internal dependencies, and build and publish them to npmjs in dependency order with sandbox-safe pre-builds and 2FA session pipelining.
---

# Task: Audit, Sort, and Publish Monorepo Packages to npmjs

Your task is to audit all packages in the monorepo (`packages/*/package.json`) against the npmjs registry (`https://registry.npmjs.org`), sort unreleased packages by internal `@dxtmisha/*` dependencies, and — when requested by the developer — build and publish them in strict dependency order.

---

## Execution Modes

- **Audit & Plan Mode (default)**: When the user asks which packages need to be published or asks for a dependency-sorted publish list, execute **Steps 1–4** only. Do **not** build or publish packages unless explicitly asked.
- **Publish Execution Mode**: When the user explicitly asks to publish all, selected, or remaining unreleased packages, execute **Steps 1–6** (reusing results from Steps 1–4 if already computed in the current session, and excluding any packages the user confirms are already published).

---

## Execution Steps

### 1. Scan Monorepo Packages (`packages/*/package.json`)
Iterate through every `packages/*/package.json` and read:
- `name` and `version`
- `private` and `"ui-no-publish"`
- `dependencies`, `peerDependencies`, and `optionalDependencies` (filter internal `@dxtmisha/*` entries)
- `scripts.prepublishOnly`
- Publish script name (`scripts["publish-to-npm"]` or `scripts["public-to-npm"]`)

Classify packages:
- **Publishable**: `"private"` is not `true` and `"ui-no-publish"` is not `true`.
- **Private / Internal**: `"private": true` or `"ui-no-publish": true` (skip registry verification and publishing).

---

### 2. Check npmjs Registry
For every publishable package, query the npmjs registry (in parallel to minimize latency):
```bash
npm view <package-name> version
```

Classify each publishable package:
- **✅ Up to date** (`local === npm`): Latest local version is already published.
- **❌ Needs publish** (`local !== npm`): Local version differs from the version on npmjs and needs to be published.
- **⚠️ Not found** (`404 Not Found` / `E404`): Package has not been published to npmjs yet.
- **🔒 Private/Skipped**: Private or marked `"ui-no-publish": true`.

---

### 3. Topological Dependency Sort (Level 0 → Level N)
For all packages requiring publication (`❌ Needs publish` and `⚠️ Not found`), build an internal dependency graph from all `@dxtmisha/*` references present in:
- `dependencies`
- `peerDependencies`
- `optionalDependencies`

Compute topological dependency levels (considering only edges to other packages in the release batch):
- **Level 0**: Packages with no unreleased internal `@dxtmisha/*` dependencies.
- **Level k**: Packages whose unreleased internal `@dxtmisha/*` dependencies all belong to levels `< k`.
- If a circular dependency is detected among unreleased packages, **stop and report the cycle** to the developer before attempting publication.

---

### 4. Structured Status & Plan Report
Output:
1. A summary table of audited packages with:
   - `Package` (clickable `file://` link to `packages/<dir>/package.json`)
   - `Local Version`
   - `npmjs Version`
   - `Status` (`✅ Up to date`, `❌ Needs publish`, `⚠️ Not found`, `🔒 Private/Skipped`)
2. When packages need publishing, a dependency-ordered table grouped by **Level (0 → N)** showing:
   - `Level`
   - `Package` (clickable link)
   - `Version` (`npm → local`)
   - Internal `@dxtmisha/*` dependencies
3. Ordered publish commands per level using each package's `publish-to-npm` script (e.g., `npm run publish-to-npm --workspace=<package-name>`, or `npm run public-to-npm --workspace=<package-name>` if a package uses `public-to-npm`; note any publishable package that lacks a publish script).

---

### 5. Execute Dependency-Ordered Build & Publish (Only When Requested)
When the user explicitly asks to publish the unreleased packages:

1. **Respect User Scope**:
   - Skip any package the user explicitly reports as already published or asks to omit.
   - Track progress by dependency level (Level 0 → Level N) so the developer has live visibility.

2. **Separate Local Build (`prepublishOnly`) from Network Publish (`publish-to-npm`)**:
   - **Build inside the sandbox first**: For each package that defines `scripts.prepublishOnly`, run its build locally before publishing:
     ```bash
     npm run prepublishOnly --workspace=<package-name>
     ```
   - Skip `prepublishOnly` for packages that do not define it (e.g., `@dxtmisha/configuration`, `@dxtmisha/styles`).
   - **Avoid `dxt-types-save` race conditions**: Do **not** run multiple `prepublishOnly` scripts containing `dxt-types-save` concurrently; serialize packages that run `dxt-types-save` (or run them one at a time while non-`dxt-types-save` packages build in parallel).
   - **Strict build ordering**: Never start building a package until all of its internal workspace dependencies in the release batch have finished building.
   - If any build fails, **stop immediately** for that branch and report the exact error — never publish a broken or stale build.

3. **Publish via the Package's `publish-to-npm` Script**:
   - Once a package's `prepublishOnly` succeeds (or is not needed) AND all of its unreleased internal dependencies (`dependencies`, `peerDependencies`, and `optionalDependencies`) have been published, publish it strictly through its `publish-to-npm` script (forwarding `--ignore-scripts` so the pre-built sandbox output is published without re-running `prepublishOnly`):
     ```bash
     npm run publish-to-npm --workspace=<package-name> -- --ignore-scripts
     ```
     (Use `npm run public-to-npm --workspace=<package-name> -- --ignore-scripts` if the package defines `public-to-npm` instead of `publish-to-npm`. When publishing directly without a separate `prepublishOnly` step, run `npm run publish-to-npm --workspace=<package-name>`.)
   - If a package does not define a `publish-to-npm` (or `public-to-npm`) script, do **not** bypass it with raw `npm publish` — skip it and report it to the developer.
   - Publishing via `npm run publish-to-npm --workspace=<package-name> -- --ignore-scripts` ensures:
     - Every package is published through its declared `package.json` publish script (`"publish-to-npm": "npm publish --access public"`).
     - Builds stay inside the sandbox instead of re-running during the unsandboxed network call.
     - Every publish uses a consistent, prefix-approvable `npm run publish-to-npm` command shape.

4. **Handle npm 2FA Browser Authentication & Maximize Session Reuse**:
   - When `npm run publish-to-npm` outputs:
     ```text
     Authenticate your account at:
     https://www.npmjs.com/auth/cli/<id>
     ```
     **immediately** share the exact URL with the user and keep the background publish task running (use a generous timeout such as 300s so it does not spam premature timeout alerts).
   - Never attempt to bypass 2FA or kill the waiting publish process unless instructed by the user.
   - Once the user confirms authentication in the browser, npm typically keeps the 2FA session valid for ~5 minutes. **Immediately pipeline**:
     - Publish all already-built ready packages (same level, or any package whose own internal dependencies are already published) in parallel while the 2FA session is active.
     - In parallel, pre-build the next dependency levels in the sandbox so they are ready to publish as soon as the current level finishes.
   - If the 2FA session expires midway (e.g., after a long build such as `@dxtmisha/d1`), present the new browser authentication URL cleanly and finish the remaining packages once confirmed.

---

### 6. Final Publication Summary
After all requested packages finish publishing, output a concise final summary table ordered by dependency level:
- `Level`
- `Package` (clickable link to `packages/<dir>/package.json`)
- `Published Version` (`✅ <version>` or `❌ Failed: <reason>`)
