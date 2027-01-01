import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useQueryRef - Query Parameters Management`}),`
`,c.jsx(r.h1,{id:`usequeryref`,children:c.jsx(r.code,{children:`useQueryRef`})}),`
`,c.jsx(r.p,{children:`A composable for working with the URL query parameters (GET parameters). It allows creating reactive variables that automatically synchronize with a specific key in the query string.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`name: string`}),` — Key name in the query.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`defaultValue?: T | (() => T)`}),` — Default value if the key is missing from the query.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Returns (`,c.jsx(r.code,{children:`ShallowRef<T>`}),`):`]})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsx(r.li,{children:`A reactive reference to the value in the query parameters.`}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useQueryRef } from '@dxtmisha/functional'

// Create a reference to 'step' value in the URL query parameters
const step = useQueryRef('step', '1')

// Update value (automatically updates URL: ?step=2)
step.value = '2'

// If the user changes the query parameter manually or via browser history,
// step.value will be updated automatically.
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};