import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/ListSelectedRef - Selection lookup`}),`
`,c.jsx(n.h1,{id:`listselectedref-class`,children:`ListSelectedRef Class`}),`
`,c.jsx(n.p,{children:`Create one instance per selection source and reuse it for every row.`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(selected: RefOrNormalOrFunction<ListSelectedList | undefined>)`})}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Arrays are indexed lazily. Replace the source or mutate a reactive array to update the index.`}),`
`,c.jsxs(n.li,{children:[`Single values use `,c.jsx(n.code,{children:`isSelected`}),` directly. Numeric strings match numbers, while booleans remain distinct.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`hasvalue-listselecteditem-boolean`,children:c.jsx(n.code,{children:`has(value: ListSelectedItem): boolean`})}),`
`,c.jsx(n.p,{children:`Checks whether an identifier is selected.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),` — Row identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` for a match.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { ref } from 'vue'
import { ListSelectedRef } from '@dxtmisha/functional'

const selected = ref(['01'])
const selection = new ListSelectedRef(selected)
selection.has(1) // true
selected.value = ['2']
selection.has(1) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};