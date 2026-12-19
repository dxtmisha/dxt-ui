import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-build-publish-packages - Publish Packages`}),`
`,c.jsx(n.h1,{id:`dxt-build-publish-packages`,children:`dxt-build-publish-packages`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-build-publish-packages`}),` command provides automated incremental publishing of npm packages across the monorepo workspace. It utilizes the `,c.jsx(n.code,{children:`BuildPublishPackages`}),` class and `,c.jsx(n.code,{children:`PackageFile`}),` wrapper to scan package directories, verify version updates via a local log cache, and publish new releases to the npm registry.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Monorepo Scanning`}),`: Discovers active package directories under `,c.jsx(n.code,{children:`/packages/`}),` that contain a valid `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental Version-Based Caching`}),`: Avoids redundant publications by maintaining a local version registry in `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`. Publication is triggered only when a package's version in `,c.jsx(n.code,{children:`package.json`}),` differs from the cached value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Script Resolution`}),`: Automatically executes the `,c.jsx(n.code,{children:`"publish-to-npm"`}),` script if defined in `,c.jsx(n.code,{children:`package.json`}),`, falling back to standard `,c.jsx(n.code,{children:`npm publish --access public`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Baseline Version Synchronization`}),`: Automatically registers untracked packages into the cache on first run without dispatching unwanted publish calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Publish Exclusion`}),`: Automatically skips packages marked as private (`,c.jsx(n.code,{children:`"private": true`}),` in `,c.jsx(n.code,{children:`package.json`}),`) or flagged with `,c.jsx(n.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Real-Time Stream Logging`}),`: Forwards full stdout and stderr streams of publication commands directly to the console.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(n.p,{children:`The package publication workflow automates version verification and release dispatching:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scan and Cache Initialization`}),`: The `,c.jsx(n.code,{children:`BuildPublishPackages`}),` class reads the publication cache `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),` and scans the packages directory (`,c.jsx(n.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Filter & Validate`}),`: For each directory, it instantiates a `,c.jsx(n.code,{children:`PackageFile`}),` wrapper to verify that `,c.jsx(n.code,{children:`package.json`}),` exists and that it is not excluded (`,c.jsx(n.code,{children:`!packageFile.isNoPublish()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Publication Status Check`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Baseline Registration`}),`: If the package is not yet in the log cache (`,c.jsx(n.code,{children:`this.log[name] === undefined`}),`), its current version is recorded in the cache without running a publish command.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Version Upgrade`}),`: If the package is already logged and its version in `,c.jsx(n.code,{children:`package.json`}),` differs from the cache (`,c.jsx(n.code,{children:`isUpdate`}),`):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`If `,c.jsx(n.code,{children:`"publish-to-npm"`}),` script exists, it executes `,c.jsx(n.code,{children:`npm run publish-to-npm`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Otherwise, it executes `,c.jsx(n.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Log Synchronization`}),`: Upon successful publication of a package, its version is updated in the in-memory cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Persist Logs`}),`: If one or more packages were registered or published (`,c.jsx(n.code,{children:`changed > 0`}),`), the updated cache is saved back to `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`. If no packages required changes, it logs `,c.jsx(n.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.p,{children:`Run the publish command via CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsxs(n.p,{children:[`Or configure it in the monorepo's root `,c.jsx(n.code,{children:`package.json`}),` scripts:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "publish:packages": "dxt-build-publish-packages"
  }
}
`})}),`
`,c.jsx(n.h2,{id:`additional-information`,children:`Additional Information`}),`
`,c.jsxs(n.h3,{id:`log-cache-file-ui-publishlogjson`,children:[`Log Cache File (`,c.jsx(n.code,{children:`ui-publish.log.json`}),`)`]}),`
`,c.jsx(n.p,{children:`The local version cache is stored at:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{children:`./logs/ui-publish.log.json
`})}),`
`,c.jsxs(n.p,{children:[`If you wish to force-republish all packages regardless of version consistency, you can delete this file or reset its contents to empty `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.h3,{id:`excluding-packages-from-publishing`,children:`Excluding Packages from Publishing`}),`
`,c.jsxs(n.p,{children:[`If you want a package to be ignored by the publisher, add one of the following properties to its `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "private": true
}
`})}),`
`,c.jsx(n.p,{children:`or:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "ui-no-publish": true
}
`})}),`
`,c.jsx(n.h3,{id:`custom-publish-command`,children:`Custom Publish Command`}),`
`,c.jsxs(n.p,{children:[`You can define a custom publication script inside the `,c.jsx(n.code,{children:`scripts`}),` section of a package's `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "publish-to-npm": "npm publish --access public --tag next"
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};