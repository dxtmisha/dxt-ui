import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiPrompt - AI Prompt Consolidator`}),`
`,c.jsx(t.h1,{id:`libraryaiprompt-class`,children:`LibraryAiPrompt Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryAiPrompt`}),` class is a developer utility designed to scan directories recursively, compile markdown descriptions, specifications, TypeScript files, and screenshot references, and bundle them into a single consolidated context prompt file for Large Language Models (LLMs).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Prompt Aggregation`}),` — consolidates global coding guidelines, Vue component implementation standards, and module instructions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Directory Crawler`}),` — recursively searches target workspaces and component subdirectories to extract active prompt configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ordered Layout Formatting`}),` — formats sections with clear hierarchical headers, dividing code, types, and architectural descriptions logically.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`High-Priority Rules Standard`}),` — parses dedicated instruction files to prepend final instructions with overriding authority.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File System Integration`}),` — utilizes `,c.jsx(t.code,{children:`PropertiesFile`}),` to load resources and export the finished file to the defined destination.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LibraryAiPrompt`}),` can be initialized with an optional array of extra folders to search.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirs: string[]`}),` — (Optional) Additional directory paths to scan.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPrompt } from '@dxtmisha/scripts'

const consolidator = new LibraryAiPrompt(['custom/path/to/modules'])
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`execution`,children:`Execution`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Core orchestrator that triggers directory scanning, formats the header rules, bundles found module prompts, appends overriding instructions, and writes the consolidated result.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`consolidator.make()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`protected-crawlers--bundlers`,children:`Protected Crawlers & Bundlers`}),`
`,c.jsx(t.h4,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsxs(t.p,{children:[`Recursively crawls directories up to a specific depth limit, ignoring hidden files and returning compiled `,c.jsx(t.code,{children:`LibraryAiPromptItem`}),` instances.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirs: string[]`}),` — (Default: internal `,c.jsx(t.code,{children:`dirs`}),`) Target subdirectories to scan.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string[]`}),` — Current accumulated path segments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit: number`}),` — (Default: `,c.jsx(t.code,{children:`4`}),`) Limit to avoid infinite symlink recursion.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`LibraryAiPromptItem[]`})]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExclude(item: LibraryAiPromptItem): boolean`}),` — Checks whether the library should be excluded based on configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFileOnDirs(dirs: string[]): boolean`}),` — Helper that verifies if any targeted path is a direct file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInPackage(item: LibraryAiPromptItem): boolean`}),` — Checks whether the library is present in root package.json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPackageNames(): Set<string>`}),` — Retrieves the set of package names defined in root package.json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInstruction(): string | undefined`}),` — Formats high-priority override instructions if the file exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getVuePrompt(): string`}),` — Reads and formats standard Vue SFC creation guidelines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGlobalPrompt(): string`}),` — Reads and formats global clean-code guidelines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initGitIgnore(): void`}),` — Adds files and directories generated by this script, and the personal user role file `,c.jsx(t.code,{children:`ai-role.md`}),`, to the project `,c.jsx(t.code,{children:`.gitignore`}),` file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write(prompts: string[]): this`}),` — Saves the compiled strings into the destination prompt file.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};