import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartSeriesGeometryAbstract - Lớp cơ sở hình học của chuỗi`}),`
`,c.jsx(t.h1,{id:`lớp-chartseriesgeometryabstract`,children:`Lớp ChartSeriesGeometryAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ChartSeriesGeometryAbstract`}),` cung cấp chung cho các lớp hình học chuỗi `,c.jsx(t.strong,{children:`context biểu đồ tải lười và kiểm tra viewport SVG`}),`.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`constructor(props, context: () => ChartContextInclude)`}),` — chỉ lưu đầu vào, chưa phân giải context.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get viewBox(): string`}),` — giá trị `,c.jsx(t.code,{children:`viewBox`}),` của SVG.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasViewBox(): boolean`}),` — viewport có kích thước dương hay không.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartSeriesGeometryAbstract } from '@dxtmisha/constructor'

class DotsGeometry extends ChartSeriesGeometryAbstract<{ data: number[] }> {
  get count(): number {
    return this.hasViewBox() ? this.props.data.length : 0
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};