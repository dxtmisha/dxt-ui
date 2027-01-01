import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartSeriesPathAbstract - Base class of line and range paths`}),`
`,c.jsx(n.h1,{id:`chartseriespathabstract-class`,children:`ChartSeriesPathAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ChartSeriesPathAbstract`}),` class extends `,c.jsx(n.code,{children:`ChartSeriesGeometryAbstract`}),`. It `,c.jsx(n.strong,{children:`groups line and range points`}),` into continuous runs once per data change and builds their SVG curves.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract readonly points: ComputedRef<ChartCoordinateList>`}),` — points of the series.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasPoints(): boolean`}),` — whether there is at least one non-null point.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getContiguousRuns(): Entry[][]`}),` — entries of the series, including stacked baselines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getUpperPoint(entry, isDirectionX): ChartPoint2D`}),` — coordinate of the line or the upper band edge.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected splitRuns(entries, isGap): Entry[][]`}),` — splits at gaps, or skips them when `,c.jsx(n.code,{children:`connectNulls`}),` is set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildPathFromPoints(coordinates, isDirectionX, includeMoveTo): string`}),` — path according to `,c.jsx(n.code,{children:`curve`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildAreaPath(upperPath, lowerPoints, isDirectionX): string`}),` — closes the area along its lower edge.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsxs(n.p,{children:[`See `,c.jsx(n.code,{children:`ChartSeriesLine`}),` and `,c.jsx(n.code,{children:`ChartSeriesRange`}),`: their geometry classes are built on this base.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};