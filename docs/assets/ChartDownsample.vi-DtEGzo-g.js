import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartDownsample - Giảm mẫu dữ liệu biểu đồ`}),`
`,c.jsx(n.h1,{id:`lớp-chartdownsample`,children:`Lớp ChartDownsample`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ChartDownsample`}),` thu gọn tập dữ liệu lớn: `,c.jsx(n.strong,{children:`LTTB`}),` cho chuỗi vô hướng, `,c.jsx(n.strong,{children:`nhóm min–max`}),` cho dải giá trị và `,c.jsx(n.strong,{children:`gộp OHLC`}),` cho nến. Các khoảng trống null được giữ nguyên.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartDownsample(props?)`}),` — `,c.jsx(n.code,{children:`props.maxPoints`}),` đặt giới hạn số điểm.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?): boolean`}),` — có bật giảm mẫu hay không (`,c.jsx(n.code,{children:`maxPoints >= 2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(limitOverride?): number | undefined`}),` — giới hạn điểm đã chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleData(data, type?, direction?, limitOverride?)`}),` — giảm mẫu mảng điểm theo chiến lược của loại chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleSeriesList(seriesList, defaultDirection?, limitOverride?): ChartSeriesItem[]`}),` — xử lý các chuỗi phù hợp; chuỗi trong giới hạn giữ nguyên tham chiếu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleSparkline(points, limitOverride?)`}),` — LTTB cho sparkline, giữ giá trị đầu và cuối.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartDownsample } from '@dxtmisha/constructor'

const data = Array.from({ length: 10000 }, (_, index) => ({ x: index, y: Math.sin(index / 100) }))

const short = new ChartDownsample().downsampleData(data, 'line', 'x', 200)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};