import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesAi - Low-Level AI Client for Type Generation`}),`
`,c.jsx(t.h1,{id:`class-designtypesai`,children:`Class DesignTypesAi`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesAi`}),` class manages low-level AI interactions during TypeScript declaration extraction, directory resolution, and isolated prompt execution.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isolated Prompt Context`}),` — Enforces strict directives preventing previous conversation history from contaminating generated types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Supplementary Code Context`}),` — Supplies raw JavaScript implementation as background context without erroneously leaking unexported entities into the output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`JSON Response Parsing`}),` — The `,c.jsx(t.code,{children:`toAiJson`}),` method strips markdown blocks and parses structured JSON output from LLM responses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Project Name Resolution`}),` — Resolves and caches the package name from `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — `,c.jsxs(t.em,{children:[`(optional, default `,c.jsx(t.code,{children:`'ai-types-temp'`}),`)`]}),` Directory path containing declaration files.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('ai-types-temp')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`isfilefile-string-boolean`,children:c.jsx(t.code,{children:`isFile(file: string): boolean`})}),`
`,c.jsx(t.p,{children:`Checks if the file is a valid TypeScript declaration file (.d.ts).`}),`
`,c.jsx(t.h3,{id:`isfilejsfile-string-boolean`,children:c.jsx(t.code,{children:`isFileJs(file: string): boolean`})}),`
`,c.jsx(t.p,{children:`Checks if the file is a valid JavaScript file (.js).`}),`
`,c.jsx(t.h3,{id:`getmd5content-string-string`,children:c.jsx(t.code,{children:`getMd5(content: string): string`})}),`
`,c.jsx(t.p,{children:`Generates an MD5 hash for the given text content.`}),`
`,c.jsx(t.h3,{id:`getdirarray-string`,children:c.jsx(t.code,{children:`getDirArray(): string[]`})}),`
`,c.jsx(t.p,{children:`Returns the array of directory path segments.`}),`
`,c.jsx(t.h3,{id:`getprojectname-string`,children:c.jsx(t.code,{children:`getProjectName(): string`})}),`
`,c.jsxs(t.p,{children:[`Returns the project name resolved from `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsx(t.h3,{id:`toaicontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(t.code,{children:`toAi(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsx(t.p,{children:`Sends content and prompt instructions to the configured AI provider and returns the raw string response.`}),`
`,c.jsx(t.h3,{id:`toaicodecontent-string-prompt-string-code-string-promisestring--undefined`,children:c.jsx(t.code,{children:`toAiCode(content: string, prompt: string, code?: string): Promise<string | undefined>`})}),`
`,c.jsxs(t.p,{children:[`Sends content to the AI via `,c.jsx(t.code,{children:`toAi`}),` and strips markdown code fences (`,c.jsx(t.code,{children:`typescript, `}),`ts, etc.) from the response.`]}),`
`,c.jsx(t.h3,{id:`toaijsontcontent-string-prompt-string-code-string-promiset--undefined`,children:c.jsx(t.code,{children:`toAiJson<T>(content: string, prompt: string, code?: string): Promise<T | undefined>`})}),`
`,c.jsxs(t.p,{children:[`Sends an AI prompt and parses the resulting output into a typed JSON object `,c.jsx(t.code,{children:`T`}),`.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompt = 'Optimize types by stripping internal interfaces'
const result = await ai.toAi(dtsContent, prompt, jsCode)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};