import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeAgent - Claude Agent SDK Service Class`}),`
`,c.jsx(n.h1,{id:`aiclaudeagent-class`,children:`AiClaudeAgent Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiClaudeAgent`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeAgent`}),` class is a concrete implementation of `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` that integrates with the project's environment settings. It automatically loads configurations and API keys using `,c.jsx(n.code,{children:`getConfigAi()`}),` to initialize Claude in agent mode.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Configuration`}),` — loads API keys and default models automatically using `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Inherited Agent Features`}),` — supports all features of `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),`, including query execution via the Agent SDK, text streams processing, and file editing permission modes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeAgent`}),` class can be instantiated directly without constructor arguments since it automatically retrieves credentials from the environment.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgent()

// Accumulate instructions/contents
agent.addContent('Ensure all helper files are placed in the utils folder.')

// Run query in agent mode
const response = await agent.generate('Refactor the format functions inside helper.ts.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.p,{children:[`This class does not define additional public methods. It inherits all configuration and execution methods from `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` and `,c.jsx(n.code,{children:`AiAbstract`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};