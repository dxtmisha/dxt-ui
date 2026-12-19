import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/AiZAi - Z.ai (Zhipu AI) Service Class`}),`
`,c.jsx(n.h1,{id:`aizai-class`,children:`AiZAi Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiZAi`}),` class is a concrete implementation of `,c.jsx(n.code,{children:`AiZAiLite`}),` that integrates with the project's environment settings. It automatically loads credentials using `,c.jsx(n.code,{children:`getConfigAi()`}),` to initialize the Zhipu AI client (Z.ai).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Configuration`}),` — loads API keys and default models automatically using `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Inherited Z.ai Features`}),` — supports all features of `,c.jsx(n.code,{children:`AiZAiLite`}),` and `,c.jsx(n.code,{children:`AiOpenAiLite`}),` using OpenAI-compatible endpoints configured with the Z.ai base URL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiZAi`}),` class can be instantiated directly without constructor arguments since it automatically retrieves credentials from the environment.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiZAi } from '@dxtmisha/scripts'

const ai = new AiZAi()

// Set model (optional, if default is not set or needs to be overridden)
ai.setModel('glm-4')

// Accumulate context
ai.addPrompt('You are a helpful assistant.')

// Generate text
const response = await ai.generate('Explain the concept of monads.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.p,{children:[`This class does not define additional public methods. It inherits all configuration and execution methods from `,c.jsx(n.code,{children:`AiZAiLite`}),`, `,c.jsx(n.code,{children:`AiOpenAiLite`}),`, and `,c.jsx(n.code,{children:`AiAbstract`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};