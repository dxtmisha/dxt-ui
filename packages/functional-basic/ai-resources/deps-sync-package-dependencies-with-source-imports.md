---
name: deps-sync-package-dependencies-with-source-imports
description: Audit and synchronize the dependencies declared in package.json files (single package or monorepo) with the modules actually imported in the source code. Use when asked to check, fix, or clean up missing or unused package dependencies.
---

# Task: Checking and Synchronizing Package Dependencies

Audit the dependencies declared in `package.json` against the modules actually used in the source code, and fix the differences. In a monorepo, repeat this for every package; in a single-package project, do it once for the project.

## Execution Steps

1. **Find the packages and their sources**
   - Locate every `package.json` in scope (the monorepo package folders, or the project root) and the source folder of each package (usually `src/`).
   - Ignore `node_modules`, build output, and test fixtures.

2. **Scan the source code**
   - Analyze all source files of each package (`.ts`, `.tsx`, `.js`, `.vue`, `.scss`, and other styles used in the project).
   - Collect every external and internal (workspace) module that is used:
     - JS/TS imports, re-exports, dynamic imports, and `import type`;
     - style imports: `@use`, `@import`, `@forward`;
     - components or tools that come from a package and are used implicitly, for example global components in templates (check how the project registers them);
     - for deep imports (`pkg/sub/path`), count the package name `pkg` (or `@scope/pkg`).
   - Ignore relative imports, Node built-ins, and imports of the package itself.

3. **Compare with `package.json`**
   - Compare the collected modules with the declared dependencies of the package.
   - Identify:
     - **Missing dependencies**: used in the source code but not declared.
     - **Extraneous dependencies**: declared but not used in the source code.
   - Check the right section for each case:
     - `dependencies` — needed at runtime by the package's code;
     - `peerDependencies` — modules the consumer must provide (follow the existing convention of the package);
     - `devDependencies` — used only in tests, build, or tooling (do not move them to `dependencies`).

4. **Update `package.json`**
   - Add the missing dependencies to the proper section.
   - Version format: follow the convention already used in the project (for example, how other packages declare internal and external dependencies). If the project has no convention, use the latest published version with a caret range for external packages, and the workspace protocol or a version range for internal packages.
   - Do not remove extraneous dependencies silently: if one might be used indirectly (plugins, CLI tools, peer requirements, runtime-only loading), report it and ask the developer before removing it. Remove it only when it is clearly unused.
   - Keep the JSON valid and preserve its structure, formatting, and key order. Do not touch the lock file or run an install unless the developer asks.

5. **Final report**
   Output a structured summary for every checked package:
   - Package name;
   - Status (updated / unchanged);
   - List of added, updated, and removed dependencies;
   - List of suspicious dependencies left for the developer to decide.
