import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PackageInitItem - Package Item Initializer`}),`
`,c.jsx(t.h1,{id:`packageinititem-class`,children:`PackageInitItem Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PackageInitItem`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PackageInitItem`}),` class handles the detailed initialization of an individual component or sub-package. It manages the file lifecycle—from template application to integration with the main library, `,c.jsx(t.code,{children:`package.json`}),`, and Storybook.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File Generation`}),` — Automatically creates files based on samples and specialized templates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Content Replacement`}),` — Automatically resolves placeholders like `,c.jsx(t.code,{children:`[name]`}),` and `,c.jsx(t.code,{children:`@packages/library`}),` within generated files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Library Integration`}),` — Automatically generates entry points and registers the component in the global library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dependency Management`}),` — Updates the root `,c.jsx(t.code,{children:`package.json`}),` to include the new package in dependencies, exports, and files list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Storybook Automation`}),` — Automatically injects new stories into the Storybook configuration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`PackageInitItem(name, dir, type, templates)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — The unique name/path identifier of the component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — The absolute path array to the component's target directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — The package type identifier (e.g., `,c.jsx(t.code,{children:`'functional'`}),`, `,c.jsx(t.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`templates?: string`}),` — Optional comma-separated list of templates to be applied.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = new PackageInitItem(
  'button',
  ['path', 'to', 'button'],
  'ui'
)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — executes the complete initialization cycle: file creation, library, `,c.jsx(t.code,{children:`package.json`}),`, and Storybook updates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeStorybook(): this`}),` — updates Storybook configuration (.storybook/main.ts) to include new stories.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`initialization-workflow`,children:`Initialization Workflow`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`make()`}),` is called, the class performs the following steps in order:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File Scaffolding`}),`: It retrieves sample files from the media/templates directory based on the package `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Template Application`}),`: If specific `,c.jsx(t.code,{children:`templates`}),` are provided, it fetches and applies them.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File Writing`}),`: It writes the processed files to the target directory, performing necessary content replacements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Integration (Library)`}),`: If a `,c.jsx(t.code,{children:`library.ts`}),` file is created, it triggers the automatic generation of export files in the library root.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Integration (Package)`}),`: It updates the root `,c.jsx(t.code,{children:`package.json`}),` to register the new package's workspace dependency and exports.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Integration (Storybook)`}),`: It scans for the Storybook configuration and adds patterns to include the new component's stories.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`internal-resolution-logic`,children:`Internal Resolution Logic`}),`
`,c.jsx(t.p,{children:`The class uses several internal helpers to resolve naming conventions:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getName()`})}),`: Normalizes the component name for use in file content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getCode()`})}),`: Converts the name to a hyphenated code for package identifiers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getProjectName()`})}),`: Resolves the full NPM package name including the design prefix.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};