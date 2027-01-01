import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartSeriesStepAbstract - Lớp cơ sở cho dấu có kích thước`}),`
`,c.jsx(t.h1,{id:`lớp-chartseriesstepabstract`,children:`Lớp ChartSeriesStepAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ChartSeriesStepAbstract`}),` kế thừa `,c.jsx(t.code,{children:`ChartSeriesGeometryAbstract`}),` cho các chuỗi có `,c.jsx(t.strong,{children:`dấu mang độ rộng`}),`, ví dụ cột: lớp đo khoảng cách giữa các danh mục.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected get singleStepRatio(): number`}),` — tỷ lệ trục dùng khi không có hai tọa độ khác nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveStep(coordinates: readonly number[], totalSize: number): number`}),` — khoảng cách nhỏ nhất giữa các tọa độ khác nhau.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartSeriesStepAbstract } from '@dxtmisha/constructor'

class ColumnGeometry extends ChartSeriesStepAbstract<{ data: number[] }> {
  getWidth(coordinates: number[]): number {
    return this.resolveStep(coordinates, 100) * 0.8
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};