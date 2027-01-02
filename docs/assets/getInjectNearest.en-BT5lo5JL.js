import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getInjectNearest - Nearest non-empty injected value`}),`
`,c.jsx(t.h1,{id:`getinjectnearest`,children:c.jsx(t.code,{children:`getInjectNearest`})}),`
`,c.jsxs(t.p,{children:[`Searches up the Vue `,c.jsx(t.strong,{children:`provide/inject`}),` chain for the nearest value that is not `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),`, unwrapping `,c.jsx(t.code,{children:`Ref`}),` and `,c.jsx(t.code,{children:`ComputedRef`}),` at each level. Falsy values (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) are preserved.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: InjectionKey<RefOrNormal<T>> | string`}),` — injection key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D | (() => D)`}),` — value or factory returned when nothing is found.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`InjectedValue`}),` — the found value, or `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getInjectNearest } from '@dxtmisha/functional'

// an ancestor provides 'theme', a nearer one provides undefined
const theme = getInjectNearest<string, string>('theme', 'light')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};