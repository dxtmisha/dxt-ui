---
name: release-publish-existing-js-ts-packages-to-npm
description: Audit and publish new versions of existing JavaScript and TypeScript packages to npm using the publish-to-npm script when available or the standard publication command. Resolve dependencies, prepare packages, and verify publication. Use when asked to publish or release a package to npm. Preparing versions and metadata is a separate step.
---

# Audit and publish JavaScript and TypeScript packages to npm

Discover packages that are eligible for publication, determine their actual registry status, and prepare a dependency-ordered release plan. Execute publication only within the developer's authorized scope. Support standalone libraries, applications intended for package distribution, CLI tools, and multi-package repositories.

Publish new versions of previously published packages only. Skip packages that have never been published to the intended registry.

## Execution modes

- **Audit and plan** — Discover packages, query their registry status, resolve dependencies, and report the proposed commands. Use this mode when the developer requests publication status or a release plan.
- **Publish** — When the developer requests publication, execute the full workflow for the authorized packages. Reuse verified preparation from the current session and refresh registry status before publishing.

## 1. Discover publishable packages

- Read applicable project instructions, release configuration, package manifests, workspace declarations, lockfiles, and package-manager settings.
- For a standalone project, inspect the root `package.json`. For a workspace or multi-package repository, resolve the package locations from the actual project configuration. Include the root when it is a publishable package.
- For each relevant package, identify its name, version, dependency declarations, packaging configuration, lifecycle scripts, intended registry, access level, and release tag.
- Check whether `scripts.publish-to-npm` exists in `package.json`. Use it when defined. For packages without this script, use the standard publication mechanism supported by the project's package manager.
- Exclude packages with `private: true` from npm publication. Respect project-specific exclusion rules and packages the developer explicitly omits.
- Determine the installed package manager and the appropriate working directory or workspace command. Use the package manager required by the project.
- Preserve the prepared package name, version, registry, release tag, and access settings. Resolve discrepancies with the intended release plan before publication.

The default destination is the public npm registry at `https://registry.npmjs.org`. Respect a different registry when it is the intended, authorized destination. Check package and scope configuration and the actual publication script to establish the effective registry.

## 2. Verify exact publication status

Query the intended registry for each eligible package. Run independent read-only queries concurrently when practical. Inspect published versions and distribution tags as well as the exact version declared locally.

Typical npm commands, issued from the owning package context, are:

```sh
npm view "<package-name>" versions --json
npm view "<package-name>" dist-tags --json
npm view "<package-name>@<local-version>" version --json
```

Use the intended registry for every lookup. Classify each target according to the registry response and the project's release channel.

| Status | Meaning |
| --- | --- |
| Already published | The exact local name and version exist in the intended registry. |
| Ready to publish | At least one previous version exists in the intended registry, the exact local version is absent, and it is a valid next release for the intended channel. |
| Never published — skipped | Available evidence confirms the package has no previous publication in the intended registry. Exclude it from the publication batch. |
| Release conflict | The local version is older than or inconsistent with the intended channel, or the release tag or visibility would change unexpectedly. |
| Unknown | Registry access, authentication, permissions, network errors, or inconclusive responses prevent verification. |
| Skipped | The package is private, excluded by project policy, or omitted by the developer. |

- Determine publication status using exact versions. A difference from the version associated with the `latest` tag alone is insufficient evidence of a pending release.
- Treat a registry 404 in its authentication and access context. Confirm the package name, registry, and available evidence before treating it as a first publication.
- Require registry evidence of at least one previously published version before including a package in the publication batch. Skip never-published packages and report them. Keep uncertain publication history pending until verified.
- Respect prerelease and maintenance channels. An older unpublished version or a prerelease can be published when the established release policy or developer's authorization covers that version and tag.
- Preserve existing published versions. Handle version or metadata discrepancies through the project's release-preparation workflow before publication.
- Keep unavailable or conflicting targets pending with the reason and continue auditing independent targets.

## 3. Resolve dependency order

For a single publishable package, verify its dependencies and prepare a one-package plan.

For multiple local packages, construct a graph using their actual package names and the dependency declarations that will appear in their distributable manifests.

1. Inspect `dependencies`, `optionalDependencies`, and `peerDependencies`, including optional peer metadata. Resolve references using the project's aliases, workspace protocols, catalogs, and local dependency configuration.
2. Verify that each required dependency can be resolved from its intended registry at a compatible version, or will become available as part of the authorized release batch. Confirm that local workspace dependencies are transformed into valid distributable references where necessary.
3. Include dependency relationships between packages in the release batch and topologically sort them.
   - Level 0 contains packages with no pending publication prerequisites.
   - Each subsequent level contains packages whose publication prerequisites belong to earlier levels.
   - Report missing prerequisites, incompatible ranges, and cycles. Resolve them using the project's coordinated release policy or developer instructions before publishing affected packages. Continue independent branches where possible.
4. Determine the build order separately using the real build graph, including local development dependencies and shared generation tasks when they affect the output. Private workspace tools can be valid build prerequisites.
5. Identify prerequisites outside the requested publication scope. Report them and obtain authorization before expanding that scope when their publication is necessary.

If an unpublished prerequisite has never been published, exclude it from publication under this workflow. Hold packages that require its unavailable version and continue independent eligible packages.

Keep publication readiness tied to confirmed registry availability. A successful local build alone does not establish that a dependency is available to consumers.

## 4. Present the audit and publication plan

Provide a summary of the audited packages.

| Package | Local version | Registry version or tag | Exact version available | Status |
| --- | --- | --- | --- | --- |
| Name with manifest link | Declared version | Observed registry state | Yes, no, or unknown | Result and any blocker |

For pending publications, present the dependency levels, package names, versions, prerequisites, intended release tags, and exact preparation and publishing commands.

Use the declared `publish-to-npm` script when present. For npm projects, examples include:

```sh
npm run publish-to-npm
npm run publish-to-npm --workspace="<package-name>"
```

When `scripts.publish-to-npm` is absent, use the standard publication command in the owning package context:

```sh
npm publish
npm publish --workspace="<package-name>"
```

Run the selected command in the correct package context. Use the equivalent supported command for pnpm, Yarn, Bun, or another package manager when required by the project.

For the audit-only mode, the plan is the final deliverable. For authorized publication, continue through the remaining steps using this plan.

## 5. Prepare, publish, and verify

### 5.1. Prepare packages in build order

- Check the target manifest, release version, intended access, release tag, registry, and relevant release records. Respect the project's existing packaging and release-preparation workflow.
- Explicitly check whether `scripts.prepublishOnly` exists. When it is defined, execute its preparation tasks before publication, preferably locally using the package manager. For example, in an npm package:

```sh
npm run prepublishOnly
npm run prepublishOnly --workspace="<package-name>"
```

- Inspect other applicable preparation and packing lifecycle hooks, including `prepack` and `prepare`, as well as the selected publication script. Run the build and generation tasks required by the actual workflow. For a package that has no build requirement, verify its existing distributable files directly.
- Keep local builds and generation inside the normal execution environment when possible. Serialize tasks that share mutable output directories, generated files, caches, or indexes. Parallelize independent preparation only when it is safe.
- Complete each build prerequisite before building a dependent package. Run the project's required release checks and verify successful completion.
- Inspect the actual package contents using the applicable local packing or dry-run facility, such as `npm pack --dry-run` when suitable. Verify the manifest, distributable entry points, declarations when applicable, included files, transformed dependency references, and current build output. Check that credentials and local-only sensitive material are excluded.
- If preparation fails, report the exact package, failed command, and relevant diagnostics. Correct recoverable issues within scope and rerun the affected preparation. Hold affected dependents until their prerequisites are ready.

### 5.2. Publish using the declared script or standard command

Before starting each publication, recheck the exact package version in the intended registry and confirm that all publication prerequisites are available. Verify that a previous version of the package has already been published to that registry. Skip a version that has already been published, as well as packages without a previous publication.

Use the package's existing `publish-to-npm` script when defined. If the script is absent, execute the standard publication command of the project's package manager, such as `npm publish` for npm. Apply the verified registry, access, and release-tag configuration to the selected command according to the project's release policy.

When preparation has already completed, the selected script delegates to npm, and the project's workflow permits suppressing lifecycle hooks, pass `--ignore-scripts` through the declared script to avoid executing local build tasks again during the network operation.

```sh
npm run publish-to-npm -- --ignore-scripts
npm run publish-to-npm --workspace="<package-name>" -- --ignore-scripts
```

For npm packages using the standard publication command, the corresponding option is `npm publish --ignore-scripts` or `npm publish --workspace="<package-name>" --ignore-scripts`, subject to the same lifecycle requirements.

Use this option only after inspecting the publication command and verifying that every necessary suppressed lifecycle operation has been completed or is explicitly handled by the release workflow. Preserve required preparation and post-publication hooks. If argument forwarding or hook suppression is unsuitable, execute the selected publication command normally.

Keep authorization or network access requests scoped to the required publication operation. Publish ready packages in dependency order. Concurrent publication of independent packages is appropriate when their scripts, registry operations, and authentication can safely run concurrently.

### 5.3. Handle authentication and continue the release

- Use the project's existing authorized npm authentication mechanism.
- When the npm CLI requires interactive two-factor authentication, promptly present its verification link or required action to the developer. Preserve the waiting publication process while authentication is in progress and monitor its actual output.
- Never bypass authentication, expose credentials, or start duplicate publication attempts while a process is waiting.
- Prepare independent packages and later build levels while awaiting authentication when their build prerequisites are complete.
- After authentication succeeds, continue publishing packages whose registry prerequisites have been verified. Reuse the authenticated session when the registry permits it. If another authentication challenge appears, present the new required action and resume after it is satisfied.
- Track progress as preparation completes, publication starts, authentication is required, and exact versions are confirmed in the registry.

### 5.4. Confirm publication and handle failures

- After each publish command, query the intended registry for the exact name and version. Verify the expected distribution tag and access setting when applicable.
- Mark a package as successfully published only after obtaining registry confirmation. Release dependent packages when their required versions are available.
- If the publish command fails, times out, or loses its connection, check registry state before retrying. A completed upload can coexist with a failed local command or a failed post-publication hook.
- If the version exists, record the successful publication separately from any remaining hook or verification failure. If it is absent and retrying is appropriate, correct the recoverable problem and retry the same prepared release.
- When publication remains unsuccessful, retain the error and block packages that require that version. Continue authorized independent packages.
- Keep track of packages already confirmed throughout the run. A resumed run should synchronize with the registry and publish only remaining eligible versions.

## 6. Final publication report

Report the actual outcome in dependency order.

| Level | Package | Version | Release tag | Preparation | Publication | Registry verification |
| --- | --- | --- | --- | --- | --- | --- |
| Dependency level | Name with manifest link | Exact version | Intended tag | Actual result | Published, already published, failed, blocked, or skipped | Confirmed or unresolved |

Include the registry used, packages skipped because they have never been published, any outstanding authentication or release-hook issues, unresolved prerequisite failures, and the packages that remain pending. Clearly identify which versions were confirmed available in the registry.
