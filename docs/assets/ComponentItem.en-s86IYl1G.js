import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/ComponentItem - Component File Generator`}),`
`,c.jsx(t.h1,{id:`componentitem-class`,children:`ComponentItem Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`ComponentItem`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ComponentItem`}),` class is responsible for generating and writing a complete set of boilerplate files for a specific component. It loads built-in templates (`,c.jsx(t.code,{children:`componentDocTemplates`}),`), performs contextual placeholder replacements, and saves files with proper system permissions.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Generates 8 template files`}),`: Creates Vue 3 SFC (`,c.jsx(t.code,{children:`.vue`}),`), entry point `,c.jsx(t.code,{children:`index.ts`}),`, types `,c.jsx(t.code,{children:`types.ts`}),`, materials prompt (`,c.jsx(t.code,{children:`materials/prompt.md`}),`), subcomponents (`,c.jsx(t.code,{children:`subcomponents/.gitignore`}),`), and Storybook documentation (`,c.jsx(t.code,{children:`wiki/ComponentDoc.mdx`}),`, `,c.jsx(t.code,{children:`wiki/ComponentDoc.stories.ts`}),`, `,c.jsx(t.code,{children:`wiki/prompt.md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Placeholder Replacements`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ComponentDoc`}),` -> PascalCase component name (`,c.jsx(t.code,{children:`this.getName()`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component-doc`}),` -> kebab-case component name (`,c.jsx(t.code,{children:`toKebabCase(this.getName())`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[project]`}),` -> package name from `,c.jsx(t.code,{children:`package.json`}),` (`,c.jsx(t.code,{children:`this.getProjectName()`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[path]`}),` -> relative component directory path (`,c.jsx(t.code,{children:`src/components/ComponentName`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(t.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Permission Management`}),`: Automatically invokes `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),` for all written files.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.p,{children:`Accepts the target component directory path:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const component = new ComponentItem('Button')
component.make()
`})}),`
`,c.jsx(t.h3,{id:`class-properties`,children:`Class Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly path: string`}),` — Relative component directory path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected sample: Record<string, string>`}),` — Map of template file paths and raw contents (`,c.jsx(t.code,{children:`componentDocTemplates`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Primary generation method:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Logs component name and path (`,c.jsx(t.code,{children:`Component create: <Name>`}),`, `,c.jsx(t.code,{children:`path: <path>`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Iterates over all template keys from `,c.jsx(t.code,{children:`getFilesSample()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Reads raw template content (`,c.jsx(t.code,{children:`readSample`}),`), executes data replacement (`,c.jsx(t.code,{children:`replacement`}),`), and writes output file (`,c.jsx(t.code,{children:`writeFile`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Logs `,c.jsx(t.code,{children:`end`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getFilePath(path: string): string[]`}),` — Builds destination file path segments using `,c.jsx(t.code,{children:`getComponentPaths(this.path)`}),` with filename replacement.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getFilesSample(): string[]`}),` — Returns the list of all template file keys (`,c.jsx(t.code,{children:`Object.keys(this.sample)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getName(): string`}),` — Extracts the component name from the last segment of `,c.jsx(t.code,{children:`this.path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getProjectName(): string`}),` — Retrieves the project package name from `,c.jsx(t.code,{children:`package.json`}),` or defaults to `,c.jsx(t.code,{children:`'Project'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readPackage(): Record<string, any>`}),` — Reads `,c.jsx(t.code,{children:`package.json`}),` from the current workspace.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readSample(path: string): string`}),` — Reads template file content from the in-memory sample cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected replacement(contentOrPath: string): string`}),` — Performs string substitutions across file paths and template contents.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFile(path: string, content: string): void`}),` — Writes generated file to disk via `,c.jsx(t.code,{children:`PropertiesFile.writeByPath`}),` and applies `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};