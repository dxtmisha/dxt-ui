import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeAgentLite - Claude Agent SDK Lite Class`}),`
`,c.jsx(t.h1,{id:`aiclaudeagentlite-class`,children:`AiClaudeAgentLite Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),` class is a lightweight implementation of `,c.jsx(t.code,{children:`AiAbstract`}),` that uses the `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` to interact with Claude in `,c.jsx(t.strong,{children:`Agent Mode`}),`. In agent mode, Claude can run tasks using an interactive tool-calling loop, handle local environments, and perform complex edits.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Agent Loops`}),` — utilizes the interactive `,c.jsx(t.code,{children:`query`}),` generator loop from the Agent SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Auto-Accepting Edits`}),` — configured by default with `,c.jsx(t.code,{children:`permissionMode: 'acceptEdits'`}),` and `,c.jsx(t.code,{children:`allowDangerouslySkipPermissions: true`}),` to enable direct, automated local file manipulations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Graceful Error Handling`}),` — wraps execution loops in try-catch blocks and reports errors to `,c.jsx(t.code,{children:`console.error`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiClaudeAgentLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — The API key for the Anthropic service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — The initial model identifier.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgentLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(t.p,{children:[`These protected methods implement the required extension interface of `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Sets `,c.jsx(t.code,{children:`this.ai`}),` to an empty object to satisfy the baseline initialization contract.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Returns an empty array `,c.jsx(t.code,{children:`[]`}),` (image handling is currently ignored or delegated in agent mode).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Formats and joins accumulated text instructions `,c.jsx(t.code,{children:`contents`}),` using double newlines `,c.jsx(t.code,{children:`\\n\\n`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Orchestrates the Agent SDK `,c.jsx(t.code,{children:`query`}),` generator, listening to the stream messages, capturing the successful `,c.jsx(t.code,{children:`result`}),`, and returning it as a string.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};