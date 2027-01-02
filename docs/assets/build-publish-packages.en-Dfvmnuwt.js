import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-build-publish-packages - Publish Packages`}),`
`,c.jsx(t.h1,{id:`dxt-build-publish-packages`,children:`dxt-build-publish-packages`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),` command provides automated incremental publishing of npm packages across the monorepo workspace. It utilizes the `,c.jsx(t.code,{children:`BuildPublishPackages`}),` class and `,c.jsx(t.code,{children:`PackageFile`}),` wrapper to scan package directories, verify version updates via a local log cache, and publish new releases to the npm registry.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Monorepo Scanning`}),`: Discovers active package directories under `,c.jsx(t.code,{children:`/packages/`}),` that contain a valid `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Incremental Version-Based Caching`}),`: Avoids redundant publications by maintaining a local version registry in `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`. Publication is triggered only when a package's version in `,c.jsx(t.code,{children:`package.json`}),` differs from the cached value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Script Resolution`}),`: Automatically executes the `,c.jsx(t.code,{children:`"publish-to-npm"`}),` script if defined in `,c.jsx(t.code,{children:`package.json`}),`, falling back to standard `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Baseline Version Synchronization`}),`: Automatically registers untracked packages into the cache on first run without dispatching unwanted publish calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Publish Exclusion`}),`: Automatically skips packages marked as private (`,c.jsx(t.code,{children:`"private": true`}),` in `,c.jsx(t.code,{children:`package.json`}),`) or flagged with `,c.jsx(t.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Real-Time Stream Logging`}),`: Forwards full stdout and stderr streams of publication commands directly to the console.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(t.p,{children:`The package publication workflow automates version verification and release dispatching:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scan and Cache Initialization`}),`: The `,c.jsx(t.code,{children:`BuildPublishPackages`}),` class reads the publication cache `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),` and scans the packages directory (`,c.jsx(t.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Filter & Validate`}),`: For each directory, it instantiates a `,c.jsx(t.code,{children:`PackageFile`}),` wrapper to verify that `,c.jsx(t.code,{children:`package.json`}),` exists and that it is not excluded (`,c.jsx(t.code,{children:`!packageFile.isNoPublish()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Publication Status Check`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Baseline Registration`}),`: If the package is not yet in the log cache (`,c.jsx(t.code,{children:`this.log[name] === undefined`}),`), its current version is recorded in the cache without running a publish command.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Version Upgrade`}),`: If the package is already logged and its version in `,c.jsx(t.code,{children:`package.json`}),` differs from the cache (`,c.jsx(t.code,{children:`isUpdate`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`If `,c.jsx(t.code,{children:`"publish-to-npm"`}),` script exists, it executes `,c.jsx(t.code,{children:`npm run publish-to-npm`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Otherwise, it executes `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Log Synchronization`}),`: Upon successful publication of a package, its version is updated in the in-memory cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Persist Logs`}),`: If one or more packages were registered or published (`,c.jsx(t.code,{children:`changed > 0`}),`), the updated cache is saved back to `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`. If no packages required changes, it logs `,c.jsx(t.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.p,{children:`Run the publish command via CLI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsxs(t.p,{children:[`Or configure it in the monorepo's root `,c.jsx(t.code,{children:`package.json`}),` scripts:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "publish:packages": "dxt-build-publish-packages"
  }
}
`})}),`
`,c.jsx(t.h2,{id:`additional-information`,children:`Additional Information`}),`
`,c.jsxs(t.h3,{id:`log-cache-file-ui-publishlogjson`,children:[`Log Cache File (`,c.jsx(t.code,{children:`ui-publish.log.json`}),`)`]}),`
`,c.jsx(t.p,{children:`The local version cache is stored at:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`./logs/ui-publish.log.json
`})}),`
`,c.jsxs(t.p,{children:[`If you wish to force-republish all packages regardless of version consistency, you can delete this file or reset its contents to empty `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.h3,{id:`excluding-packages-from-publishing`,children:`Excluding Packages from Publishing`}),`
`,c.jsxs(t.p,{children:[`If you want a package to be ignored by the publisher, add one of the following properties to its `,c.jsx(t.code,{children:`package.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "private": true
}
`})}),`
`,c.jsx(t.p,{children:`or:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "ui-no-publish": true
}
`})}),`
`,c.jsx(t.h3,{id:`custom-publish-command`,children:`Custom Publish Command`}),`
`,c.jsxs(t.p,{children:[`You can define a custom publication script inside the `,c.jsx(t.code,{children:`scripts`}),` section of a package's `,c.jsx(t.code,{children:`package.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "publish-to-npm": "npm publish --access public --tag next"
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};