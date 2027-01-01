import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartScale - Tỷ lệ và tọa độ biểu đồ`}),`
`,c.jsx(n.h1,{id:`lớp-chartscale`,children:`Lớp ChartScale`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ChartScale`}),` là `,c.jsx(n.strong,{children:`bộ tính tỷ lệ phản ứng`}),`: tính giới hạn trục, khoảng đệm, viewBox SVG, vạch chia và chuyển điểm dữ liệu thô thành tọa độ vẽ.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartScale(props, options?)`}),` — `,c.jsx(n.code,{children:`props`}),` là hàm trả về thuộc tính tỷ lệ.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`giá-trị-phản-ứng`,children:`Giá trị phản ứng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`minX / maxX / minY / maxY: ComputedRef<number>`}),` — giới hạn trục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tickListX / tickListY`}),` — vạch chia tự sinh, cập nhật khi đổi ngôn ngữ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`getter`,children:`Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`direction / resolution / width / height / viewBox`}),` — hướng trục và vùng vẽ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paddingX / paddingTop / paddingY / paddingSizeX / paddingSizeY`}),` — khoảng đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tickCountX / tickCountY / tickRounding / minByAxis / maxByAxis / stepX / stepY`}),` — thiết lập vạch chia và bước.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`chuyển-đổi`,children:`Chuyển đổi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStacked(): boolean`}),` — có đang cộng dồn hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPercentX(value) / getPercentY(value): number`}),` — giá trị sang phần trăm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValueX(percentX) / getValueY(percentY): number`}),` — phần trăm sang đơn vị viewBox.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCoordinateItem(item) / toCoordinates(list)`}),` — điểm thô thành phần tử tọa độ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartScale } from '@dxtmisha/constructor'

const scale = new ChartScale(() => ({ minY: 0, maxY: 200 }))

scale.getPercentY(50)
scale.viewBox
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};