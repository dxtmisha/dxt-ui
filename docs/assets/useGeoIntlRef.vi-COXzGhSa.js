import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useGeoIntlRef - Định dạng dữ liệu`}),`
`,c.jsx(n.h1,{id:`usegeointlref`,children:c.jsx(n.code,{children:`useGeoIntlRef`})}),`
`,c.jsxs(n.p,{children:[`Một composable trả về một instance của lớp `,c.jsx(n.code,{children:`GeoIntlRef`}),` để làm việc với quốc tế hóa và định dạng dữ liệu (số, tiền tệ, ngày tháng, v.v.) dựa trên locale hiện tại.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string>`}),` — Mã locale, quốc gia hoặc ngôn ngữ (hỗ trợ tham chiếu phản ứng `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`GeoIntlRef`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Một đối tượng lớp `,c.jsx(n.code,{children:`GeoIntlRef`}),` cung cấp các phương thức để định dạng phản ứng.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`các-phương-thức-của-geointlref`,children:[`Các phương thức của `,c.jsx(n.code,{children:`GeoIntlRef`})]}),`
`,c.jsx(n.p,{children:`Lớp này cung cấp các phương thức phản ứng để định dạng. Tất cả các phương thức có sẵn của lớp này có thể được tìm thấy trong mô tả GeoIntlRef.`}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useGeoIntlRef } from '@dxtmisha/functional'

const intl = useGeoIntlRef()

// Định dạng số phản ứng
const formattedNumber = intl.number(1234.56) // "1.234,56" (cho vi-VN)

// Định dạng tiền tệ
const price = intl.currency(1000, 'VND') // "1.000 ₫"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};