import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/initPluginApiCache - API Cache Initialization`}),`
`,c.jsx(r.h1,{id:`initpluginapicache`,children:c.jsx(r.code,{children:`initPluginApiCache`})}),`
`,c.jsxs(r.p,{children:[`A function to configure and initialize the API caching system. It uses Nitro's built-in storage (`,c.jsx(r.code,{children:`useStorage`}),`) to save, retrieve, and remove cache items. It also includes error handling via `,c.jsx(r.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`storageKey: string`}),` (default `,c.jsx(r.code,{children:`'Ui_ApiCache'`}),`) — The key prefix for Nitro storage.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cacheStepAgeClearOld?: number`}),` — The cache age threshold for automatically clearing outdated data.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initPluginApiCache } from '@dxtmisha/nitro-basic/plugin'

initPluginApiCache('my-custom-cache', 3600)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};