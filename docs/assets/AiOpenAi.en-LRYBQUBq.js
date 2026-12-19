import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/AiOpenAi - OpenAI Service Class`}),`
`,c.jsx(n.h1,{id:`aiopenai-class`,children:`AiOpenAi Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiOpenAi`}),` class is a concrete implementation of `,c.jsx(n.code,{children:`AiOpenAiLite`}),` that integrates with the project's environment settings. It automatically loads credentials using `,c.jsx(n.code,{children:`getConfigAi()`}),` to initialize the OpenAI client.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Configuration`}),` — loads API keys and default models automatically using `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Inherited OpenAI Features`}),` — supports all features of `,c.jsx(n.code,{children:`AiOpenAiLite`}),`, including multimodal inputs (images), prompt accumulation, and text generation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiOpenAi`}),` class can be instantiated directly without constructor arguments since it automatically retrieves credentials from the environment.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiOpenAi } from '@dxtmisha/scripts'

const ai = new AiOpenAi()

// Set model (optional, if default is not set or needs to be overridden)
ai.setModel('gpt-4o')

// Accumulate context
ai.addPrompt('You are a professional TypeScript developer.')

// Generate text
const response = await ai.generate('Create an enum for user roles.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.p,{children:[`This class does not define additional public methods. It inherits all configuration and execution methods from `,c.jsx(n.code,{children:`AiOpenAiLite`}),` and `,c.jsx(n.code,{children:`AiAbstract`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};