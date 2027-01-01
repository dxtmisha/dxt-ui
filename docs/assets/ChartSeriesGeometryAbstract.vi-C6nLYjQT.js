import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartSeriesGeometryAbstract - Lớp cơ sở hình học của chuỗi`}),`
`,c.jsx(r.h1,{id:`lớp-chartseriesgeometryabstract`,children:`Lớp ChartSeriesGeometryAbstract`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`ChartSeriesGeometryAbstract`}),` cung cấp chung cho các lớp hình học chuỗi `,c.jsx(r.strong,{children:`context biểu đồ tải lười và kiểm tra viewport SVG`}),`.`]}),`
`,c.jsx(r.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.code,{children:`constructor(props, context: () => ChartContextInclude)`}),` — chỉ lưu đầu vào, chưa phân giải context.`]}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`get viewBox(): string`}),` — giá trị `,c.jsx(r.code,{children:`viewBox`}),` của SVG.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`hasViewBox(): boolean`}),` — viewport có kích thước dương hay không.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartSeriesGeometryAbstract } from '@dxtmisha/constructor'

class DotsGeometry extends ChartSeriesGeometryAbstract<{ data: number[] }> {
  get count(): number {
    return this.hasViewBox() ? this.props.data.length : 0
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};