import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiPromptItem - AI Prompt Aggregator Item`}),`
`,c.jsx(t.h1,{id:`libraryaipromptitem-class`,children:`LibraryAiPromptItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryAiPromptItem`}),` class represents an individual target module or package context block in the AI prompt generation pipeline. It manages discovering, reading, caching, and formatting module-specific resources (such as descriptions, instructions, TypeScript types, and UI screenshot lists) into a coherent section.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Module Discovered Context`}),` — checks for the existence of descriptions, metadata, types, and screenshots within a target subdirectory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Manifest Parsing`}),` — loads and parses the module's `,c.jsx(t.code,{children:`package.json`}),` to extract its official project name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structured Content Bundling`}),` — aggregates discovered files into a single, clean markdown output detailing location, purpose, types, and visual assets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Path Standardizer`}),` — translates relative paths inside raw instruction sheets into absolute, codebase-relative paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Resource Caching`}),` — caches package JSON structures internally to prevent redundant disk read operations.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LibraryAiPromptItem`}),` is initialized with the directory path segments representing the targeted module.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — The path segments to the module directory (e.g. `,c.jsx(t.code,{children:`['packages', 'scripts']`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptItem } from '@dxtmisha/scripts'

const item = new LibraryAiPromptItem(['packages', 'scripts'])
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`execution`,children:`Execution`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Core orchestrator that runs status checks for each type of resource (description, info, types, screenshots), aggregates whatever files are present, and formats them into a unified, clean markdown block for the module.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const promptBlock = item.make()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`status-checkers`,children:`Status Checkers`}),`
`,c.jsxs(t.p,{children:[`All status checkers return `,c.jsx(t.code,{children:`boolean`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPrompt()`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.em,{children:`any`}),` of description, info, types, or screenshots exist for the module.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDescription()`}),` — Verifies if `,c.jsx(t.code,{children:`description.txt`}),` exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInfo()`}),` — Verifies if `,c.jsx(t.code,{children:`info.txt`}),` exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTypes()`}),` — Verifies if `,c.jsx(t.code,{children:`ai-types.txt`}),` exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isScreenshot()`}),` — Checks if `,c.jsx(t.code,{children:`ai-screenshot`}),` directory exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDeveloper()`}),` — Checks if `,c.jsx(t.code,{children:`ai-developer.md`}),` file exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMcp()`}),` — Checks if MCP server resources exist.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`public--protected-helpers`,children:`Public & Protected Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProjectName(): string`}),` — Reads project name from local `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDir(): string[]`}),` — Returns directory path segments array for the module.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMcp(): Record<string, any>[] | undefined`}),` — Reads and returns MCP server resources configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(dirFile: string): string[]`}),` — Returns complete path segment array for the specified file in the module folder.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathString(): string`}),` — Returns the module path segments joined by a slash.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile(dirFile: string): string`}),` — Reads specified file content, updating references to match absolute module directory mapping.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string | undefined`}),` — Formats the module description section if present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(): string | undefined`}),` — Formats the module core overview section if present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypes(): string | undefined`}),` — Copies the module types file into the root `,c.jsx(t.code,{children:`ai-types`}),` folder using the project name and formats the link to the copy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesDirName(): string`}),` — Returns the folder name for the copied types, based on the project name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesPath(): string[]`}),` — Returns the path to the copied types file in the root `,c.jsx(t.code,{children:`ai-types`}),` directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copyTypes(targetPath: string[]): void`}),` — Copies the module types file into the destination `,c.jsx(t.code,{children:`ai-types`}),` directory.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};