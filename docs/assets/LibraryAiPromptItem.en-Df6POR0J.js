import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/LibraryAiPromptItem - AI Prompt Aggregator Item`}),`
`,c.jsx(n.h1,{id:`libraryaipromptitem-class`,children:`LibraryAiPromptItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryAiPromptItem`}),` class represents an individual target module or package context block in the AI prompt generation pipeline. It manages discovering, reading, caching, and formatting module-specific resources (such as descriptions, instructions, TypeScript types, and UI screenshot lists) into a coherent section.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Module Discovered Context`}),` — checks for the existence of descriptions, metadata, types, and screenshots within a target subdirectory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Manifest Parsing`}),` — loads and parses the module's `,c.jsx(n.code,{children:`package.json`}),` to extract its official project name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structured Content Bundling`}),` — aggregates discovered files into a single, clean markdown output detailing location, purpose, types, and visual assets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Path Standardizer`}),` — translates relative paths inside raw instruction sheets into absolute, codebase-relative paths.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Resource Caching`}),` — caches package JSON structures internally to prevent redundant disk read operations.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LibraryAiPromptItem`}),` is initialized with the directory path segments representing the targeted module.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — The path segments to the module directory (e.g. `,c.jsx(n.code,{children:`['packages', 'scripts']`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptItem } from '@dxtmisha/scripts'

const item = new LibraryAiPromptItem(['packages', 'scripts'])
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`execution`,children:`Execution`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Core orchestrator that runs status checks for each type of resource (description, info, types, screenshots), aggregates whatever files are present, and formats them into a unified, clean markdown block for the module.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const promptBlock = item.make()
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`status-checkers`,children:`Status Checkers`}),`
`,c.jsxs(n.p,{children:[`All status checkers return `,c.jsx(n.code,{children:`boolean`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPrompt()`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.em,{children:`any`}),` of description, info, types, or screenshots exist for the module.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDescription()`}),` — Verifies if `,c.jsx(n.code,{children:`description.txt`}),` exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInfo()`}),` — Verifies if `,c.jsx(n.code,{children:`info.txt`}),` exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTypes()`}),` — Verifies if `,c.jsx(n.code,{children:`ai-types.txt`}),` exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isScreenshot()`}),` — Checks if `,c.jsx(n.code,{children:`ai-screenshot`}),` directory exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDeveloper()`}),` — Checks if `,c.jsx(n.code,{children:`ai-developer.md`}),` file exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMcp()`}),` — Checks if MCP server resources exist.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`public--protected-helpers`,children:`Public & Protected Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProjectName(): string`}),` — Reads project name from local `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDir(): string[]`}),` — Returns directory path segments array for the module.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMcp(): Record<string, any>[] | undefined`}),` — Reads and returns MCP server resources configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(dirFile: string): string[]`}),` — Returns complete path segment array for the specified file in the module folder.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathString(): string`}),` — Returns the module path segments joined by a slash.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPackageJson(): Record<string, any>`}),` — Reads and caches `,c.jsx(n.code,{children:`package.json`}),` manifest content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFile(dirFile: string): string`}),` — Reads specified file content, updating references to match absolute module directory mapping.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string | undefined`}),` — Formats the module description section if present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(): string | undefined`}),` — Formats the module core overview section if present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypes(): string | undefined`}),` — Copies the module types file into the root `,c.jsx(n.code,{children:`ai-types`}),` folder using the project name and formats the link to the copy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesFileName(): string`}),` — Returns the copied types file name based on the project name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesPath(): string[]`}),` — Returns the path to the copied types file in the root `,c.jsx(n.code,{children:`ai-types`}),` directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`copyTypes(targetPath: string[]): void`}),` — Copies the module types file into the destination `,c.jsx(n.code,{children:`ai-types`}),` directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScreenshot(): string | undefined`}),` — Formats visual reference links and screenshots list if present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScreenshotList(): string[] | undefined`}),` — Lists files inside the `,c.jsx(n.code,{children:`ai-screenshot`}),` subdirectory.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};