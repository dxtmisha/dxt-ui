import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PackageInitItem - Package Item Initializer`}),`
`,c.jsx(n.h1,{id:`packageinititem-class`,children:`PackageInitItem Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PackageInitItem`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PackageInitItem`}),` class handles the detailed initialization of an individual component or sub-package. It manages the file lifecycle—from template application to integration with the main library, `,c.jsx(n.code,{children:`package.json`}),`, and Storybook.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File Generation`}),` — Automatically creates files based on samples and specialized templates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Content Replacement`}),` — Automatically resolves placeholders like `,c.jsx(n.code,{children:`[name]`}),` and `,c.jsx(n.code,{children:`@packages/library`}),` within generated files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Library Integration`}),` — Automatically generates entry points and registers the component in the global library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dependency Management`}),` — Updates the root `,c.jsx(n.code,{children:`package.json`}),` to include the new package in dependencies, exports, and files list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Storybook Automation`}),` — Automatically injects new stories into the Storybook configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`PackageInitItem(name, dir, type, templates)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — The unique name/path identifier of the component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — The absolute path array to the component's target directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — The package type identifier (e.g., `,c.jsx(n.code,{children:`'functional'`}),`, `,c.jsx(n.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`templates?: string`}),` — Optional comma-separated list of templates to be applied.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = new PackageInitItem(
  'button',
  ['path', 'to', 'button'],
  'ui'
)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — executes the complete initialization cycle: file creation, library, `,c.jsx(n.code,{children:`package.json`}),`, and Storybook updates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeStorybook(): this`}),` — updates Storybook configuration (.storybook/main.ts) to include new stories.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`initialization-workflow`,children:`Initialization Workflow`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`make()`}),` is called, the class performs the following steps in order:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File Scaffolding`}),`: It retrieves sample files from the media/templates directory based on the package `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Template Application`}),`: If specific `,c.jsx(n.code,{children:`templates`}),` are provided, it fetches and applies them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File Writing`}),`: It writes the processed files to the target directory, performing necessary content replacements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Integration (Library)`}),`: If a `,c.jsx(n.code,{children:`library.ts`}),` file is created, it triggers the automatic generation of export files in the library root.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Integration (Package)`}),`: It updates the root `,c.jsx(n.code,{children:`package.json`}),` to register the new package's workspace dependency and exports.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Integration (Storybook)`}),`: It scans for the Storybook configuration and adds patterns to include the new component's stories.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`internal-resolution-logic`,children:`Internal Resolution Logic`}),`
`,c.jsx(n.p,{children:`The class uses several internal helpers to resolve naming conventions:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getName()`})}),`: Normalizes the component name for use in file content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getCode()`})}),`: Converts the name to a hyphenated code for package identifiers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getProjectName()`})}),`: Resolves the full NPM package name including the design prefix.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};