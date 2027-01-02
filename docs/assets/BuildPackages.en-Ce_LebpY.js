import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/BuildPackages - Library Builder for Monorepo`}),`
`,c.jsx(t.h1,{id:`buildpackages-class`,children:`BuildPackages Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`BuildPackages`}),` class is an orchestrator responsible for scanning, filtering, priority sorting, and incrementally building npm packages across the monorepo workspace. It tracks package version changes using a local log cache file (`,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),` or a custom log file) and compiles only modules whose versions have changed or have not yet been built.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Monorepo Scanning`}),`: Scans the packages directory (`,c.jsx(t.code,{children:`packages/`}),`) and discovers all active packages containing a valid `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Priority-Based Build Ordering (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`: Sorts packages by `,c.jsx(t.code,{children:`ui-priority`}),` (defaults to `,c.jsx(t.code,{children:`500`}),`, ascending order), ensuring lower-level utility and design packages build prior to dependent high-level components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Incremental Version-Based Caching`}),`: Compares the package version with the log cache to prevent rebuilding unchanged code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Log File & GitIgnore Synchronization`}),`: Supports custom log file naming and automatically registers the generated log path into `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Script Resolution`}),`: Supports custom build commands/scripts (`,c.jsx(t.code,{children:`code`}),`) or automatically resolves the first available build command in `,c.jsx(t.code,{children:`package.json`}),` following strict priority order:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepublishOnly`}),` (Priority 1)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`build-recovery`}),` (Priority 2)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`build`}),` (Priority 3)`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Test Package Filtering`}),`: Ignores packages marked with `,c.jsx(t.code,{children:`"ui-test": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Log Persistence`}),`: Writes updated build versions to the log file only when at least one package was successfully compiled (`,c.jsx(t.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(t.p,{children:[`The constructor accepts a single optional `,c.jsx(t.code,{children:`BuildPackagesOptions`}),` object — the packages directory `,c.jsx(t.code,{children:`path`}),` (defaults to the `,c.jsx(t.code,{children:`UI_DIR_PACKAGES`}),` constant = `,c.jsx(t.code,{children:`'packages'`}),`), a build command `,c.jsx(t.code,{children:`code`}),`, a log file name or path `,c.jsx(t.code,{children:`logFile`}),`, and the `,c.jsx(t.code,{children:`date`}),` flag — and loads the existing build cache log:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BuildPackages } from '@dxtmisha/scripts'

// Initialize using default packages directory ('packages')
const builder = new BuildPackages()

// Or specify a custom packages path, build command, and custom log file
const customBuilder = new BuildPackages({
  path: 'custom-packages',
  code: 'npm run types',
  logFile: 'ui-types',
  date: true
})
await customBuilder.make()
`})}),`
`,c.jsx(t.h3,{id:`class-properties`,children:`Class Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly options: BuildPackagesOptions`}),` — `,c.jsx(t.code,{children:`{ path?, code?, logFile?, date? }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly path: string`}),` — Monorepo packages root directory path (defaults to `,c.jsx(t.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly code?: string`}),` — Custom build command or npm script name (e.g., `,c.jsx(t.code,{children:`'types'`}),` or `,c.jsx(t.code,{children:`'npm run types'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly logFile?: string`}),` — Custom build log file name or path (e.g., `,c.jsx(t.code,{children:`'ui-types'`}),` or `,c.jsx(t.code,{children:`'logs/ui-types.log.json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly date?: boolean`}),` — Also rebuild a package when its modification date has changed, not only its version.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly log: Record<string, string>`}),` — In-memory map of cached package versions `,c.jsx(t.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — Main orchestration pipeline:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Retrieves the sorted list of valid packages via `,c.jsx(t.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Logs total discovered packages count (`,c.jsx(t.code,{children:`Build packages(N)...`}),`).`]}),`
`,c.jsxs(t.li,{children:[`For each package, verifies whether an update is required (`,c.jsx(t.code,{children:`isUpdate`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Triggers package compilation if needed (`,c.jsx(t.code,{children:`build`}),`).`]}),`
`,c.jsxs(t.li,{children:[`On successful build, updates the in-memory version log (`,c.jsx(t.code,{children:`updateLog`}),`) and increments `,c.jsx(t.code,{children:`changed`}),` count.`]}),`
`,c.jsxs(t.li,{children:[`If `,c.jsx(t.code,{children:`changed > 0`}),`, saves the updated log file to disk (`,c.jsx(t.code,{children:`saveLog`}),`) and logs `,c.jsx(t.code,{children:`Build packages changed: N`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Registers the log file in `,c.jsx(t.code,{children:`.gitignore`}),` (`,c.jsx(t.code,{children:`initGitIgnore`}),`).`]}),`
`,c.jsxs(t.li,{children:[`If no packages required compilation, logs `,c.jsx(t.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — Checks if a package requires rebuilding via `,c.jsx(t.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCode(packageFile: PackageFile): string | undefined`}),` — Resolves the build command: uses provided `,c.jsx(t.code,{children:`this.code`}),` (converting script names to `,c.jsx(t.code,{children:`npm run <script>`}),` when appropriate) or falls back to `,c.jsx(t.code,{children:`packageFile.getCodeBuildOrRecovery()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getLogPath(): string[]`}),` — Returns the path segments to the build log file based on `,c.jsx(t.code,{children:`this.logFile`}),` (defaults to `,c.jsx(t.code,{children:`['.', 'logs', 'ui-build.log.json']`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getVersionLog(name: string): string`}),` — Retrieves the cached package version from the log (returns `,c.jsx(t.code,{children:`'0.0.0'`}),` if the package has not been logged yet).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — Updates the in-memory version entry `,c.jsx(t.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected build(packageFile: PackageFile): Promise<boolean>`}),` — Executes the build command for a package:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Resolves the script via `,c.jsx(t.code,{children:`this.getCode(packageFile)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Runs the build command inside the package directory using the `,c.jsx(t.code,{children:`run`}),` helper function.`]}),`
`,c.jsxs(t.li,{children:[`Returns `,c.jsx(t.code,{children:`true`}),` on successful completion, or `,c.jsx(t.code,{children:`false`}),` on execution failure / if no build script was found.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initGitIgnore(): void`}),` — Adds the build log file path to `,c.jsx(t.code,{children:`.gitignore`}),` under the `,c.jsx(t.code,{children:`# Logs`}),` section.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected saveLog(): void`}),` — Persists the current in-memory log map `,c.jsx(t.code,{children:`this.log`}),` to the log file via `,c.jsx(t.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`private getList(): PackageFile[]`}),` — Scans `,c.jsx(t.code,{children:`this.path`}),`, filters directories (ensures `,c.jsx(t.code,{children:`package.json`}),` exists and `,c.jsx(t.code,{children:`"ui-test": true`}),` is absent), and sorts packages in ascending order based on `,c.jsx(t.code,{children:`ui-priority`}),` (defaults to `,c.jsx(t.code,{children:`500`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};