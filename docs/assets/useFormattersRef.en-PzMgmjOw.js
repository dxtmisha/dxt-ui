import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useFormattersRef - List Formatting`}),`
`,c.jsx(n.h1,{id:`useformattersref`,children:c.jsx(n.code,{children:`useFormattersRef`})}),`
`,c.jsx(n.p,{children:`A composable for reactive formatting of data lists based on specified rules for each property.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefType<List | undefined>`}),` — source data list (Ref or ComputedRef).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Options`}),` — formatting settings for each property:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: FormattersType`}),` — formatter type (`,c.jsx(n.code,{children:`currency`}),`, `,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`number`}),`, `,c.jsx(n.code,{children:`plural`}),`, `,c.jsx(n.code,{children:`unit`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: object`}),` — additional settings for the specific formatter (e.g., currency code, date format).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: function`}),` — custom function for value transformation.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`UseFormattersRef<List, Options>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listFormat: ComputedRef<FormattersReturn<List, Options>>`}),` — formatted data list. For each property specified in `,c.jsx(n.code,{children:`options`}),`, a corresponding `,c.jsx(n.code,{children:`{property}Format`}),` field is added to the items. Automatically updates when `,c.jsx(n.code,{children:`GeoRef`}),` locale changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — count of records in the list.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Options extends FormattersOptionsList`}),` — type of formatting options for each property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`List extends FormattersListProp`}),` — type of the source list (can be an array or a single item).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useFormattersRef } from '@dxtmisha/functional'
import { FormattersType } from '@dxtmisha/functional-basic'

const items = ref([
  { id: 1, price: 100, firstName: 'John', lastName: 'Doe' },
  { id: 2, price: 250, firstName: 'Jane', lastName: 'Smith' }
])

const { listFormat } = useFormattersRef(items, {
  price: { type: FormattersType.currency },
  name: { type: FormattersType.name }
})

// listFormat.value will contain:
// [
//   { ..., priceFormat: '$100.00', nameFormat: 'John Doe' },
//   { ..., priceFormat: '$250.00', nameFormat: 'Jane Smith' }
// ]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};