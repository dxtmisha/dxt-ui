import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/BuildPackages - Library Builder for Monorepo`}),`
`,c.jsx(n.h1,{id:`buildpackages-class`,children:`BuildPackages Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`BuildPackages`}),` class is an orchestrator responsible for scanning, filtering, priority sorting, and incrementally building npm packages across the monorepo workspace. It tracks package version changes using a local log cache file (`,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),` or a custom log file) and compiles only modules whose versions have changed or have not yet been built.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Monorepo Scanning`}),`: Scans the packages directory (`,c.jsx(n.code,{children:`packages/`}),`) and discovers all active packages containing a valid `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Priority-Based Build Ordering (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`: Sorts packages by `,c.jsx(n.code,{children:`ui-priority`}),` (defaults to `,c.jsx(n.code,{children:`500`}),`, ascending order), ensuring lower-level utility and design packages build prior to dependent high-level components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental Version-Based Caching`}),`: Compares the package version with the log cache to prevent rebuilding unchanged code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Log File & GitIgnore Synchronization`}),`: Supports custom log file naming and automatically registers the generated log path into `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Script Resolution`}),`: Supports custom build commands/scripts (`,c.jsx(n.code,{children:`code`}),`) or automatically resolves the first available build command in `,c.jsx(n.code,{children:`package.json`}),` following strict priority order:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepublishOnly`}),` (Priority 1)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`build-recovery`}),` (Priority 2)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`build`}),` (Priority 3)`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Test Package Filtering`}),`: Ignores packages marked with `,c.jsx(n.code,{children:`"ui-test": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Log Persistence`}),`: Writes updated build versions to the log file only when at least one package was successfully compiled (`,c.jsx(n.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(n.p,{children:[`The constructor accepts a single optional `,c.jsx(n.code,{children:`BuildPackagesOptions`}),` object — the packages directory `,c.jsx(n.code,{children:`path`}),` (defaults to the `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),` constant = `,c.jsx(n.code,{children:`'packages'`}),`), a build command `,c.jsx(n.code,{children:`code`}),`, a log file name or path `,c.jsx(n.code,{children:`logFile`}),`, and the `,c.jsx(n.code,{children:`date`}),` flag — and loads the existing build cache log:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BuildPackages } from '@dxtmisha/scripts'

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
`,c.jsx(n.h3,{id:`class-properties`,children:`Class Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly options: BuildPackagesOptions`}),` — `,c.jsx(n.code,{children:`{ path?, code?, logFile?, date? }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — Monorepo packages root directory path (defaults to `,c.jsx(n.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly code?: string`}),` — Custom build command or npm script name (e.g., `,c.jsx(n.code,{children:`'types'`}),` or `,c.jsx(n.code,{children:`'npm run types'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly logFile?: string`}),` — Custom build log file name or path (e.g., `,c.jsx(n.code,{children:`'ui-types'`}),` or `,c.jsx(n.code,{children:`'logs/ui-types.log.json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly date?: boolean`}),` — Also rebuild a package when its modification date has changed, not only its version.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly log: Record<string, string>`}),` — In-memory map of cached package versions `,c.jsx(n.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — Main orchestration pipeline:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Retrieves the sorted list of valid packages via `,c.jsx(n.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Logs total discovered packages count (`,c.jsx(n.code,{children:`Build packages(N)...`}),`).`]}),`
`,c.jsxs(n.li,{children:[`For each package, verifies whether an update is required (`,c.jsx(n.code,{children:`isUpdate`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Triggers package compilation if needed (`,c.jsx(n.code,{children:`build`}),`).`]}),`
`,c.jsxs(n.li,{children:[`On successful build, updates the in-memory version log (`,c.jsx(n.code,{children:`updateLog`}),`) and increments `,c.jsx(n.code,{children:`changed`}),` count.`]}),`
`,c.jsxs(n.li,{children:[`If `,c.jsx(n.code,{children:`changed > 0`}),`, saves the updated log file to disk (`,c.jsx(n.code,{children:`saveLog`}),`) and logs `,c.jsx(n.code,{children:`Build packages changed: N`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Registers the log file in `,c.jsx(n.code,{children:`.gitignore`}),` (`,c.jsx(n.code,{children:`initGitIgnore`}),`).`]}),`
`,c.jsxs(n.li,{children:[`If no packages required compilation, logs `,c.jsx(n.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — Checks if a package requires rebuilding via `,c.jsx(n.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCode(packageFile: PackageFile): string | undefined`}),` — Resolves the build command: uses provided `,c.jsx(n.code,{children:`this.code`}),` (converting script names to `,c.jsx(n.code,{children:`npm run <script>`}),` when appropriate) or falls back to `,c.jsx(n.code,{children:`packageFile.getCodeBuildOrRecovery()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getLogPath(): string[]`}),` — Returns the path segments to the build log file based on `,c.jsx(n.code,{children:`this.logFile`}),` (defaults to `,c.jsx(n.code,{children:`['.', 'logs', 'ui-build.log.json']`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getVersionLog(name: string): string`}),` — Retrieves the cached package version from the log (returns `,c.jsx(n.code,{children:`'0.0.0'`}),` if the package has not been logged yet).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — Updates the in-memory version entry `,c.jsx(n.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected build(packageFile: PackageFile): Promise<boolean>`}),` — Executes the build command for a package:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Resolves the script via `,c.jsx(n.code,{children:`this.getCode(packageFile)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Runs the build command inside the package directory using the `,c.jsx(n.code,{children:`run`}),` helper function.`]}),`
`,c.jsxs(n.li,{children:[`Returns `,c.jsx(n.code,{children:`true`}),` on successful completion, or `,c.jsx(n.code,{children:`false`}),` on execution failure / if no build script was found.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initGitIgnore(): void`}),` — Adds the build log file path to `,c.jsx(n.code,{children:`.gitignore`}),` under the `,c.jsx(n.code,{children:`# Logs`}),` section.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected saveLog(): void`}),` — Persists the current in-memory log map `,c.jsx(n.code,{children:`this.log`}),` to the log file via `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`private getList(): PackageFile[]`}),` — Scans `,c.jsx(n.code,{children:`this.path`}),`, filters directories (ensures `,c.jsx(n.code,{children:`package.json`}),` exists and `,c.jsx(n.code,{children:`"ui-test": true`}),` is absent), and sorts packages in ascending order based on `,c.jsx(n.code,{children:`ui-priority`}),` (defaults to `,c.jsx(n.code,{children:`500`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};