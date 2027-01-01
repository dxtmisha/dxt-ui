import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/ListSelectedRef - Selection lookup`}),`
`,c.jsx(t.h1,{id:`listselectedref-class`,children:`ListSelectedRef Class`}),`
`,c.jsx(t.p,{children:`Create one instance per selection source and reuse it for every row.`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(selected: RefOrNormalOrFunction<ListSelectedList | undefined>)`})}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Arrays are indexed lazily. Replace the source or mutate a reactive array to update the index.`}),`
`,c.jsxs(t.li,{children:[`Single values use `,c.jsx(t.code,{children:`isSelected`}),` directly. Numeric strings match numbers, while booleans remain distinct.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`hasvalue-listselecteditem-boolean`,children:c.jsx(t.code,{children:`has(value: ListSelectedItem): boolean`})}),`
`,c.jsx(t.p,{children:`Checks whether an identifier is selected.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value`}),` — Row identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` for a match.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { ref } from 'vue'
import { ListSelectedRef } from '@dxtmisha/functional'

const selected = ref(['01'])
const selection = new ListSelectedRef(selected)
selection.has(1) // true
selected.value = ['2']
selection.has(1) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};