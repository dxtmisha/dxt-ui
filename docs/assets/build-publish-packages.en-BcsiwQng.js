import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/6. Publish Packages`}),`
`,c.jsx(t.h1,{id:`publishing-packages-to-the-npm-registry`,children:`Publishing Packages to the npm Registry`}),`
`,c.jsxs(t.p,{children:[`In the `,c.jsx(t.strong,{children:`DXT UI`}),` design system, the package distribution and release process across the entire monorepo is fully automated using the `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),` CLI utility. Developers no longer need to manually check published versions on npm, navigate into separate package directories, or worry about release conflicts.`]}),`
`,c.jsx(t.p,{children:`The tool automatically scans the packages directory, queries current live versions from the public npm registry asynchronously, and safely publishes only modified packages.`}),`
`,c.jsx(t.h2,{id:`key-advantages`,children:`Key Advantages`}),`
`,c.jsx(t.h3,{id:`1-automated-differential-npm-registry-auditing`,children:`1. Automated Differential npm Registry Auditing`}),`
`,c.jsxs(t.p,{children:[`Before publishing, `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),` performs an asynchronous `,c.jsx(t.code,{children:`npm view <package> version`}),` check for every package. Only packages whose local version is newer than the version currently on npm (or packages being published for the first time) are published.`]}),`
`,c.jsx(t.h3,{id:`2-conflict-free-publishing-zero-conflicts`,children:`2. Conflict-Free Publishing (Zero Conflicts)`}),`
`,c.jsxs(t.p,{children:[`The utility prevents `,c.jsx(t.code,{children:`E403`}),` / `,c.jsx(t.code,{children:`E409`}),` errors (Cannot publish over existing version) by completely avoiding publish attempts for unchanged packages.`]}),`
`,c.jsx(t.h3,{id:`3-automatic-isolation-of-private-and-internal-packages`,children:`3. Automatic Isolation of Private and Internal Packages`}),`
`,c.jsxs(t.p,{children:[`The orchestrator automatically ignores private packages (`,c.jsx(t.code,{children:`"private": true`}),`) as well as packages flagged with `,c.jsx(t.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsx(t.h2,{id:`step-by-step-guide-what-to-do`,children:`Step-by-Step Guide (What to Do)`}),`
`,c.jsx(t.h3,{id:`step-1-configure-the-packagejson-file`,children:`Step 1. Configure the package.json File`}),`
`,c.jsxs(t.p,{children:[`In your package's `,c.jsx(t.code,{children:`package.json`}),`, ensure the package name, version, and publish scripts are configured properly:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.1",
  "scripts": {
    "publish-to-npm": "npm publish --access public"
  }
}
`})}),`
`,c.jsx(t.h3,{id:`step-2-bump-the-package-version`,children:`Step 2. Bump the Package Version`}),`
`,c.jsxs(t.p,{children:[`When code changes are ready for release, increment the version number in the target `,c.jsx(t.code,{children:`package.json`}),` (for example, from `,c.jsx(t.code,{children:`1.0.0`}),` to `,c.jsx(t.code,{children:`1.0.1`}),`).`]}),`
`,c.jsx(t.h3,{id:`step-3-run-the-publish-command`,children:`Step 3. Run the Publish Command`}),`
`,c.jsxs(t.p,{children:[`Execute `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),` in your terminal from the monorepo root:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsx(t.p,{children:`The script audits the npm registry and publishes only the updated packages:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Publish packages(14)...
Publish packages changed: 1
`})}),`
`,c.jsx(t.p,{children:`If all monorepo packages match the versions on npm, no publish actions are taken:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Publish packages(14)...
Publish packages - no changes
`})}),`
`,c.jsx(t.h2,{id:`configuration-flags-in-packagejson`,children:`Configuration Flags in package.json`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ui-no-publish`}),` (boolean)`]}),`: When set to `,c.jsx(t.code,{children:`true`}),`, the package is excluded from publishing regardless of version changes.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`private`}),` (boolean)`]}),`: Private packages are automatically skipped.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`publish-to-npm`}),` (script)`]}),`: If defined under `,c.jsx(t.code,{children:`scripts`}),`, the orchestrator executes `,c.jsx(t.code,{children:`npm run publish-to-npm`}),`. Otherwise, it falls back to `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`advantages-over-manual-publishing`,children:`Advantages Over Manual Publishing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Release Safety`}),`: Eliminates human errors and accidental deployment of unintended packages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single-Command Batch Releases`}),`: Release updates across dozens of packages in a single run.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CI/CD Integration`}),`: Seamlessly fits into automated release pipelines upon merging into the main branch.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};