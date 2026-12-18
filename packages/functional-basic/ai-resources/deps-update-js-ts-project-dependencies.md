---
name: deps-update-js-ts-project-dependencies
description: Update external JavaScript and TypeScript dependencies to the latest compatible stable releases, preserve the TypeScript compiler version, synchronize local packages, install dependencies, and verify the resulting manifests and lockfiles. Use when asked to update, upgrade, or bump the dependencies (package.json) of a project or monorepo. Does not publish or change package versions.
---

# Update JavaScript and TypeScript dependencies

Update the dependencies of the requested project or workspace to their latest stable releases, install the updated packages, and verify the resulting dependency graph. Follow the repository's package manager, workspace layout, dependency policy, supported runtime versions, and compatibility requirements.

Preserve the project's current TypeScript compiler version unless the developer explicitly requests a TypeScript upgrade.

## 1. Discover the dependency scope and tooling

- Read the applicable project instructions, package manifests, workspace configuration, lockfiles, and dependency-management settings.
- For a standalone project, inspect its root `package.json`. For a workspace or multi-package repository, discover package locations from the actual configuration and include the root where applicable.
- Determine the installed package manager from the `packageManager` field, lockfiles, and documented workflow. Support npm, pnpm, Yarn, Bun, and other package managers used by the project.
- By default, update external packages declared in `dependencies` and `devDependencies` throughout the requested scope. Include `optionalDependencies` when the dependency policy or developer's request covers them. Review existing `peerDependencies` for compatibility and update their ranges only when the supported consumer contract changes or the established policy requires it.
- Identify shared dependency catalogs, overrides, resolutions, aliases, and workspace references. Preserve their purpose and manage them through their existing source of truth.
- Record the current manifest constraints, relevant installed or locked versions, and the TypeScript compiler version before making changes.

Use the project's existing update tool or package-manager facilities. A dependency update can also be prepared by querying registry metadata and editing the affected manifests. Follow the installed package manager's documented behavior.

## 2. Analyze available releases and compatibility

- Determine the latest stable release of each eligible external dependency from its configured registry. Use the project's intended release channel, published versions, and distribution tags. Exclude prerelease versions unless explicitly requested or required by the project's existing release policy.
- Use Semantic Versioning when the dependency follows it. Check major version changes, migration requirements, deprecated releases, supported JavaScript runtimes, package-manager requirements, and required peer dependencies.
- Analyze related packages together when they share a framework, runtime, compiler, build tool, plugin API, or peer dependency contract. Choose a mutually compatible set of versions.
- Protect `typescript` from automatic upgrades, including aliases that reference the compiler and existing centralized version declarations. Preserve the existing compiler version for the project's consumers.
- Other TypeScript-related tools can be updated when their requirements are compatible with the protected compiler version.
- If the latest stable release requires an unsupported runtime, compiler upgrade, incompatible peer dependency, or migration outside the requested scope, use the newest compatible stable release when appropriate and report the reason for that choice.
- Retain existing constraints and report the affected dependency when the registry is unavailable or compatibility cannot be established. Continue evaluating independent dependencies.

## 3. Update declarations and synchronize local dependencies

### External packages

- Update eligible entries using the established dependency update tool or verified registry releases. Preserve existing range conventions, including exact versions, caret ranges, tilde ranges, and intentional compatibility ranges.
- Where the current range already permits the selected version, update the declared baseline if required by the project's policy. Ensure that installation or dependency resolution actually selects the intended compatible release.
- Preserve intentional aliases, non-registry sources, Git references, file dependencies, and package-manager-specific protocols. Review such dependencies using their established update process when they are included in the requested scope.
- Avoid duplicating centrally managed dependency versions in individual package manifests. Edit the corresponding catalog or central configuration when it owns the version.
- Keep unrelated manifest fields and the protected TypeScript compiler declaration intact.

### Local packages and workspaces

- Build a map of actual local package names and current versions. Determine local dependencies by their declared identities and workspace resolution, including names that also exist in an external registry.
- Preserve workspace protocols, local links, and the project's existing internal version-range policy.
- Synchronize local dependency ranges when a local package's version has already changed or the project requires alignment. Maintain compatibility for dependent packages and preserve the intended public peer ranges.
- Update root and workspace manifests consistently where they intentionally share a dependency version.
- Follow the project's versioning workflow if a dependency update requires a release of an internal package.

## 4. Install and reconcile the dependency graph

Install the updated dependencies through the repository's existing package manager.

Select the appropriate command for the project. Typical examples include:

```sh
npm install
pnpm install
yarn install
bun install
```

- Run the installation in the correct project or workspace context. Respect the project's install, lifecycle, and resolution configuration.
- Update the tracked lockfile using the package manager that owns it. Use targeted update or resolution commands where necessary to refresh dependencies whose existing ranges already allow the selected versions.
- Allow the installation to complete and inspect its output. Verify that dependencies are installed and that the lockfile resolves the intended versions.
- Check peer dependency diagnostics, engine requirements, install failures, and changes to security-related dependency constraints.
- Confirm that the protected TypeScript compiler declaration and the compiler version resolved for existing project consumers remain unchanged. Investigate transitive compiler changes that could affect the project's type checking.
- If installation fails, identify the dependency or compatibility conflict, correct the update plan within scope, and retry. Preserve required peer and engine constraints. Keep the manifest and lockfile consistent after recovery.
- When an issue cannot be resolved within scope, report the blocked dependencies and their reason. Complete independent updates where possible.

## 5. Verify the updated project

- Inspect the final manifest and lockfile differences against the intended update plan. Verify that local packages, aliases, centralized declarations, and protected dependencies retain their intended resolution.
- Compare actual resolved or installed versions with the selected stable releases. Investigate unexpected changes and unintended prerelease installations.
- Run applicable project-defined lint, static analysis, type checking, and tests for the affected scope. Run release or build checks when authorized by the developer or required by the established update workflow.
- Diagnose regressions introduced by the new dependencies. Apply compatible dependency-version corrections and rerun the relevant checks. Follow the authorized scope for source migrations.
- Confirm that all requested dependency changes are installed and that the final dependency graph is consistent.
- Report unresolved diagnostics, unexecuted checks, and remaining migration work using their actual status.

## 6. Final update report

Provide a structured summary grouped by the actual project or workspace.

| Project or package | Dependency | Previous constraint and resolved version | New constraint and resolved version | Status |
| --- | --- | --- | --- | --- |
| Name and manifest link | Dependency name | Before update | After update | Updated, unchanged, skipped, or blocked with reason |

Include:

- Updated external dependencies and synchronized local dependency constraints.
- Major updates and any relevant migration requirements.
- Dependencies kept at an older compatible stable version and the reason.
- The preserved TypeScript compiler version, or its explicitly authorized new version.
- The package manager and installation commands used.
- Lockfile changes and the actual installation and verification results.

Present accurate resolved versions and distinguish completed updates from planned, failed, or unverified changes.
