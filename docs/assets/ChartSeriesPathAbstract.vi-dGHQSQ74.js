import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ChartSeriesPathAbstract - Lớp cơ sở cho đường và dải`}),`
`,c.jsx(n.h1,{id:`lớp-chartseriespathabstract`,children:`Lớp ChartSeriesPathAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ChartSeriesPathAbstract`}),` kế thừa `,c.jsx(n.code,{children:`ChartSeriesGeometryAbstract`}),`. Lớp `,c.jsx(n.strong,{children:`nhóm các điểm của đường và dải`}),` thành đoạn liên tục một lần mỗi khi dữ liệu đổi rồi dựng đường cong SVG.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract readonly points: ComputedRef<ChartCoordinateList>`}),` — các điểm của chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasPoints(): boolean`}),` — có ít nhất một điểm khác null hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getContiguousRuns(): Entry[][]`}),` — các phần tử của chuỗi, gồm cả đường nền cộng dồn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getUpperPoint(entry, isDirectionX): ChartPoint2D`}),` — tọa độ của đường hoặc mép trên của dải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected splitRuns(entries, isGap): Entry[][]`}),` — tách tại khoảng trống, hoặc bỏ qua khi có `,c.jsx(n.code,{children:`connectNulls`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildPathFromPoints(coordinates, isDirectionX, includeMoveTo): string`}),` — đường path theo `,c.jsx(n.code,{children:`curve`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildAreaPath(upperPath, lowerPoints, isDirectionX): string`}),` — đóng vùng theo mép dưới.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsxs(n.p,{children:[`Xem `,c.jsx(n.code,{children:`ChartSeriesLine`}),` và `,c.jsx(n.code,{children:`ChartSeriesRange`}),`: lớp hình học của chúng được xây trên lớp cơ sở này.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};