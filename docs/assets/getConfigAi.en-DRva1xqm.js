import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Functions/getConfigAi - Get AI configuration`}),`
`,c.jsx(r.h1,{id:`getconfigai`,children:c.jsx(r.code,{children:`getConfigAi`})}),`
`,c.jsxs(r.blockquote,{children:[`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Internal API.`}),` `,c.jsx(r.code,{children:`getConfigAi`}),` is used inside `,c.jsx(r.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsx(r.p,{children:`The function returns the AI configuration, including the API key and model.`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`[string, string]`}),` — a tuple with the API key and the model name.`]}),`
`,c.jsx(r.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(r.p,{children:[`The function retrieves the configuration values from the `,c.jsx(r.code,{children:`PropertiesConfig`}),` class, which manages project-level settings.`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:"const [apiKey, model] = getConfigAi()\nconsole.log(`API Key: ${apiKey}, Model: ${model}`)\n"})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};