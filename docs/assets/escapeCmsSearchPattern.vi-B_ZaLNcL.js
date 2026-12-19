import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/escapeCmsSearchPattern - Thoát ký tự tìm kiếm SQL`}),`
`,c.jsx(n.h1,{id:`escapecmssearchpattern`,children:c.jsx(n.code,{children:`escapeCmsSearchPattern`})}),`
`,c.jsxs(n.p,{children:[`Thoát các ký tự đại diện và ký tự thoát đặc biệt trong PostgreSQL `,c.jsx(n.code,{children:`LIKE`}),` / `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`\\`}),`, `,c.jsx(n.code,{children:`%`}),` và `,c.jsx(n.code,{children:`_`}),`) chỉ trong một lượt khớp biểu thức chính quy (`,c.jsx(n.code,{children:`REGEXP_SEARCH_PATTERN`}),`). Ngăn từ khóa tìm kiếm của người dùng chèn ký tự đại diện ngoài ý muốn khi tạo biểu thức `,c.jsx(n.code,{children:`%pattern%`}),` trong `,c.jsx(n.code,{children:`CmsDbListSearchAbstract`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Chuỗi tìm kiếm thô cần thoát ký tự.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — Chuỗi đã thoát ký tự, an toàn để bọc trong `,c.jsx(n.code,{children:`%...%`}),` cho truy vấn `,c.jsx(n.code,{children:`ILIKE`}),` / `,c.jsx(n.code,{children:`LIKE`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { escapeCmsSearchPattern } from '@dxtmisha/cms-api'

escapeCmsSearchPattern('100%_test\\\\')
// '100\\\\%\\\\_test\\\\\\\\'

escapeCmsSearchPattern('plain-text')
// 'plain-text'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};