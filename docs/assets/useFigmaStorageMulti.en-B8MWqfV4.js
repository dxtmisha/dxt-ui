import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaStorageMulti - Multi-storage management`}),`
`,c.jsx(t.h1,{id:`usefigmastoragemulti`,children:c.jsx(t.code,{children:`useFigmaStorageMulti`})}),`
`,c.jsx(t.p,{children:`A composable for combined synchronization across Figma document storage and user client storage. It allows dynamic control over persistence targets based on reactive flags.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Storage key name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inDocument?: RefOrNormal<boolean>`}),` — Flag or `,c.jsx(t.code,{children:`Ref`}),` to persist data in Figma document (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inLocal?: RefOrNormal<boolean>`}),` — Flag or `,c.jsx(t.code,{children:`Ref`}),` to persist data locally in client storage (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T`}),` — Default initial value.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ShallowRef<T | undefined>`}),` — A reactive reference to the stored value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDocument: Ref<boolean>`}),` — A reactive boolean indicating persistence in document.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocal: Ref<boolean>`}),` — A reactive boolean indicating persistence in client storage.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useFigmaStorageMulti } from '@dxtmisha/figma-ref'

const inDocument = ref(false)
const inLocal = ref(true)

const { item: apiKey } = useFigmaStorageMulti<string>(
  'user-api-key',
  inDocument,
  inLocal,
  ''
)

// When apiKey changes, it is saved according to inDocument and inLocal flags
apiKey.value = 'sk-...'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};