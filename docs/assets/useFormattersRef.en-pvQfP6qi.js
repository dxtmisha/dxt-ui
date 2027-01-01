import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useFormattersRef - List Formatting`}),`
`,c.jsx(t.h1,{id:`useformattersref`,children:c.jsx(t.code,{children:`useFormattersRef`})}),`
`,c.jsx(t.p,{children:`A composable for reactive formatting of data lists based on specified rules for each property.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: RefType<List | undefined>`}),` — source data list (Ref or ComputedRef).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Options`}),` — formatting settings for each property:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: FormattersType`}),` — formatter type (`,c.jsx(t.code,{children:`currency`}),`, `,c.jsx(t.code,{children:`date`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`number`}),`, `,c.jsx(t.code,{children:`plural`}),`, `,c.jsx(t.code,{children:`unit`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: object`}),` — additional settings for the specific formatter (e.g., currency code, date format).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: function`}),` — custom function for value transformation.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Returns (`,c.jsx(t.code,{children:`UseFormattersRef<List, Options>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listFormat: ComputedRef<FormattersReturn<List, Options>>`}),` — formatted data list. For each property specified in `,c.jsx(t.code,{children:`options`}),`, a corresponding `,c.jsx(t.code,{children:`{property}Format`}),` field is added to the items. Automatically updates when `,c.jsx(t.code,{children:`GeoRef`}),` locale changes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — count of records in the list.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Options extends FormattersOptionsList`}),` — type of formatting options for each property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`List extends FormattersListProp`}),` — type of the source list (can be an array or a single item).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};