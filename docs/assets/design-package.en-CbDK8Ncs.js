import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-package - Package Structure Initialization`}),`
`,c.jsx(n.h1,{id:`dxt-package`,children:`dxt-package`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-package`}),` command automates the initialization of a new package's structure and development environment based on predefined templates. Under the hood, it uses the `,c.jsx(n.code,{children:`PackageInit`}),` and `,c.jsx(n.code,{children:`PackageInitItem`}),` classes to process empty package directories and scaffold them appropriately.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Directory Scanning`}),`: Automatically scans the configured base directory (defaults to `,c.jsx(n.code,{children:`packages/`}),`) and identifies empty package folders that require initialization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Template-Based Scaffolding`}),`: Supports applying specific templates to customize the generation process, adapting the scaffolded structure based on the provided package `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Configuration`}),`: Allows overriding the default package type, templates, and target base directory via command-line options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(n.p,{children:`The package initialization workflow streamlines the creation of new packages:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`The script reads the provided options to determine the package `,c.jsx(n.code,{children:`type`}),` (defaulting to `,c.jsx(n.code,{children:`library`}),`), `,c.jsx(n.code,{children:`templates`}),`, and target `,c.jsx(n.code,{children:`dir`}),`.`]}),`
`,c.jsx(n.li,{children:`It scans the target directory to find any empty folders (directories with no children).`}),`
`,c.jsxs(n.li,{children:[`For each empty directory found, it initializes a `,c.jsx(n.code,{children:`PackageInitItem`}),` instance, passing the package path, type, and templates.`]}),`
`,c.jsx(n.li,{children:`The system then processes these configurations to scaffold the required files and environment structure for the package, making it ready for development.`}),`
`]}),`
`,c.jsx(n.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsxs(n.p,{children:[`To initialize newly created empty package folders with the default `,c.jsx(n.code,{children:`library`}),` type, run:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(n.p,{children:[`To specify a custom package type (e.g., `,c.jsx(n.code,{children:`vue`}),`), run:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsx(n.p,{children:`To apply specific templates, combine them with the type:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsx(n.p,{children:`You can also specify a custom base directory:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1" --dir packages/custom-dir
`})}),`
`,c.jsxs(n.p,{children:[`Run `,c.jsx(n.code,{children:`npx dxt-package --help`}),` to print the full list of available options.`]}),`
`,c.jsx(n.h2,{id:`generated-structure`,children:`Generated Structure`}),`
`,c.jsx(n.p,{children:`When the command processes an empty directory, it scaffolds the base files necessary for the given package type and templates. This typically includes structural files, base configurations, and entry points, transforming an empty folder into a fully functional package environment within the workspace.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};