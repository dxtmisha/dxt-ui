import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartMath - Chart math helpers`}),`
`,c.jsx(t.h1,{id:`chartmath-class`,children:`ChartMath Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ChartMath`}),` class holds `,c.jsx(t.strong,{children:`pure static helpers`}),` for chart calculations: normalization, bounds, rounding and visibility rules.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`checks`,children:`Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDataPointNull(point) / isNullValue(value)`}),` — whether a point or value is a gap.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSeriesList(data)`}),` — whether the input is a list of series.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isIndexVisible(index, length, visibilityMode) / isShowGridLine(item, forceShow?)`}),` — visibility rules.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`bounds-and-normalization`,children:`Bounds and normalization`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinValueByList / getMaxValueByList(axis, data)`}),` — bounds of a point list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinValueBySeries / getMaxValueBySeries(axis, seriesList)`}),` — bounds across series.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSumMaxValueBySeries(keyAxis, valueAxis, seriesList)`}),` — maximum stacked sum.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinMax(value) / normalizeSeriesList(data, fallbackType?)`}),` — canonical forms of values and series.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGridLinesX / getGridLinesY(list, forceShow?)`}),` — custom grid lines with a valid coordinate.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`rounding-and-geometry`,children:`Rounding and geometry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roundByStep(value, step?) / getRoundStep(value, roundDown?) / getRoundValue(range, segments)`}),` — clean step rounding.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFractionDigits(step) / getPaddingFactor(padding) / sanitizeResolution(resolution?, fallback?)`}),` — formatting and sizing values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getControlPoints(point, pointPrevious)`}),` — cubic Bezier control points.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUniqueKey(baseKey, usedKeys)`}),` — VNode key without collisions.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartMath } from '@dxtmisha/constructor'

ChartMath.roundByStep(12.34) // 12.3
ChartMath.getMinMax([4, 9])
ChartMath.isNullValue(null) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};