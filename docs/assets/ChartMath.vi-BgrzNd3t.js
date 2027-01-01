import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartMath - Hàm toán cho biểu đồ`}),`
`,c.jsx(n.h1,{id:`lớp-chartmath`,children:`Lớp ChartMath`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ChartMath`}),` chứa các `,c.jsx(n.strong,{children:`hàm tĩnh thuần túy`}),` cho tính toán biểu đồ: chuẩn hóa, giới hạn, làm tròn và quy tắc hiển thị.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDataPointNull(point) / isNullValue(value)`}),` — điểm hoặc giá trị có phải khoảng trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSeriesList(data)`}),` — đầu vào có phải danh sách chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isIndexVisible(index, length, visibilityMode) / isShowGridLine(item, forceShow?)`}),` — quy tắc hiển thị.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`giới-hạn-và-chuẩn-hóa`,children:`Giới hạn và chuẩn hóa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinValueByList / getMaxValueByList(axis, data)`}),` — giới hạn của danh sách điểm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinValueBySeries / getMaxValueBySeries(axis, seriesList)`}),` — giới hạn trên mọi chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSumMaxValueBySeries(keyAxis, valueAxis, seriesList)`}),` — tổng cộng dồn lớn nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinMax(value) / normalizeSeriesList(data, fallbackType?)`}),` — dạng chuẩn của giá trị và chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGridLinesX / getGridLinesY(list, forceShow?)`}),` — đường lưới tùy chỉnh có tọa độ hợp lệ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`làm-tròn-và-hình-học`,children:`Làm tròn và hình học`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roundByStep(value, step?) / getRoundStep(value, roundDown?) / getRoundValue(range, segments)`}),` — làm tròn theo bước gọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFractionDigits(step) / getPaddingFactor(padding) / sanitizeResolution(resolution?, fallback?)`}),` — giá trị phục vụ định dạng và kích thước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getControlPoints(point, pointPrevious)`}),` — điểm điều khiển Bezier bậc ba.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUniqueKey(baseKey, usedKeys)`}),` — khóa VNode không trùng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartMath } from '@dxtmisha/constructor'

ChartMath.roundByStep(12.34) // 12.3
ChartMath.getMinMax([4, 9])
ChartMath.isNullValue(null) // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};