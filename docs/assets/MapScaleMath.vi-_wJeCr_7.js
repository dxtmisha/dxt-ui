import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/MapScaleMath - Tính thước tỷ lệ bản đồ`}),`
`,c.jsx(t.h1,{id:`lớp-mapscalemath`,children:`Lớp MapScaleMath`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MapScaleMath`}),` chứa các `,c.jsx(t.strong,{children:`phép tính trắc địa cho thước tỷ lệ`}),` theo phép chiếu Web Mercator.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getMetersPerPixel(latitude: number, zoom: number): number`}),` — độ phân giải mặt đất, mét trên mỗi pixel CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getRoundNumber(value: number): number`}),` — làm tròn xuống 1, 2 hoặc 5 nhân lũy thừa của 10.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static calculate(latitude, zoom, maxWidthPixels?, unit?): MapScaleBarResult`}),` — khoảng cách làm tròn, độ rộng thước và nhãn theo hệ mét hoặc hệ Anh.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MapScaleMath } from '@dxtmisha/constructor'

const scale = MapScaleMath.calculate(21.03, 12, 100, 'metric')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};