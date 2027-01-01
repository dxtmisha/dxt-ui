import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getInjectNearest - Nearest non-empty injected value`}),`
`,c.jsx(n.h1,{id:`getinjectnearest`,children:c.jsx(n.code,{children:`getInjectNearest`})}),`
`,c.jsxs(n.p,{children:[`Searches up the Vue `,c.jsx(n.strong,{children:`provide/inject`}),` chain for the nearest value that is not `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),`, unwrapping `,c.jsx(n.code,{children:`Ref`}),` and `,c.jsx(n.code,{children:`ComputedRef`}),` at each level. Falsy values (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) are preserved.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: InjectionKey<RefOrNormal<T>> | string`}),` — injection key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D | (() => D)`}),` — value or factory returned when nothing is found.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`InjectedValue`}),` — the found value, or `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getInjectNearest } from '@dxtmisha/functional'

// an ancestor provides 'theme', a nearer one provides undefined
const theme = getInjectNearest<string, string>('theme', 'light')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};