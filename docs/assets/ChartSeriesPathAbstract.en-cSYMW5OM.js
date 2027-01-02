import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartSeriesPathAbstract - Base class of line and range paths`}),`
`,c.jsx(t.h1,{id:`chartseriespathabstract-class`,children:`ChartSeriesPathAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ChartSeriesPathAbstract`}),` class extends `,c.jsx(t.code,{children:`ChartSeriesGeometryAbstract`}),`. It `,c.jsx(t.strong,{children:`groups line and range points`}),` into continuous runs once per data change and builds their SVG curves.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract readonly points: ComputedRef<ChartCoordinateList>`}),` — points of the series.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasPoints(): boolean`}),` — whether there is at least one non-null point.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getContiguousRuns(): Entry[][]`}),` — entries of the series, including stacked baselines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getUpperPoint(entry, isDirectionX): ChartPoint2D`}),` — coordinate of the line or the upper band edge.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected splitRuns(entries, isGap): Entry[][]`}),` — splits at gaps, or skips them when `,c.jsx(t.code,{children:`connectNulls`}),` is set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildPathFromPoints(coordinates, isDirectionX, includeMoveTo): string`}),` — path according to `,c.jsx(t.code,{children:`curve`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildAreaPath(upperPath, lowerPoints, isDirectionX): string`}),` — closes the area along its lower edge.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsxs(t.p,{children:[`See `,c.jsx(t.code,{children:`ChartSeriesLine`}),` and `,c.jsx(t.code,{children:`ChartSeriesRange`}),`: their geometry classes are built on this base.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};