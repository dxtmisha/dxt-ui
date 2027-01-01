import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeAgentLite - Claude Agent SDK Lite Class`}),`
`,c.jsx(n.h1,{id:`aiclaudeagentlite-class`,children:`AiClaudeAgentLite Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` class is a lightweight implementation of `,c.jsx(n.code,{children:`AiAbstract`}),` that uses the `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` to interact with Claude in `,c.jsx(n.strong,{children:`Agent Mode`}),`. In agent mode, Claude can run tasks using an interactive tool-calling loop, handle local environments, and perform complex edits.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Agent Loops`}),` — utilizes the interactive `,c.jsx(n.code,{children:`query`}),` generator loop from the Agent SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Auto-Accepting Edits`}),` — configured by default with `,c.jsx(n.code,{children:`permissionMode: 'acceptEdits'`}),` and `,c.jsx(n.code,{children:`allowDangerouslySkipPermissions: true`}),` to enable direct, automated local file manipulations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Graceful Error Handling`}),` — wraps execution loops in try-catch blocks and reports errors to `,c.jsx(n.code,{children:`console.error`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeAgentLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — The API key for the Anthropic service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — The initial model identifier.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgentLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(n.p,{children:[`These protected methods implement the required extension interface of `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Sets `,c.jsx(n.code,{children:`this.ai`}),` to an empty object to satisfy the baseline initialization contract.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Returns an empty array `,c.jsx(n.code,{children:`[]`}),` (image handling is currently ignored or delegated in agent mode).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Formats and joins accumulated text instructions `,c.jsx(n.code,{children:`contents`}),` using double newlines `,c.jsx(n.code,{children:`\\n\\n`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Orchestrates the Agent SDK `,c.jsx(n.code,{children:`query`}),` generator, listening to the stream messages, capturing the successful `,c.jsx(n.code,{children:`result`}),`, and returning it as a string.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};