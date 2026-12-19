import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/3. Package Creation`}),`
`,c.jsx(n.h1,{id:`monorepo-package-creation-and-initialization`,children:`Monorepo Package Creation and Initialization`}),`
`,c.jsxs(n.p,{children:[`In the `,c.jsx(n.strong,{children:`DXT UI`}),` design system, the process of creating new packages and libraries across the monorepo is fully automated via the `,c.jsx(n.code,{children:`dxt-package`}),` CLI utility. Developers no longer need to manually configure build pipelines, TypeScript configs, `,c.jsx(n.code,{children:`package.json`}),` manifests, or register new modules in Storybook.`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-package`}),` command (executable `,c.jsx(n.code,{children:`bin/design-package.ts`}),`, class `,c.jsx(n.code,{children:`PackageInit`}),`) scans the monorepo for empty directories and scaffolds a complete, isolated workspace with all required files and integrations in a second.`]}),`
`,c.jsx(n.h2,{id:`key-advantages`,children:`Key Advantages`}),`
`,c.jsx(n.h3,{id:`1-standard-environment-with-zero-boilerplate`,children:`1. Standard Environment with Zero Boilerplate`}),`
`,c.jsxs(n.p,{children:[`Instead of manually creating dozens of configuration files, the developer creates only a single empty directory in `,c.jsx(n.code,{children:`packages/`}),`. The utility automatically generates the complete infrastructure: TypeScript, Vite, build scripts, test suites, and publishing hooks.`]}),`
`,c.jsx(n.h3,{id:`2-automated-storybook-integration`,children:`2. Automated Storybook Integration`}),`
`,c.jsxs(n.p,{children:[`When a package is initialized, the script automatically updates `,c.jsx(n.code,{children:`.storybook/main.ts`}),` in `,c.jsx(n.code,{children:`packages/storybook`}),` to include glob paths for the new package's MDX documentation and stories. Stories and documentation become available immediately.`]}),`
`,c.jsx(n.h3,{id:`3-native-ai-and-typing-standards`,children:`3. Native AI and Typing Standards`}),`
`,c.jsxs(n.p,{children:[`Every new package includes an `,c.jsx(n.code,{children:`ai-resources/`}),` structure, `,c.jsx(n.code,{children:`ai-prompt.md`}),`, `,c.jsx(n.code,{children:`ai-memory.md`}),`, and a standard `,c.jsx(n.code,{children:`src/library.ts`}),` entry point with strict typing.`]}),`
`,c.jsx(n.h2,{id:`step-by-step-guide-what-to-do`,children:`Step-by-Step Guide (What to Do)`}),`
`,c.jsx(n.h3,{id:`step-1-create-an-empty-directory-for-the-package`,children:`Step 1. Create an Empty Directory for the Package`}),`
`,c.jsxs(n.p,{children:[`Inside `,c.jsx(n.code,{children:`packages/`}),`, create an empty directory named in kebab-case (e.g., `,c.jsx(n.code,{children:`media-player`}),` or `,c.jsx(n.code,{children:`notifications`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`mkdir packages/media-player
`})}),`
`,c.jsx(n.h3,{id:`step-2-run-the-package-generation-command`,children:`Step 2. Run the Package Generation Command`}),`
`,c.jsxs(n.p,{children:[`Execute `,c.jsx(n.code,{children:`dxt-package`}),` in your terminal:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsx(n.p,{children:`The generator automatically discovers the empty folder and generates all necessary files:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Initializing package of type: library with templates: undefined
Package init in: packages/media-player
Update storybook...
`})}),`
`,c.jsx(n.h3,{id:`step-3-inspect-the-generated-structure`,children:`Step 3. Inspect the Generated Structure`}),`
`,c.jsx(n.p,{children:`Inside the new package directory, a complete development environment is initialized:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`packages/media-player/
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
`,c.jsx(n.h3,{id:`step-4-command-options-package-types-and-custom-templates`,children:`Step 4. Command Options (Package Types and Custom Templates)`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxt-package`}),` supports flexible command-line options:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default (TypeScript library)`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Specify Package Type (e.g., vue)`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Apply Custom Templates`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Specify Custom Base Directory`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --dir custom-packages
`})}),`
`,c.jsx(n.p,{children:`Available options:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--type`}),` (`,c.jsx(n.code,{children:`-t`}),`): Package template type. Defaults to `,c.jsx(n.code,{children:`library`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--templates`}),`: Directory containing package templates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`): Target packages directory. Defaults to `,c.jsx(n.code,{children:`packages`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Run `,c.jsx(n.code,{children:`npx dxt-package --help`}),` to print the full list of available options.`]}),`
`,c.jsx(n.h2,{id:`automatic-package-integrations`,children:`Automatic Package Integrations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Storybook (`,c.jsx(n.code,{children:`.storybook/main.ts`}),`)`]}),`: Automatically appends `,c.jsx(n.code,{children:"../../${name}/src/**/*.mdx"}),` and `,c.jsx(n.code,{children:"../../${name}/src/**/*.stories.@(js|jsx|mjs|ts|tsx)"}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Name and Prefix`}),`: Resolves the full package name formatted as `,c.jsx(n.code,{children:`@dxtmisha/<name>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Standard `,c.jsx(n.code,{children:`package.json`}),` Scripts`]}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"dev"`}),`: Runs Vite development server.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"build"`}),`: Compiles the package bundle (`,c.jsx(n.code,{children:`vite build`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"test"`}),`: Runs test suites using Vitest.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"prepublishOnly"`}),`: Rebuilds before publishing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"publish-to-npm"`}),`: Publishes to the npm registry (`,c.jsx(n.code,{children:`npm publish --access public`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`advantages-over-manual-setup`,children:`Advantages Over Manual Setup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instant Setup`}),`: Scaffolding takes less than one second.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`100% Architectural Accuracy`}),`: Eliminates Vite, TypeScript, and export configuration bugs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Monorepo Cohesion`}),`: Automatic Storybook registration and unified versioning standards.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};