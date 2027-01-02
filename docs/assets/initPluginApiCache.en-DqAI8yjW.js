import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/initPluginApiCache - API Cache Initialization`}),`
`,c.jsx(t.h1,{id:`initpluginapicache`,children:c.jsx(t.code,{children:`initPluginApiCache`})}),`
`,c.jsxs(t.p,{children:[`A function to configure and initialize the API caching system. It uses Nitro's built-in storage (`,c.jsx(t.code,{children:`useStorage`}),`) to save, retrieve, and remove cache items. It also includes error handling via `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageKey: string`}),` (default `,c.jsx(t.code,{children:`'Ui_ApiCache'`}),`) — The key prefix for Nitro storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheStepAgeClearOld?: number`}),` — The cache age threshold for automatically clearing outdated data.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initPluginApiCache } from '@dxtmisha/nitro-basic/plugin'

initPluginApiCache('my-custom-cache', 3600)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};