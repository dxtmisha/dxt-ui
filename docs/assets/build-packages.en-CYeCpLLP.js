import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-build-packages - Build Packages`}),`
`,c.jsx(t.h1,{id:`dxt-build-packages`,children:`dxt-build-packages`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-build-packages`}),` command provides automated incremental building of npm packages across the monorepo workspace. It utilizes the `,c.jsx(t.code,{children:`BuildPackages`}),` class and `,c.jsx(t.code,{children:`PackageFile`}),` wrapper to scan package directories, sort them by build priority, track version changes via a local log cache, and compile only packages with updated versions.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Monorepo Scanning`}),`: Scans the packages directory (`,c.jsx(t.code,{children:`packages/`}),`) and discovers all active packages containing a valid `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Priority-Based Build Ordering (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`: Automatically sorts packages based on the `,c.jsx(t.code,{children:`ui-priority`}),` field in `,c.jsx(t.code,{children:`package.json`}),` (defaults to `,c.jsx(t.code,{children:`500`}),`), ensuring dependencies build in proper order from foundational utilities to high-level components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Incremental Version-Based Caching`}),`: Prevents redundant builds by tracking package versions in a local log cache. Compilation is only triggered when a package version changes or is not yet cached.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Custom Build Code (`,c.jsx(t.code,{children:`--code`}),`)`]}),`: Allows overriding the build command (e.g., `,c.jsx(t.code,{children:`dxt-build-packages --code=types`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Custom Log File & GitIgnore Sync (`,c.jsx(t.code,{children:`--log`}),`)`]}),`: Allows specifying a custom log file name/path (e.g., `,c.jsx(t.code,{children:`--log=ui-types`}),`), automatically registering it in `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Script Resolution`}),`: Automatically resolves the first available build command in `,c.jsx(t.code,{children:`package.json`}),` in strict priority order: `,c.jsx(t.code,{children:`prepublishOnly`}),`, then `,c.jsx(t.code,{children:`build-recovery`}),`, then `,c.jsx(t.code,{children:`build`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Test Package Exclusion`}),`: Automatically skips packages marked with `,c.jsx(t.code,{children:`"ui-test": true`}),` in `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(t.p,{children:`The package compilation workflow runs through the following step-by-step process:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scan and Cache Initialization`}),`: The `,c.jsx(t.code,{children:`BuildPackages`}),` class reads the build cache (`,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),` or custom file) and scans the packages directory (`,c.jsx(t.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Filtering`}),`: A `,c.jsx(t.code,{children:`PackageFile`}),` instance is created for each folder, filtering out non-package folders and test packages (`,c.jsx(t.code,{children:`"ui-test": true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Priority Sorting`}),`: Valid packages are sorted in ascending order according to their `,c.jsx(t.code,{children:`ui-priority`}),` value (defaults to `,c.jsx(t.code,{children:`500`}),` if not specified).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Version Consistency Check`}),`: Compares the current version in `,c.jsx(t.code,{children:`package.json`}),` against the cached version log.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Execute Build`}),`: If a package version differs (or has never been built):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`If `,c.jsx(t.code,{children:`--code`}),` is provided, executes the specified command or `,c.jsx(t.code,{children:`npm run <code-name>`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Otherwise, the build script is resolved from `,c.jsx(t.code,{children:`package.json`}),` by priority (`,c.jsx(t.code,{children:`prepublishOnly`}),` -> `,c.jsx(t.code,{children:`build-recovery`}),` -> `,c.jsx(t.code,{children:`build`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Log Update`}),`: Upon successful build, the package version is recorded in the in-memory log.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence & GitIgnore Update`}),`: If one or more packages were compiled (`,c.jsx(t.code,{children:`changed > 0`}),`), the updated cache is written back to disk, and the log file path is added to `,c.jsx(t.code,{children:`.gitignore`}),`. If no packages required updating, it logs `,c.jsx(t.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.p,{children:`Run the build command via CLI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`# Standard incremental packages build
npx dxt-build-packages

# Types build with dedicated log cache
npx dxt-build-packages --code=types --log=ui-types
`})}),`
`,c.jsxs(t.p,{children:[`Or configure it in the monorepo's root `,c.jsx(t.code,{children:`package.json`}),` scripts:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "build:packages": "dxt-build-packages",
    "build:types": "dxt-build-packages --code=types --log=ui-types"
  }
}
`})}),`
`,c.jsx(t.h3,{id:`available-cli-options`,children:`Available CLI Options`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`-c, --code <CODE>`}),`: Custom build command or npm script name (e.g., `,c.jsx(t.code,{children:`types`}),` or `,c.jsx(t.code,{children:`npm run build:prod`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`-d, --dir <DIR>`}),`: Packages directory path (defaults to `,c.jsx(t.code,{children:`packages`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`-l, --log <LOG>`}),`: Custom build log file name or path (defaults to `,c.jsx(t.code,{children:`ui-build.log.json`}),` inside `,c.jsx(t.code,{children:`logs/`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`additional-information`,children:`Additional Information`}),`
`,c.jsxs(t.h3,{id:`managing-build-priorities-ui-priority`,children:[`Managing Build Priorities (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(t.p,{children:[`To ensure foundational libraries (e.g. basic utilities or design tokens) compile before dependent UI components, specify a numeric priority in the package's `,c.jsx(t.code,{children:`package.json`}),` (lower numbers execute first):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/functional-basic",
  "ui-priority": 100
}
`})}),`
`,c.jsxs(t.p,{children:[`Packages with `,c.jsx(t.code,{children:`ui-priority: 100`}),` are built prior to packages with default priority `,c.jsx(t.code,{children:`500`}),`.`]}),`
`,c.jsxs(t.h3,{id:`excluding-test-packages-ui-test`,children:[`Excluding Test Packages (`,c.jsx(t.code,{children:`ui-test`}),`)`]}),`
`,c.jsxs(t.p,{children:[`To exclude a package from automated builds, add the following flag to its `,c.jsx(t.code,{children:`package.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "ui-test": true
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};