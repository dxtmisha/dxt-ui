import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useQueryRef - Query Parameters Management`}),`
`,c.jsx(n.h1,{id:`usequeryref`,children:c.jsx(n.code,{children:`useQueryRef`})}),`
`,c.jsx(n.p,{children:`A composable for working with the URL query parameters (GET parameters). It allows creating reactive variables that automatically synchronize with a specific key in the query string.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Key name in the query.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T)`}),` — Default value if the key is missing from the query.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`ShallowRef<T>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`A reactive reference to the value in the query parameters.`}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useQueryRef } from '@dxtmisha/functional'

// Create a reference to 'step' value in the URL query parameters
const step = useQueryRef('step', '1')

// Update value (automatically updates URL: ?step=2)
step.value = '2'

// If the user changes the query parameter manually or via browser history,
// step.value will be updated automatically.
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};