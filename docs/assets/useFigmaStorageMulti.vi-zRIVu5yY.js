import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaStorageMulti - Quản lý nhiều kho lưu trữ`}),`
`,c.jsx(n.h1,{id:`usefigmastoragemulti`,children:c.jsx(n.code,{children:`useFigmaStorageMulti`})}),`
`,c.jsxs(n.p,{children:[`Composable để đồng bộ hóa dữ liệu kết hợp giữa lưu trữ tài liệu Figma (`,c.jsx(n.code,{children:`document storage`}),`) và lưu trữ cục bộ của người dùng (`,c.jsx(n.code,{children:`client storage`}),`). Cho phép quản lý linh hoạt vị trí lưu trữ dựa trên các cờ phản hồi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inDocument?: RefOrNormal<boolean>`}),` — Cờ hoặc `,c.jsx(n.code,{children:`Ref`}),` để lưu trong tài liệu Figma (mặc định là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inLocal?: RefOrNormal<boolean>`}),` — Cờ hoặc `,c.jsx(n.code,{children:`Ref`}),` để lưu cục bộ trong client storage (mặc định là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T`}),` — Giá trị mặc định ban đầu.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ShallowRef<T | undefined>`}),` — Tham chiếu phản hồi đến giá trị đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument: Ref<boolean>`}),` — Cờ phản hồi cho biết có lưu trong tài liệu hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLocal: Ref<boolean>`}),` — Cờ phản hồi cho biết có lưu cục bộ hay không.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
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

// Khi apiKey thay đổi, giá trị sẽ được lưu tương ứng theo các cờ inDocument / inLocal
apiKey.value = 'sk-...'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};