import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-package - Package Structure Initialization`}),`
`,c.jsx(t.h1,{id:`dxt-package`,children:`dxt-package`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-package`}),` command automates the initialization of a new package's structure and development environment based on predefined templates. Under the hood, it uses the `,c.jsx(t.code,{children:`PackageInit`}),` and `,c.jsx(t.code,{children:`PackageInitItem`}),` classes to process empty package directories and scaffold them appropriately.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Directory Scanning`}),`: Automatically scans the configured base directory (defaults to `,c.jsx(t.code,{children:`packages/`}),`) and identifies empty package folders that require initialization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Template-Based Scaffolding`}),`: Supports applying specific templates to customize the generation process, adapting the scaffolded structure based on the provided package `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Configuration`}),`: Allows overriding the default package type, templates, and target base directory via command-line options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(t.p,{children:`The package initialization workflow streamlines the creation of new packages:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`The script reads the provided options to determine the package `,c.jsx(t.code,{children:`type`}),` (defaulting to `,c.jsx(t.code,{children:`library`}),`), `,c.jsx(t.code,{children:`templates`}),`, and target `,c.jsx(t.code,{children:`dir`}),`.`]}),`
`,c.jsx(t.li,{children:`It scans the target directory to find any empty folders (directories with no children).`}),`
`,c.jsxs(t.li,{children:[`For each empty directory found, it initializes a `,c.jsx(t.code,{children:`PackageInitItem`}),` instance, passing the package path, type, and templates.`]}),`
`,c.jsx(t.li,{children:`The system then processes these configurations to scaffold the required files and environment structure for the package, making it ready for development.`}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsxs(t.p,{children:[`To initialize newly created empty package folders with the default `,c.jsx(t.code,{children:`library`}),` type, run:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(t.p,{children:[`To specify a custom package type (e.g., `,c.jsx(t.code,{children:`vue`}),`), run:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsx(t.p,{children:`To apply specific templates, combine them with the type:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsx(t.p,{children:`You can also specify a custom base directory:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1" --dir packages/custom-dir
`})}),`
`,c.jsxs(t.p,{children:[`Run `,c.jsx(t.code,{children:`npx dxt-package --help`}),` to print the full list of available options.`]}),`
`,c.jsx(t.h2,{id:`generated-structure`,children:`Generated Structure`}),`
`,c.jsx(t.p,{children:`When the command processes an empty directory, it scaffolds the base files necessary for the given package type and templates. This typically includes structural files, base configurations, and entry points, transforming an empty folder into a fully functional package environment within the workspace.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};