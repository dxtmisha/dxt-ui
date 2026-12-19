import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/6. Publish Packages`}),`
`,c.jsx(n.h1,{id:`publishing-packages-to-the-npm-registry`,children:`Publishing Packages to the npm Registry`}),`
`,c.jsxs(n.p,{children:[`In the `,c.jsx(n.strong,{children:`DXT UI`}),` design system, the package distribution and release process across the entire monorepo is fully automated using the `,c.jsx(n.code,{children:`dxt-build-publish-packages`}),` CLI utility. Developers no longer need to manually check published versions on npm, navigate into separate package directories, or worry about release conflicts.`]}),`
`,c.jsx(n.p,{children:`The tool automatically scans the packages directory, queries current live versions from the public npm registry asynchronously, and safely publishes only modified packages.`}),`
`,c.jsx(n.h2,{id:`key-advantages`,children:`Key Advantages`}),`
`,c.jsx(n.h3,{id:`1-automated-differential-npm-registry-auditing`,children:`1. Automated Differential npm Registry Auditing`}),`
`,c.jsxs(n.p,{children:[`Before publishing, `,c.jsx(n.code,{children:`dxt-build-publish-packages`}),` performs an asynchronous `,c.jsx(n.code,{children:`npm view <package> version`}),` check for every package. Only packages whose local version is newer than the version currently on npm (or packages being published for the first time) are published.`]}),`
`,c.jsx(n.h3,{id:`2-conflict-free-publishing-zero-conflicts`,children:`2. Conflict-Free Publishing (Zero Conflicts)`}),`
`,c.jsxs(n.p,{children:[`The utility prevents `,c.jsx(n.code,{children:`E403`}),` / `,c.jsx(n.code,{children:`E409`}),` errors (Cannot publish over existing version) by completely avoiding publish attempts for unchanged packages.`]}),`
`,c.jsx(n.h3,{id:`3-automatic-isolation-of-private-and-internal-packages`,children:`3. Automatic Isolation of Private and Internal Packages`}),`
`,c.jsxs(n.p,{children:[`The orchestrator automatically ignores private packages (`,c.jsx(n.code,{children:`"private": true`}),`) as well as packages flagged with `,c.jsx(n.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsx(n.h2,{id:`step-by-step-guide-what-to-do`,children:`Step-by-Step Guide (What to Do)`}),`
`,c.jsx(n.h3,{id:`step-1-configure-the-packagejson-file`,children:`Step 1. Configure the package.json File`}),`
`,c.jsxs(n.p,{children:[`In your package's `,c.jsx(n.code,{children:`package.json`}),`, ensure the package name, version, and publish scripts are configured properly:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.1",
  "scripts": {
    "publish-to-npm": "npm publish --access public"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`step-2-bump-the-package-version`,children:`Step 2. Bump the Package Version`}),`
`,c.jsxs(n.p,{children:[`When code changes are ready for release, increment the version number in the target `,c.jsx(n.code,{children:`package.json`}),` (for example, from `,c.jsx(n.code,{children:`1.0.0`}),` to `,c.jsx(n.code,{children:`1.0.1`}),`).`]}),`
`,c.jsx(n.h3,{id:`step-3-run-the-publish-command`,children:`Step 3. Run the Publish Command`}),`
`,c.jsxs(n.p,{children:[`Execute `,c.jsx(n.code,{children:`dxt-build-publish-packages`}),` in your terminal from the monorepo root:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsx(n.p,{children:`The script audits the npm registry and publishes only the updated packages:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Publish packages(14)...
Publish packages changed: 1
`})}),`
`,c.jsx(n.p,{children:`If all monorepo packages match the versions on npm, no publish actions are taken:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Publish packages(14)...
Publish packages - no changes
`})}),`
`,c.jsx(n.h2,{id:`configuration-flags-in-packagejson`,children:`Configuration Flags in package.json`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ui-no-publish`}),` (boolean)`]}),`: When set to `,c.jsx(n.code,{children:`true`}),`, the package is excluded from publishing regardless of version changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`private`}),` (boolean)`]}),`: Private packages are automatically skipped.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`publish-to-npm`}),` (script)`]}),`: If defined under `,c.jsx(n.code,{children:`scripts`}),`, the orchestrator executes `,c.jsx(n.code,{children:`npm run publish-to-npm`}),`. Otherwise, it falls back to `,c.jsx(n.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`advantages-over-manual-publishing`,children:`Advantages Over Manual Publishing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Release Safety`}),`: Eliminates human errors and accidental deployment of unintended packages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single-Command Batch Releases`}),`: Release updates across dozens of packages in a single run.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CI/CD Integration`}),`: Seamlessly fits into automated release pipelines upon merging into the main branch.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};