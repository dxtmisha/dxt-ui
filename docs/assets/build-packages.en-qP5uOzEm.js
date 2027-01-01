import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/5. Build Packages`}),`
`,c.jsx(t.h1,{id:`monorepo-package-building`,children:`Monorepo Package Building`}),`
`,c.jsxs(t.p,{children:[`In the `,c.jsx(t.strong,{children:`DXT UI`}),` design system, the compilation process for all interdependent packages across the monorepo is fully automated using the `,c.jsx(t.code,{children:`dxt-build-packages`}),` CLI utility. Developers no longer need to manually manage module compilation order or spend time recompiling unchanged packages.`]}),`
`,c.jsx(t.p,{children:`The tool manages the entire build pipeline, automatically resolves the dependency build graph via priority settings, and applies intelligent incremental caching.`}),`
`,c.jsx(t.h2,{id:`key-advantages`,children:`Key Advantages`}),`
`,c.jsx(t.h3,{id:`1-intelligent-caching-and-instant-incremental-builds`,children:`1. Intelligent Caching and Instant Incremental Builds`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxt-build-packages`}),` tracks the state of built packages using a local cache file `,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),`. If a package source code and version remain unchanged since the previous build, the compilation step is skipped instantly.`]}),`
`,c.jsxs(t.h3,{id:`2-guaranteed-build-order-via-priorities-ui-priority`,children:[`2. Guaranteed Build Order via Priorities (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Each package in `,c.jsx(t.code,{children:`package.json`}),` can declare its build priority weight via `,c.jsx(t.code,{children:`ui-priority`}),`. The orchestrator sorts packages in ascending numerical order, ensuring foundational libraries (`,c.jsx(t.code,{children:`functional`}),`, `,c.jsx(t.code,{children:`styles`}),`, `,c.jsx(t.code,{children:`constructor`}),`) are compiled before dependent UI components (`,c.jsx(t.code,{children:`d1`}),`) and documentation.`]}),`
`,c.jsx(t.h3,{id:`3-automatic-build-script-discovery`,children:`3. Automatic Build Script Discovery`}),`
`,c.jsxs(t.p,{children:[`The orchestrator determines the optimal compilation command for each package using a structured fallback hierarchy: `,c.jsx(t.code,{children:`prepublishOnly`}),` -> `,c.jsx(t.code,{children:`build-recovery`}),` -> `,c.jsx(t.code,{children:`build`}),`.`]}),`
`,c.jsx(t.h2,{id:`step-by-step-guide-what-to-do`,children:`Step-by-Step Guide (What to Do)`}),`
`,c.jsx(t.h3,{id:`step-1-configure-the-packagejson-file`,children:`Step 1. Configure the package.json File`}),`
`,c.jsxs(t.p,{children:[`Ensure your package's `,c.jsx(t.code,{children:`package.json`}),` includes build scripts and optional `,c.jsx(t.code,{children:`ui-priority`}),` configuration:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.0",
  "ui-priority": 400,
  "scripts": {
    "build": "vite build",
    "prepublishOnly": "npm run build"
  }
}
`})}),`
`,c.jsx(t.h3,{id:`step-2-run-the-build-command`,children:`Step 2. Run the Build Command`}),`
`,c.jsxs(t.p,{children:[`Execute `,c.jsx(t.code,{children:`dxt-build-packages`}),` in your terminal:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-build-packages
`})}),`
`,c.jsxs(t.p,{children:[`The builder scans `,c.jsx(t.code,{children:`packages/`}),`, orders all discovered packages by priority, and builds only those whose versions have changed:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Build packages(14)...
Build packages changed: 2
`})}),`
`,c.jsx(t.p,{children:`If no packages require an update, the builder exits cleanly in a fraction of a second:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Build packages(14)...
Build packages - no changes
`})}),`
`,c.jsx(t.h3,{id:`step-3-inspect-the-build-log-cache`,children:`Step 3. Inspect the Build Log Cache`}),`
`,c.jsxs(t.p,{children:[`After compilation, the built package versions are automatically persisted in `,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "@dxtmisha/functional-basic": "1.0.0",
  "@dxtmisha/functional": "1.0.0",
  "@dxtmisha/styles": "1.0.0",
  "@dxtmisha/constructor": "1.0.0",
  "@dxtmisha/d1": "1.0.0"
}
`})}),`
`,c.jsx(t.h3,{id:`step-4-rebuild-on-code-updates`,children:`Step 4. Rebuild on Code Updates`}),`
`,c.jsxs(t.p,{children:[`When you modify a package and bump its version in `,c.jsx(t.code,{children:`package.json`}),`, re-running `,c.jsx(t.code,{children:`npx dxt-build-packages`}),` automatically detects the version mismatch against the cached log and rebuilds only that modified package.`]}),`
`,c.jsxs(t.h2,{id:`managing-build-priorities-ui-priority`,children:[`Managing Build Priorities (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ui-priority`}),` numerical property in `,c.jsx(t.code,{children:`package.json`}),` defines the compilation sequence. Lower numbers build earlier:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`100 – 200 (Core Utilities and Styles)`}),`: Foundational packages without internal dependencies (`,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`, `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`, `,c.jsx(t.code,{children:`@dxtmisha/styles`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`300 – 400 (Abstractions and Constructors)`}),`: Component engine core and protocols (`,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(t.code,{children:`@dxtmisha/mcp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`500 (Standard Default)`}),`: UI component libraries and design systems (`,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(t.code,{children:`@dxtmisha/figma`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`600 – 900 (Integrations and Documentation)`}),`: High-level consumers and tooling (`,c.jsx(t.code,{children:`@dxtmisha/wiki`}),`, `,c.jsx(t.code,{children:`@dxtmisha/storybook`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`configuration-flags-in-packagejson`,children:`Configuration Flags in package.json`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ui-priority`}),` (number)`]}),`: Priority weight in the build queue (defaults to `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ui-test`}),` (boolean)`]}),`: When set to `,c.jsx(t.code,{children:`true`}),`, the package is considered a test package and is excluded from automated builds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Build Script Priority`}),`: The orchestrator inspects `,c.jsx(t.code,{children:`scripts`}),` and executes the first available command: `,c.jsx(t.code,{children:`prepublishOnly`}),`, then `,c.jsx(t.code,{children:`build-recovery`}),`, then `,c.jsx(t.code,{children:`build`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`advantages-over-manual-builds`,children:`Advantages Over Manual Builds`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Up to 90% Time Savings`}),`: Only packages with version differences are compiled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Eliminates Broken Dependencies`}),`: Guarantees lower-level libraries are compiled before dependent components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full Transparency`}),`: Transparent tracking of all build states in a local log file.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};