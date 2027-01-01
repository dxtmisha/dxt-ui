import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/3. Package Creation`}),`
`,c.jsx(t.h1,{id:`monorepo-package-creation-and-initialization`,children:`Monorepo Package Creation and Initialization`}),`
`,c.jsxs(t.p,{children:[`In the `,c.jsx(t.strong,{children:`DXT UI`}),` design system, the process of creating new packages and libraries across the monorepo is fully automated via the `,c.jsx(t.code,{children:`dxt-package`}),` CLI utility. Developers no longer need to manually configure build pipelines, TypeScript configs, `,c.jsx(t.code,{children:`package.json`}),` manifests, or register new modules in Storybook.`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-package`}),` command (executable `,c.jsx(t.code,{children:`bin/design-package.ts`}),`, class `,c.jsx(t.code,{children:`PackageInit`}),`) scans the monorepo for empty directories and scaffolds a complete, isolated workspace with all required files and integrations in a second.`]}),`
`,c.jsx(t.h2,{id:`key-advantages`,children:`Key Advantages`}),`
`,c.jsx(t.h3,{id:`1-standard-environment-with-zero-boilerplate`,children:`1. Standard Environment with Zero Boilerplate`}),`
`,c.jsxs(t.p,{children:[`Instead of manually creating dozens of configuration files, the developer creates only a single empty directory in `,c.jsx(t.code,{children:`packages/`}),`. The utility automatically generates the complete infrastructure: TypeScript, Vite, build scripts, test suites, and publishing hooks.`]}),`
`,c.jsx(t.h3,{id:`2-automated-storybook-integration`,children:`2. Automated Storybook Integration`}),`
`,c.jsxs(t.p,{children:[`When a package is initialized, the script automatically updates `,c.jsx(t.code,{children:`.storybook/main.ts`}),` in `,c.jsx(t.code,{children:`packages/storybook`}),` to include glob paths for the new package's MDX documentation and stories. Stories and documentation become available immediately.`]}),`
`,c.jsx(t.h3,{id:`3-native-ai-and-typing-standards`,children:`3. Native AI and Typing Standards`}),`
`,c.jsxs(t.p,{children:[`Every new package includes an `,c.jsx(t.code,{children:`ai-resources/`}),` structure, `,c.jsx(t.code,{children:`ai-prompt.md`}),`, `,c.jsx(t.code,{children:`ai-memory.md`}),`, and a standard `,c.jsx(t.code,{children:`src/library.ts`}),` entry point with strict typing.`]}),`
`,c.jsx(t.h2,{id:`step-by-step-guide-what-to-do`,children:`Step-by-Step Guide (What to Do)`}),`
`,c.jsx(t.h3,{id:`step-1-create-an-empty-directory-for-the-package`,children:`Step 1. Create an Empty Directory for the Package`}),`
`,c.jsxs(t.p,{children:[`Inside `,c.jsx(t.code,{children:`packages/`}),`, create an empty directory named in kebab-case (e.g., `,c.jsx(t.code,{children:`media-player`}),` or `,c.jsx(t.code,{children:`notifications`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`mkdir packages/media-player
`})}),`
`,c.jsx(t.h3,{id:`step-2-run-the-package-generation-command`,children:`Step 2. Run the Package Generation Command`}),`
`,c.jsxs(t.p,{children:[`Execute `,c.jsx(t.code,{children:`dxt-package`}),` in your terminal:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsx(t.p,{children:`The generator automatically discovers the empty folder and generates all necessary files:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Initializing package of type: library with templates: undefined
Package init in: packages/media-player
Update storybook...
`})}),`
`,c.jsx(t.h3,{id:`step-3-inspect-the-generated-structure`,children:`Step 3. Inspect the Generated Structure`}),`
`,c.jsx(t.p,{children:`Inside the new package directory, a complete development environment is initialized:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`packages/media-player/
├── package.json               # Manifest with dependencies, build scripts, and exports
├── tsconfig.json              # Base TypeScript configuration
├── tsconfig.app.json          # Application bundler configuration
├── tsconfig.node.json         # Node.js environment configuration
├── vite.config.ts             # Vite library build setup
├── .gitignore                 # Build artifact and local file ignore rules
├── README.md                  # Package documentation
├── LICENSE                    # Project license (MIT)
├── CHANGELOG.md               # Version changelog
├── ai-prompt.md               # AI system prompt context
├── ai-memory.md               # AI assistant local memory
├── src/
│   ├── library.ts             # Main entry point and barrel exports
│   ├── config.ts              # Package constants and configuration
│   └── types.ts               # Interfaces and types
`})}),`
`,c.jsx(t.h3,{id:`step-4-command-options-package-types-and-custom-templates`,children:`Step 4. Command Options (Package Types and Custom Templates)`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxt-package`}),` supports flexible command-line options:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default (TypeScript library)`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Specify Package Type (e.g., vue)`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Apply Custom Templates`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Specify Custom Base Directory`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --dir custom-packages
`})}),`
`,c.jsx(t.p,{children:`Available options:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--type`}),` (`,c.jsx(t.code,{children:`-t`}),`): Package template type. Defaults to `,c.jsx(t.code,{children:`library`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--templates`}),`: Directory containing package templates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`): Target packages directory. Defaults to `,c.jsx(t.code,{children:`packages`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Run `,c.jsx(t.code,{children:`npx dxt-package --help`}),` to print the full list of available options.`]}),`
`,c.jsx(t.h2,{id:`automatic-package-integrations`,children:`Automatic Package Integrations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Storybook (`,c.jsx(t.code,{children:`.storybook/main.ts`}),`)`]}),`: Automatically appends `,c.jsx(t.code,{children:"../../${name}/src/**/*.mdx"}),` and `,c.jsx(t.code,{children:"../../${name}/src/**/*.stories.@(js|jsx|mjs|ts|tsx)"}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Name and Prefix`}),`: Resolves the full package name formatted as `,c.jsx(t.code,{children:`@dxtmisha/<name>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Standard `,c.jsx(t.code,{children:`package.json`}),` Scripts`]}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"dev"`}),`: Runs Vite development server.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"build"`}),`: Compiles the package bundle (`,c.jsx(t.code,{children:`vite build`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"test"`}),`: Runs test suites using Vitest.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"prepublishOnly"`}),`: Rebuilds before publishing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"publish-to-npm"`}),`: Publishes to the npm registry (`,c.jsx(t.code,{children:`npm publish --access public`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`advantages-over-manual-setup`,children:`Advantages Over Manual Setup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instant Setup`}),`: Scaffolding takes less than one second.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`100% Architectural Accuracy`}),`: Eliminates Vite, TypeScript, and export configuration bugs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Monorepo Cohesion`}),`: Automatic Storybook registration and unified versioning standards.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};