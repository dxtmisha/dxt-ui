import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartSeriesPathAbstract - Lớp cơ sở cho đường và dải`}),`
`,c.jsx(t.h1,{id:`lớp-chartseriespathabstract`,children:`Lớp ChartSeriesPathAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ChartSeriesPathAbstract`}),` kế thừa `,c.jsx(t.code,{children:`ChartSeriesGeometryAbstract`}),`. Lớp `,c.jsx(t.strong,{children:`nhóm các điểm của đường và dải`}),` thành đoạn liên tục một lần mỗi khi dữ liệu đổi rồi dựng đường cong SVG.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract readonly points: ComputedRef<ChartCoordinateList>`}),` — các điểm của chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasPoints(): boolean`}),` — có ít nhất một điểm khác null hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getContiguousRuns(): Entry[][]`}),` — các phần tử của chuỗi, gồm cả đường nền cộng dồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getUpperPoint(entry, isDirectionX): ChartPoint2D`}),` — tọa độ của đường hoặc mép trên của dải.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected splitRuns(entries, isGap): Entry[][]`}),` — tách tại khoảng trống, hoặc bỏ qua khi có `,c.jsx(t.code,{children:`connectNulls`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildPathFromPoints(coordinates, isDirectionX, includeMoveTo): string`}),` — đường path theo `,c.jsx(t.code,{children:`curve`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildAreaPath(upperPath, lowerPoints, isDirectionX): string`}),` — đóng vùng theo mép dưới.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsxs(t.p,{children:[`Xem `,c.jsx(t.code,{children:`ChartSeriesLine`}),` và `,c.jsx(t.code,{children:`ChartSeriesRange`}),`: lớp hình học của chúng được xây trên lớp cơ sở này.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};