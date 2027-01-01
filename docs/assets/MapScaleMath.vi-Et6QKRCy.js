import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/MapScaleMath - Tính thước tỷ lệ bản đồ`}),`
`,c.jsx(r.h1,{id:`lớp-mapscalemath`,children:`Lớp MapScaleMath`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`MapScaleMath`}),` chứa các `,c.jsx(r.strong,{children:`phép tính trắc địa cho thước tỷ lệ`}),` theo phép chiếu Web Mercator.`]}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getMetersPerPixel(latitude: number, zoom: number): number`}),` — độ phân giải mặt đất, mét trên mỗi pixel CSS.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getRoundNumber(value: number): number`}),` — làm tròn xuống 1, 2 hoặc 5 nhân lũy thừa của 10.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static calculate(latitude, zoom, maxWidthPixels?, unit?): MapScaleBarResult`}),` — khoảng cách làm tròn, độ rộng thước và nhãn theo hệ mét hoặc hệ Anh.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { MapScaleMath } from '@dxtmisha/constructor'

const scale = MapScaleMath.calculate(21.03, 12, 100, 'metric')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};