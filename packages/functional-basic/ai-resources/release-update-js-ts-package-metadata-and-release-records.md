---
name: release-update-js-ts-package-metadata-and-release-records
description: Audit and update package metadata, release versions, changelogs, llms.txt documentation, generated declarations, and dependency constraints in JavaScript and TypeScript projects, including standalone packages and workspaces. Use when asked to prepare a release: bump versions, update package metadata, changelogs, llms.txt, or synchronize local dependency versions. Does not publish to npm.
---

# Update JavaScript and TypeScript package metadata

Bring the selected packages' metadata and release records into agreement with their current implementation and release policy. Support standalone projects, applications, libraries, CLI tools, and repositories containing multiple packages. Preserve the project's package manager, release process, compatibility guarantees, and established conventions.

## 1. Discover packages and release policy

- Read the applicable project instructions, package manifests, documentation, workspace configuration, lockfiles, and release configuration. Identify the intended scope and how the repository organizes and releases its packages.
- In a standalone project, inspect its root `package.json`. In a workspace or multi-package project, resolve package locations from the actual workspace declarations and project configuration. Include the root package when it is itself a release target.
- Identify the package manager using the `packageManager` field, lockfile, and documented commands. Use the installed tooling and existing scripts for that manager.
- Identify each release target from explicit developer scope, package metadata, release configuration, and established release history. A publish script or a particular directory name is not a prerequisite.
- Respect `private: true`, project-specific exclusions, and the intended registry and access settings. Exclude private workspace support packages from public release versioning. Include private applications or internally released packages when their release policy or the developer's request calls for it. Private packages can still need dependency synchronization.
- Identify whether versions are managed independently, in fixed-version groups, or by an automated release tool. Follow the existing workflow for changesets, version plans, prereleases, and release channels where applicable.

Record the release targets and any exclusions. Resolve only the packaging and release scope relevant to the task.

## 2. Establish the release baseline and assess changes

For each release target, establish the last actual release and the currently planned version before editing the manifest.

- Use release tags, package-specific version records, Git history, changelogs, and release-tool state. Confirm that the baseline belongs to the correct package and release channel.
- When registry access is available and relevant, compare the package's declared version with versions in its configured registry. Use the intended registry and channel. Treat an unavailable registry, missing history, and a confirmed first release as different cases.
- Examine committed changes since the release baseline, along with relevant staged, unstaged, and newly added working-tree files. Include shared configuration, generated artifacts, and local dependencies insofar as they affect the package's shipped behavior.
- Review public exports, API and type contracts, CLI behavior, styles and assets, supported environments, dependency requirements, and published file contents. Identify meaningful release changes and distinguish them from development-only changes.
- Keep the current version when no new release is warranted. For an initial release, use the project's established initial version and release process. If the release baseline remains uncertain, report the evidence and avoid guessing a new version for that package.

### Determine the release level

Follow the repository's versioning policy. For stable Semantic Versioning releases, apply the highest impact among the accumulated unreleased changes.

| Release level | Impact |
| --- | --- |
| MAJOR | Incompatible public API or behavior changes, removal or incompatible renaming of exports, breaking type contracts, or incompatible platform and dependency requirements. |
| MINOR | Backward-compatible features, public APIs, options, components, commands, or other capabilities. |
| PATCH | Backward-compatible bug fixes, security fixes, performance improvements, or other release-worthy maintenance changes. |

Evaluate documentation, test, refactoring, configuration, and dependency-only changes according to their actual effect on the release and the project's release policy. A security fix or type refinement can require a higher release level if it breaks compatibility.

Respect the project's rules for versions below 1.0.0, prerelease identifiers, coordinated releases, and build metadata.

### Prevent duplicate version bumps

- Compute the required version relative to the last released baseline. If the manifest already contains an appropriate unreleased version, preserve it.
- If accumulated changes require a higher release level than an existing prepared version, update that prepared version relative to the same baseline.
- Write the finalized version to the manifest's `version` field for packages that manage versions directly.
- When release tooling owns the version numbers, update its release records through the established workflow.
- Keep repeated runs idempotent. The same release changes and baseline must produce the same release version.

## 3. Review and update package metadata

Review each target manifest against the current documentation, public API, implementation, and intended consumers.

### Description and keywords

- Update `description` if it is missing, contains a placeholder, is outdated, or inaccurately describes the package. Keep it concise and specific to its actual capabilities.
- Use the language established by the project's package metadata and documentation. If the convention is unclear, use the developer's language and then English as the default.
- Update `keywords` when meaningful capabilities are missing or existing terms are obsolete or duplicated. Choose relevant, discoverable terms with consistent spelling and casing.
- Preserve accurate descriptions and keywords.

### Metadata integrity

Check relevant release metadata, including the package name, license, repository information, entry points, exports, type declarations, included files, executables, engines, and publish configuration.

Correct demonstrably outdated metadata within the requested scope. Derive values from the repository, actual published interface, and documented policy. Changes to package identity, licensing, visibility, registry, supported environments, or public entry points require an explicit project requirement or developer instruction.

## 4. Synchronize dependency constraints and finalize the release versions

This step applies when a repository has multiple local packages or an established policy for coordinated dependency versions.

1. Build a map of the actual local package names and their planned versions. Include the root and relevant private packages.
2. Inspect `dependencies`, `optionalDependencies`, `peerDependencies`, and `devDependencies` in applicable manifests. Include centralized dependency catalogs and overrides where the project manages versions through them.
3. Identify dependencies on local packages by their declared identities. Respect aliases, workspace and catalog protocols, local links, and other supported dependency specifiers.
4. Synchronize constraints according to the release and dependency policy.
   - Preserve the established range style and compatibility intent. Update a range when a new required version is outside it or the existing policy requires alignment.
   - Keep a compatible peer range valid for its supported consumers. Broaden or change it only with evidence that the new range accurately reflects supported versions.
   - For dependencies on unpublished workspace versions, verify how the release tooling resolves or converts their specifiers when preparing distributable packages.
   - Check shared external dependency versions for consistency where the project requires alignment. Preserve intentional differences and supported compatibility ranges. Upgrade external dependencies only when the task or established policy includes those upgrades.
5. Reassess every affected release target after dependency changes. If the modified dependency requirements or bundled artifacts warrant a release, select its release level using the same impact rules as in Step 2.
6. Propagate necessary version and range changes to affected dependents until all release versions and constraints are consistent. Handle circular dependency groups together and respect fixed-version groups. Calculate each package's version from its original release baseline to prevent repeated increments.

For a standalone project without coordinated dependency requirements, preserve its dependency policy and proceed with its finalized version.

## 5. Refresh generated metadata and TypeScript declarations

For each affected target, identify the scripts or workflows that actually generate package metadata, exports, declarations, or other required release artifacts.

- Explicitly check the `scripts.types` entry in `package.json` for every affected release target.
  - If `scripts.types` exists, running it is mandatory. Execute the complete script from the owning package using the project's package manager, for example `npm run types`, `pnpm run types`, `yarn run types`, or `bun run types`.
  - If `scripts.types` does not exist, skip that script and check whether the project defines an alternative generation command, such as `generate:types`.
  - The top-level `types` field identifies a declaration entry point and does not define a script.
- Run any other relevant existing generation commands when release changes affect their outputs or the outputs are stale. Use the package manager and workspace command established by the project.
- Generate prerequisites first when output depends on other local packages. Follow the configured build or generation graph.
- Reconcile workspace resolution and the tracked lockfile before generation when the finalized dependencies affect generator inputs.
- For JavaScript projects, apply the same checks to declarations or generated exports when those features exist.
- Verify that declared entry points and type files correspond to expected distributable files, that generated declarations match the public API, and that the generated output is current.
- Skip generation for targets without an applicable generator.

If a generation command fails, record the exact command, affected package, and error output. Correct recoverable issues within scope, complete independent work, and disclose unresolved failures. If generation exposes additional release-relevant changes, reassess the release plan and repeat affected synchronization and generation checks before updating release records.

## 6. Update changelogs and release records

Use the repository's changelog format and release tooling. When no convention exists, use `CHANGELOG.md` with an Unreleased section, version headings in reverse chronological order, and applicable categories such as Added, Changed, Deprecated, Removed, Fixed, and Security.

- Maintain a record for each changed release target using a per-package changelog, shared changelog, release notes, or changesets, as required by the project.
- Describe actual user-facing changes and compatibility implications. Include relevant dependency changes and migration instructions for breaking changes.
- Use the language and style established by the project's release notes.
- Add or update the prepared version's unreleased entry. When the project's workflow prepares versioned release sections, use the finalized version and the appropriate release date according to that workflow.
- Create a changelog for a changed release target when no suitable release record or established alternative exists.
- Restore missing records for previously released versions when their changes and release dates can be verified from the release history.
- Preserve already released historical entries. Merge new information into the existing prepared entry for the same version and avoid duplicate sections.

## 7. Review and update llms.txt documentation

- Check for an existing `llms.txt` at the project root, in affected package directories, and at any documentation location defined by the project. Review shared indexes that describe affected packages as well.
- When a relevant `llms.txt` exists, review and update it as part of the release preparation. Use the current package metadata, public API, documentation, finalized exports, and generated declarations as sources.
- Keep the project or package summary, documented capabilities, installation and usage guidance, API references, and documentation links accurate. Reflect added, renamed, moved, or removed features and resources.
- Verify local link targets and documented public identifiers. Correct stale references and include newly available documentation that is useful to AI-assisted consumers.
- Synchronize the AI resources list (for example the `Optional & AI Resources` section) with the actual `ai-resources/*.md` files of the package: add an entry (`- [ai-resources/<file>.md](ai-resources/<file>.md): <one-line purpose from the file's `description`>`) for every file that has none, remove entries for deleted or moved files, update renamed ones, and keep the entries in alphabetical order by file name. The package's own `ai-resources` files are the source of truth.
- Follow the existing language, structure, and level of detail. If the project generates `llms.txt`, use its established generation workflow and verify the resulting file.
- If no relevant `llms.txt` exists, skip this step unless the project or developer requests its creation.

## 8. Validate the completed metadata update

- Reconcile the tracked lockfile and workspace dependency metadata using the project's established package-manager commands when manifest or version changes require it. Keep dependency resolution changes focused on the authorized update.
- Verify that each edited manifest is valid JSON, that the release records agree with the finalized versions, that updated `llms.txt` files accurately reference current resources, and that local dependency constraints and release groups are consistent.
- Verify that package exports, declaration paths, included files, and other relevant release fields satisfy the project's packaging contract through available local packaging or validation commands.
- Run relevant project-required static checks, type checks, tests, and generation verification. Use existing scripts and respect project rules governing builds.
- Review the final Git diff, including generated and lockfile changes. Confirm that the scope matches the requested metadata update and that repeating the workflow against the same baseline would leave versions and release entries unchanged.
- Keep the project ready for its established release process. Publishing, tagging, committing, and pushing are separate operations requiring the developer's authorization.

## 9. Final report

Provide a concise summary for every audited release target using clickable manifest links where available.

| Package or project | Version | Metadata | Generated files | Release record | llms.txt | Dependency changes | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Name and path | Previous to finalized, or unchanged | Updated fields | Generated or skipped with reason | Updated or unchanged | Updated, unchanged, or skipped | Affected constraints | Actual check results |

Include relevant private or excluded packages, coordinated dependency changes, lockfile updates, commands executed, and any unresolved failures or uncertain release baselines. Report the actual outcome of each check and identify any remaining release preparation.
