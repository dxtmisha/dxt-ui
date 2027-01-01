import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeCli - Claude CLI Service Class`}),`
`,c.jsx(t.h1,{id:`aiclaudecli-class`,children:`AiClaudeCli Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiClaudeCli`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiClaudeCli`}),` class is a concrete implementation of `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` that integrates with the project's environment settings. It automatically loads credentials using `,c.jsx(t.code,{children:`getConfigAi()`}),` to invoke Claude through the shell terminal.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Configuration`}),` — loads API keys and models automatically from the project environment using `,c.jsx(t.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shell-based Generation`}),` — inherits the CLI runner mechanics of `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` to execute terminal commands.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiClaudeCli`}),` class can be instantiated directly without constructor arguments since it automatically retrieves credentials from the environment.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiClaudeCli()

// Generate text through system CLI
const response = await ai.generate('Write a quick sort algorithm in TypeScript.')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.p,{children:[`This class does not define additional public methods. It inherits all configuration and execution methods from `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` and `,c.jsx(t.code,{children:`AiAbstract`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};