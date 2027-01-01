import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartDownsample - Giảm mẫu dữ liệu biểu đồ`}),`
`,c.jsx(t.h1,{id:`lớp-chartdownsample`,children:`Lớp ChartDownsample`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ChartDownsample`}),` thu gọn tập dữ liệu lớn: `,c.jsx(t.strong,{children:`LTTB`}),` cho chuỗi vô hướng, `,c.jsx(t.strong,{children:`nhóm min–max`}),` cho dải giá trị và `,c.jsx(t.strong,{children:`gộp OHLC`}),` cho nến. Các khoảng trống null được giữ nguyên.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartDownsample(props?)`}),` — `,c.jsx(t.code,{children:`props.maxPoints`}),` đặt giới hạn số điểm.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?): boolean`}),` — có bật giảm mẫu hay không (`,c.jsx(t.code,{children:`maxPoints >= 2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLimit(limitOverride?): number | undefined`}),` — giới hạn điểm đã chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleData(data, type?, direction?, limitOverride?)`}),` — giảm mẫu mảng điểm theo chiến lược của loại chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleSeriesList(seriesList, defaultDirection?, limitOverride?): ChartSeriesItem[]`}),` — xử lý các chuỗi phù hợp; chuỗi trong giới hạn giữ nguyên tham chiếu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleSparkline(points, limitOverride?)`}),` — LTTB cho sparkline, giữ giá trị đầu và cuối.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartDownsample } from '@dxtmisha/constructor'

const data = Array.from({ length: 10000 }, (_, index) => ({ x: index, y: Math.sin(index / 100) }))

const short = new ChartDownsample().downsampleData(data, 'line', 'x', 200)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};