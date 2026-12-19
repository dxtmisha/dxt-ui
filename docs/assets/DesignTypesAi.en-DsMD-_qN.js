import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesAi - Low-Level AI Client for Type Generation`}),`
`,c.jsx(n.h1,{id:`class-designtypesai`,children:`Class DesignTypesAi`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesAi`}),` class manages low-level AI interactions during TypeScript declaration extraction, directory resolution, and isolated prompt execution.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isolated Prompt Context`}),` — Enforces strict directives preventing previous conversation history from contaminating generated types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Supplementary Code Context`}),` — Supplies raw JavaScript implementation as background context without erroneously leaking unexported entities into the output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`JSON Response Parsing`}),` — The `,c.jsx(n.code,{children:`toAiJson`}),` method strips markdown blocks and parses structured JSON output from LLM responses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Project Name Resolution`}),` — Resolves and caches the package name from `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — `,c.jsxs(n.em,{children:[`(optional, default `,c.jsx(n.code,{children:`'ai-types-temp'`}),`)`]}),` Directory path containing declaration files.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('ai-types-temp')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`isfilefile-string-boolean`,children:c.jsx(n.code,{children:`isFile(file: string): boolean`})}),`
`,c.jsx(n.p,{children:`Checks if the file is a valid TypeScript declaration file (.d.ts).`}),`
`,c.jsx(n.h3,{id:`isfilejsfile-string-boolean`,children:c.jsx(n.code,{children:`isFileJs(file: string): boolean`})}),`
`,c.jsx(n.p,{children:`Checks if the file is a valid JavaScript file (.js).`}),`
`,c.jsx(n.h3,{id:`getmd5content-string-string`,children:c.jsx(n.code,{children:`getMd5(content: string): string`})}),`
`,c.jsx(n.p,{children:`Generates an MD5 hash for the given text content.`}),`
`,c.jsx(n.h3,{id:`getdirarray-string`,children:c.jsx(n.code,{children:`getDirArray(): string[]`})}),`
`,c.jsx(n.p,{children:`Returns the array of directory path segments.`}),`
`,c.jsx(n.h3,{id:`getprojectname-string`,children:c.jsx(n.code,{children:`getProjectName(): string`})}),`
`,c.jsxs(n.p,{children:[`Returns the project name resolved from `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsx(n.h3,{id:`toaicontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(n.code,{children:`toAi(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsx(n.p,{children:`Sends content and prompt instructions to the configured AI provider and returns the raw string response.`}),`
`,c.jsx(n.h3,{id:`toaicodecontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(n.code,{children:`toAiCode(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsxs(n.p,{children:[`Sends content to the AI via `,c.jsx(n.code,{children:`toAi`}),` and strips markdown code fences (`,c.jsx(n.code,{children:`typescript, `}),`ts, etc.) from the response.`]}),`
`,c.jsx(n.h3,{id:`toaijsontcontent-string-prompt-string-code-string-promiset--undefined`,children:c.jsx(n.code,{children:`toAiJson<T>(content: string, prompt: string, code?: string): Promise<T | undefined>`})}),`
`,c.jsxs(n.p,{children:[`Sends an AI prompt and parses the resulting output into a typed JSON object `,c.jsx(n.code,{children:`T`}),`.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompt = 'Optimize types by stripping internal interfaces'
const result = await ai.toAi(dtsContent, prompt, jsCode)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};