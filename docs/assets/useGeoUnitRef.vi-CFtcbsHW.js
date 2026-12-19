import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useGeoUnitRef - Định dạng đơn vị đo lường`}),`
`,c.jsx(n.h1,{id:`usegeounitref`,children:c.jsx(n.code,{children:`useGeoUnitRef`})}),`
`,c.jsxs(n.p,{children:[`Một composable trả về một instance của lớp `,c.jsx(n.code,{children:`GeoUnitRef`}),` để định dạng phản ứng và tự động chuyển đổi đơn vị đo lường theo khu vực (chiều dài, diện tích, trọng lượng, thể tích, nhiệt độ, tốc độ).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string>`}),` — Mã locale, quốc gia hoặc ngôn ngữ (hỗ trợ tham chiếu phản ứng `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`GeoUnitRef`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Một đối tượng lớp `,c.jsx(n.code,{children:`GeoUnitRef`}),` cung cấp các phương thức để định dạng đơn vị phản ứng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useGeoUnitRef } from '@dxtmisha/functional'

const unit = useGeoUnitRef()

// Định dạng phản ứng khoảng cách và trọng lượng theo cài đặt khu vực
const distance = unit.kilometer(10)
const weight = unit.gram(500)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};