import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiPrompt - AI Prompt Consolidator`}),`
`,c.jsx(n.h1,{id:`libraryaiprompt-class`,children:`LibraryAiPrompt Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryAiPrompt`}),` class is a developer utility designed to scan directories recursively, compile markdown descriptions, specifications, TypeScript files, and screenshot references, and bundle them into a single consolidated context prompt file for Large Language Models (LLMs).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Prompt Aggregation`}),` — consolidates global coding guidelines, Vue component implementation standards, and module instructions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Directory Crawler`}),` — recursively searches target workspaces and component subdirectories to extract active prompt configurations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ordered Layout Formatting`}),` — formats sections with clear hierarchical headers, dividing code, types, and architectural descriptions logically.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`High-Priority Rules Standard`}),` — parses dedicated instruction files to prepend final instructions with overriding authority.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File System Integration`}),` — utilizes `,c.jsx(n.code,{children:`PropertiesFile`}),` to load resources and export the finished file to the defined destination.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LibraryAiPrompt`}),` can be initialized with an optional array of extra folders to search.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirs: string[]`}),` — (Optional) Additional directory paths to scan.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPrompt } from '@dxtmisha/scripts'

const consolidator = new LibraryAiPrompt(['custom/path/to/modules'])
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`execution`,children:`Execution`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Core orchestrator that triggers directory scanning, formats the header rules, bundles found module prompts, appends overriding instructions, and writes the consolidated result.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`consolidator.make()
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`protected-crawlers--bundlers`,children:`Protected Crawlers & Bundlers`}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Recursively crawls directories up to a specific depth limit, ignoring hidden files and returning compiled `,c.jsx(n.code,{children:`LibraryAiPromptItem`}),` instances.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirs: string[]`}),` — (Default: internal `,c.jsx(n.code,{children:`dirs`}),`) Target subdirectories to scan.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string[]`}),` — Current accumulated path segments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — (Default: `,c.jsx(n.code,{children:`4`}),`) Limit to avoid infinite symlink recursion.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`LibraryAiPromptItem[]`})]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExclude(item: LibraryAiPromptItem): boolean`}),` — Checks whether the library should be excluded based on configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFileOnDirs(dirs: string[]): boolean`}),` — Helper that verifies if any targeted path is a direct file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInPackage(item: LibraryAiPromptItem): boolean`}),` — Checks whether the library is present in root package.json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPackageNames(): Set<string>`}),` — Retrieves the set of package names defined in root package.json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInstruction(): string | undefined`}),` — Formats high-priority override instructions if the file exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVuePrompt(): string`}),` — Reads and formats standard Vue SFC creation guidelines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGlobalPrompt(): string`}),` — Reads and formats global clean-code guidelines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initGitIgnore(): void`}),` — Adds files and directories generated by this script, and the personal user role file `,c.jsx(n.code,{children:`ai-role.md`}),`, to the project `,c.jsx(n.code,{children:`.gitignore`}),` file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write(prompts: string[]): this`}),` — Saves the compiled strings into the destination prompt file.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};