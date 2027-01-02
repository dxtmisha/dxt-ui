import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/escapeCmsSearchPattern - Thoát ký tự tìm kiếm SQL`}),`
`,c.jsx(t.h1,{id:`escapecmssearchpattern`,children:c.jsx(t.code,{children:`escapeCmsSearchPattern`})}),`
`,c.jsxs(t.p,{children:[`Thoát các ký tự đại diện và ký tự thoát đặc biệt trong PostgreSQL `,c.jsx(t.code,{children:`LIKE`}),` / `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`\\`}),`, `,c.jsx(t.code,{children:`%`}),` và `,c.jsx(t.code,{children:`_`}),`) chỉ trong một lượt khớp biểu thức chính quy (`,c.jsx(t.code,{children:`REGEXP_SEARCH_PATTERN`}),`). Ngăn từ khóa tìm kiếm của người dùng chèn ký tự đại diện ngoài ý muốn khi tạo biểu thức `,c.jsx(t.code,{children:`%pattern%`}),` trong `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Chuỗi tìm kiếm thô cần thoát ký tự.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Chuỗi đã thoát ký tự, an toàn để bọc trong `,c.jsx(t.code,{children:`%...%`}),` cho truy vấn `,c.jsx(t.code,{children:`ILIKE`}),` / `,c.jsx(t.code,{children:`LIKE`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { escapeCmsSearchPattern } from '@dxtmisha/cms-api'

escapeCmsSearchPattern('100%_test\\\\')
// '100\\\\%\\\\_test\\\\\\\\'

escapeCmsSearchPattern('plain-text')
// 'plain-text'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};