import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeCli - Claude CLI Service Class`}),`
`,c.jsx(n.h1,{id:`aiclaudecli-class`,children:`AiClaudeCli Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiClaudeCli`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeCli`}),` class is a concrete implementation of `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` that integrates with the project's environment settings. It automatically loads credentials using `,c.jsx(n.code,{children:`getConfigAi()`}),` to invoke Claude through the shell terminal.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Configuration`}),` — loads API keys and models automatically from the project environment using `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Shell-based Generation`}),` — inherits the CLI runner mechanics of `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` to execute terminal commands.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeCli`}),` class can be instantiated directly without constructor arguments since it automatically retrieves credentials from the environment.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiClaudeCli()

// Generate text through system CLI
const response = await ai.generate('Write a quick sort algorithm in TypeScript.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.p,{children:[`This class does not define additional public methods. It inherits all configuration and execution methods from `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` and `,c.jsx(n.code,{children:`AiAbstract`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};