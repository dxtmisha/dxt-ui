import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaStorageMulti - Multi-storage management`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};