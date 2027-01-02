import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaStorageMulti - Quản lý nhiều kho lưu trữ`}),`
`,c.jsx(t.h1,{id:`usefigmastoragemulti`,children:c.jsx(t.code,{children:`useFigmaStorageMulti`})}),`
`,c.jsxs(t.p,{children:[`Composable để đồng bộ hóa dữ liệu kết hợp giữa lưu trữ tài liệu Figma (`,c.jsx(t.code,{children:`document storage`}),`) và lưu trữ cục bộ của người dùng (`,c.jsx(t.code,{children:`client storage`}),`). Cho phép quản lý linh hoạt vị trí lưu trữ dựa trên các cờ phản hồi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên khóa lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inDocument?: RefOrNormal<boolean>`}),` — Cờ hoặc `,c.jsx(t.code,{children:`Ref`}),` để lưu trong tài liệu Figma (mặc định là `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inLocal?: RefOrNormal<boolean>`}),` — Cờ hoặc `,c.jsx(t.code,{children:`Ref`}),` để lưu cục bộ trong client storage (mặc định là `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T`}),` — Giá trị mặc định ban đầu.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ShallowRef<T | undefined>`}),` — Tham chiếu phản hồi đến giá trị đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDocument: Ref<boolean>`}),` — Cờ phản hồi cho biết có lưu trong tài liệu hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocal: Ref<boolean>`}),` — Cờ phản hồi cho biết có lưu cục bộ hay không.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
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

// Khi apiKey thay đổi, giá trị sẽ được lưu tương ứng theo các cờ inDocument / inLocal
apiKey.value = 'sk-...'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};