import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartMath - Hàm toán cho biểu đồ`}),`
`,c.jsx(t.h1,{id:`lớp-chartmath`,children:`Lớp ChartMath`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ChartMath`}),` chứa các `,c.jsx(t.strong,{children:`hàm tĩnh thuần túy`}),` cho tính toán biểu đồ: chuẩn hóa, giới hạn, làm tròn và quy tắc hiển thị.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDataPointNull(point) / isNullValue(value)`}),` — điểm hoặc giá trị có phải khoảng trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSeriesList(data)`}),` — đầu vào có phải danh sách chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isIndexVisible(index, length, visibilityMode) / isShowGridLine(item, forceShow?)`}),` — quy tắc hiển thị.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`giới-hạn-và-chuẩn-hóa`,children:`Giới hạn và chuẩn hóa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinValueByList / getMaxValueByList(axis, data)`}),` — giới hạn của danh sách điểm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinValueBySeries / getMaxValueBySeries(axis, seriesList)`}),` — giới hạn trên mọi chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSumMaxValueBySeries(keyAxis, valueAxis, seriesList)`}),` — tổng cộng dồn lớn nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinMax(value) / normalizeSeriesList(data, fallbackType?)`}),` — dạng chuẩn của giá trị và chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGridLinesX / getGridLinesY(list, forceShow?)`}),` — đường lưới tùy chỉnh có tọa độ hợp lệ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`làm-tròn-và-hình-học`,children:`Làm tròn và hình học`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roundByStep(value, step?) / getRoundStep(value, roundDown?) / getRoundValue(range, segments)`}),` — làm tròn theo bước gọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFractionDigits(step) / getPaddingFactor(padding) / sanitizeResolution(resolution?, fallback?)`}),` — giá trị phục vụ định dạng và kích thước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getControlPoints(point, pointPrevious)`}),` — điểm điều khiển Bezier bậc ba.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUniqueKey(baseKey, usedKeys)`}),` — khóa VNode không trùng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartMath } from '@dxtmisha/constructor'

ChartMath.roundByStep(12.34) // 12.3
ChartMath.getMinMax([4, 9])
ChartMath.isNullValue(null) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};