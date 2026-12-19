import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-build-packages - Build Packages`}),`
`,c.jsx(n.h1,{id:`dxt-build-packages`,children:`dxt-build-packages`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-build-packages`}),` command provides automated incremental building of npm packages across the monorepo workspace. It utilizes the `,c.jsx(n.code,{children:`BuildPackages`}),` class and `,c.jsx(n.code,{children:`PackageFile`}),` wrapper to scan package directories, sort them by build priority, track version changes via a local log cache, and compile only packages with updated versions.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Monorepo Scanning`}),`: Scans the packages directory (`,c.jsx(n.code,{children:`packages/`}),`) and discovers all active packages containing a valid `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Priority-Based Build Ordering (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`: Automatically sorts packages based on the `,c.jsx(n.code,{children:`ui-priority`}),` field in `,c.jsx(n.code,{children:`package.json`}),` (defaults to `,c.jsx(n.code,{children:`500`}),`), ensuring dependencies build in proper order from foundational utilities to high-level components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental Version-Based Caching`}),`: Prevents redundant builds by tracking package versions in a local log cache. Compilation is only triggered when a package version changes or is not yet cached.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Custom Build Code (`,c.jsx(n.code,{children:`--code`}),`)`]}),`: Allows overriding the build command (e.g., `,c.jsx(n.code,{children:`dxt-build-packages --code=types`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Custom Log File & GitIgnore Sync (`,c.jsx(n.code,{children:`--log`}),`)`]}),`: Allows specifying a custom log file name/path (e.g., `,c.jsx(n.code,{children:`--log=ui-types`}),`), automatically registering it in `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Script Resolution`}),`: Automatically resolves the first available build command in `,c.jsx(n.code,{children:`package.json`}),` in strict priority order: `,c.jsx(n.code,{children:`prepublishOnly`}),`, then `,c.jsx(n.code,{children:`build-recovery`}),`, then `,c.jsx(n.code,{children:`build`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Test Package Exclusion`}),`: Automatically skips packages marked with `,c.jsx(n.code,{children:`"ui-test": true`}),` in `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(n.p,{children:`The package compilation workflow runs through the following step-by-step process:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scan and Cache Initialization`}),`: The `,c.jsx(n.code,{children:`BuildPackages`}),` class reads the build cache (`,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),` or custom file) and scans the packages directory (`,c.jsx(n.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Filtering`}),`: A `,c.jsx(n.code,{children:`PackageFile`}),` instance is created for each folder, filtering out non-package folders and test packages (`,c.jsx(n.code,{children:`"ui-test": true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Priority Sorting`}),`: Valid packages are sorted in ascending order according to their `,c.jsx(n.code,{children:`ui-priority`}),` value (defaults to `,c.jsx(n.code,{children:`500`}),` if not specified).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Version Consistency Check`}),`: Compares the current version in `,c.jsx(n.code,{children:`package.json`}),` against the cached version log.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Execute Build`}),`: If a package version differs (or has never been built):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`If `,c.jsx(n.code,{children:`--code`}),` is provided, executes the specified command or `,c.jsx(n.code,{children:`npm run <code-name>`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Otherwise, the build script is resolved from `,c.jsx(n.code,{children:`package.json`}),` by priority (`,c.jsx(n.code,{children:`prepublishOnly`}),` -> `,c.jsx(n.code,{children:`build-recovery`}),` -> `,c.jsx(n.code,{children:`build`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Log Update`}),`: Upon successful build, the package version is recorded in the in-memory log.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence & GitIgnore Update`}),`: If one or more packages were compiled (`,c.jsx(n.code,{children:`changed > 0`}),`), the updated cache is written back to disk, and the log file path is added to `,c.jsx(n.code,{children:`.gitignore`}),`. If no packages required updating, it logs `,c.jsx(n.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.p,{children:`Run the build command via CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`# Standard incremental packages build
npx dxt-build-packages

# Types build with dedicated log cache
npx dxt-build-packages --code=types --log=ui-types
`})}),`
`,c.jsxs(n.p,{children:[`Or configure it in the monorepo's root `,c.jsx(n.code,{children:`package.json`}),` scripts:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "build:packages": "dxt-build-packages",
    "build:types": "dxt-build-packages --code=types --log=ui-types"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`available-cli-options`,children:`Available CLI Options`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-c, --code <CODE>`}),`: Custom build command or npm script name (e.g., `,c.jsx(n.code,{children:`types`}),` or `,c.jsx(n.code,{children:`npm run build:prod`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-d, --dir <DIR>`}),`: Packages directory path (defaults to `,c.jsx(n.code,{children:`packages`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-l, --log <LOG>`}),`: Custom build log file name or path (defaults to `,c.jsx(n.code,{children:`ui-build.log.json`}),` inside `,c.jsx(n.code,{children:`logs/`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`additional-information`,children:`Additional Information`}),`
`,c.jsxs(n.h3,{id:`managing-build-priorities-ui-priority`,children:[`Managing Build Priorities (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(n.p,{children:[`To ensure foundational libraries (e.g. basic utilities or design tokens) compile before dependent UI components, specify a numeric priority in the package's `,c.jsx(n.code,{children:`package.json`}),` (lower numbers execute first):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/functional-basic",
  "ui-priority": 100
}
`})}),`
`,c.jsxs(n.p,{children:[`Packages with `,c.jsx(n.code,{children:`ui-priority: 100`}),` are built prior to packages with default priority `,c.jsx(n.code,{children:`500`}),`.`]}),`
`,c.jsxs(n.h3,{id:`excluding-test-packages-ui-test`,children:[`Excluding Test Packages (`,c.jsx(n.code,{children:`ui-test`}),`)`]}),`
`,c.jsxs(n.p,{children:[`To exclude a package from automated builds, add the following flag to its `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "ui-test": true
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};