import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartSeriesStepAbstract - Lớp cơ sở cho dấu có kích thước`}),`
`,c.jsx(r.h1,{id:`lớp-chartseriesstepabstract`,children:`Lớp ChartSeriesStepAbstract`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`ChartSeriesStepAbstract`}),` kế thừa `,c.jsx(r.code,{children:`ChartSeriesGeometryAbstract`}),` cho các chuỗi có `,c.jsx(r.strong,{children:`dấu mang độ rộng`}),`, ví dụ cột: lớp đo khoảng cách giữa các danh mục.`]}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`protected get singleStepRatio(): number`}),` — tỷ lệ trục dùng khi không có hai tọa độ khác nhau.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`protected resolveStep(coordinates: readonly number[], totalSize: number): number`}),` — khoảng cách nhỏ nhất giữa các tọa độ khác nhau.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartSeriesStepAbstract } from '@dxtmisha/constructor'

class ColumnGeometry extends ChartSeriesStepAbstract<{ data: number[] }> {
  getWidth(coordinates: number[]): number {
    return this.resolveStep(coordinates, 100) * 0.8
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};