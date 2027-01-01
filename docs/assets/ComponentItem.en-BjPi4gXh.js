import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/ComponentItem - Component File Generator`}),`
`,c.jsx(n.h1,{id:`componentitem-class`,children:`ComponentItem Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`ComponentItem`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ComponentItem`}),` class is responsible for generating and writing a complete set of boilerplate files for a specific component. It loads built-in templates (`,c.jsx(n.code,{children:`componentDocTemplates`}),`), performs contextual placeholder replacements, and saves files with proper system permissions.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Generates 8 template files`}),`: Creates Vue 3 SFC (`,c.jsx(n.code,{children:`.vue`}),`), entry point `,c.jsx(n.code,{children:`index.ts`}),`, types `,c.jsx(n.code,{children:`types.ts`}),`, materials prompt (`,c.jsx(n.code,{children:`materials/prompt.md`}),`), subcomponents (`,c.jsx(n.code,{children:`subcomponents/.gitignore`}),`), and Storybook documentation (`,c.jsx(n.code,{children:`wiki/ComponentDoc.mdx`}),`, `,c.jsx(n.code,{children:`wiki/ComponentDoc.stories.ts`}),`, `,c.jsx(n.code,{children:`wiki/prompt.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Placeholder Replacements`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ComponentDoc`}),` -> PascalCase component name (`,c.jsx(n.code,{children:`this.getName()`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component-doc`}),` -> kebab-case component name (`,c.jsx(n.code,{children:`toKebabCase(this.getName())`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[project]`}),` -> package name from `,c.jsx(n.code,{children:`package.json`}),` (`,c.jsx(n.code,{children:`this.getProjectName()`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[path]`}),` -> relative component directory path (`,c.jsx(n.code,{children:`src/components/ComponentName`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(n.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Permission Management`}),`: Automatically invokes `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),` for all written files.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.p,{children:`Accepts the target component directory path:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const component = new ComponentItem('Button')
component.make()
`})}),`
`,c.jsx(n.h3,{id:`class-properties`,children:`Class Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — Relative component directory path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected sample: Record<string, string>`}),` — Map of template file paths and raw contents (`,c.jsx(n.code,{children:`componentDocTemplates`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Primary generation method:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Logs component name and path (`,c.jsx(n.code,{children:`Component create: <Name>`}),`, `,c.jsx(n.code,{children:`path: <path>`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Iterates over all template keys from `,c.jsx(n.code,{children:`getFilesSample()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Reads raw template content (`,c.jsx(n.code,{children:`readSample`}),`), executes data replacement (`,c.jsx(n.code,{children:`replacement`}),`), and writes output file (`,c.jsx(n.code,{children:`writeFile`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Logs `,c.jsx(n.code,{children:`end`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getFilePath(path: string): string[]`}),` — Builds destination file path segments using `,c.jsx(n.code,{children:`getComponentPaths(this.path)`}),` with filename replacement.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getFilesSample(): string[]`}),` — Returns the list of all template file keys (`,c.jsx(n.code,{children:`Object.keys(this.sample)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getName(): string`}),` — Extracts the component name from the last segment of `,c.jsx(n.code,{children:`this.path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getProjectName(): string`}),` — Retrieves the project package name from `,c.jsx(n.code,{children:`package.json`}),` or defaults to `,c.jsx(n.code,{children:`'Project'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readPackage(): Record<string, any>`}),` — Reads `,c.jsx(n.code,{children:`package.json`}),` from the current workspace.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readSample(path: string): string`}),` — Reads template file content from the in-memory sample cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected replacement(contentOrPath: string): string`}),` — Performs string substitutions across file paths and template contents.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFile(path: string, content: string): void`}),` — Writes generated file to disk via `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),` and applies `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};