import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/BuildPublishPackages - Monorepo Package Publisher`}),`
`,c.jsx(n.h1,{id:`buildpublishpackages-class`,children:`BuildPublishPackages Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`BuildPublishPackages`}),` class is an orchestrator responsible for scanning, filtering, and automatically publishing changed npm packages across the monorepo workspace to the npm registry. It tracks package versions using a local log cache file (`,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`), automatically registers new packages, and publishes packages upon version upgrades.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Monorepo Scanning`}),`: Scans the packages directory (`,c.jsx(n.code,{children:`packages/`}),`) and discovers all active packages containing a valid `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental Version-Based Caching`}),`: Prevents duplicate publications of previously released versions by maintaining a local version registry in `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Publish Command Resolution`}),`: Automatically executes custom `,c.jsx(n.code,{children:`"publish-to-npm"`}),` script if defined in `,c.jsx(n.code,{children:`package.json`}),`, or falls back to default `,c.jsx(n.code,{children:`npm publish --access public`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Baseline Sync for New Packages`}),`: Automatically records current versions of previously untracked packages without re-triggering publish.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Publish Exclusion`}),`: Automatically skips packages marked with `,c.jsx(n.code,{children:`"private": true`}),` or `,c.jsx(n.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Real-Time Stream Logging`}),`: Forwards full stdout and stderr streams of publication commands directly to the console.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Log Persistence`}),`: Writes updated versions to `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),` only when changes have occurred (`,c.jsx(n.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(n.p,{children:[`The constructor accepts a custom packages directory path (defaults to the `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),` constant = `,c.jsx(n.code,{children:`'packages'`}),`) and loads the existing publish cache log from `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BuildPublishPackages } from '@dxtmisha/scripts'

// Initialize using default packages directory ('packages')
const publisher = new BuildPublishPackages()

// Or specify a custom packages path
const customPublisher = new BuildPublishPackages('custom-packages')
await customPublisher.make()
`})}),`
`,c.jsx(n.h3,{id:`class-properties`,children:`Class Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — Monorepo packages root directory path (defaults to `,c.jsx(n.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly log: Record<string, string>`}),` — In-memory map of cached published package versions `,c.jsx(n.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — Main orchestration pipeline:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Scans `,c.jsx(n.code,{children:`this.path`}),` and retrieves folder names via `,c.jsx(n.code,{children:`PropertiesFile.readDir`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Logs total discovered packages count (`,c.jsx(n.code,{children:`Publish packages(N)...`}),`).`]}),`
`,c.jsxs(n.li,{children:[`For each folder, creates a `,c.jsx(n.code,{children:`PackageFile`}),` instance, verifies `,c.jsx(n.code,{children:`package.json`}),` existence, and checks `,c.jsx(n.code,{children:`!packageFile.isNoPublish()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`If the package is not yet registered in the log (`,c.jsx(n.code,{children:`this.log[name] === undefined`}),`), records its current version in the cache and increments `,c.jsx(n.code,{children:`changed`}),`.`]}),`
`,c.jsxs(n.li,{children:[`If the package is already logged and its version is updated (`,c.jsx(n.code,{children:`isUpdate`}),`), executes publication via `,c.jsx(n.code,{children:`packageFile.getCodePublish()`}),` with real-time stdout/stderr output. On success, updates the cache (`,c.jsx(n.code,{children:`updateLog`}),`) and increments `,c.jsx(n.code,{children:`changed`}),`.`]}),`
`,c.jsxs(n.li,{children:[`If `,c.jsx(n.code,{children:`changed > 0`}),`, saves the updated log file to disk (`,c.jsx(n.code,{children:`saveLog`}),`) and logs `,c.jsx(n.code,{children:`Publish packages changed: N`}),`.`]}),`
`,c.jsxs(n.li,{children:[`If no packages required publishing or registration, logs `,c.jsx(n.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — Checks if a package requires publishing via `,c.jsx(n.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getVersionLog(name: string): string`}),` — Retrieves the cached package version from the publish log (returns `,c.jsx(n.code,{children:`'0.0.0'`}),` if the package has not been logged yet).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — Updates the in-memory version entry `,c.jsx(n.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected saveLog(): void`}),` — Persists the current in-memory log map `,c.jsx(n.code,{children:`this.log`}),` to `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),` via `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};