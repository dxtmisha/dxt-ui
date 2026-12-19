import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaStorageMulti - Multi-storage management`}),`
`,c.jsx(n.h1,{id:`usefigmastoragemulti`,children:c.jsx(n.code,{children:`useFigmaStorageMulti`})}),`
`,c.jsx(n.p,{children:`A composable for combined synchronization across Figma document storage and user client storage. It allows dynamic control over persistence targets based on reactive flags.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Storage key name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inDocument?: RefOrNormal<boolean>`}),` — Flag or `,c.jsx(n.code,{children:`Ref`}),` to persist data in Figma document (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inLocal?: RefOrNormal<boolean>`}),` — Flag or `,c.jsx(n.code,{children:`Ref`}),` to persist data locally in client storage (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T`}),` — Default initial value.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ShallowRef<T | undefined>`}),` — A reactive reference to the stored value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument: Ref<boolean>`}),` — A reactive boolean indicating persistence in document.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLocal: Ref<boolean>`}),` — A reactive boolean indicating persistence in client storage.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};