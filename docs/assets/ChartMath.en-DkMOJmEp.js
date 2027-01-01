import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartMath - Chart math helpers`}),`
`,c.jsx(n.h1,{id:`chartmath-class`,children:`ChartMath Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ChartMath`}),` class holds `,c.jsx(n.strong,{children:`pure static helpers`}),` for chart calculations: normalization, bounds, rounding and visibility rules.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`checks`,children:`Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDataPointNull(point) / isNullValue(value)`}),` — whether a point or value is a gap.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSeriesList(data)`}),` — whether the input is a list of series.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isIndexVisible(index, length, visibilityMode) / isShowGridLine(item, forceShow?)`}),` — visibility rules.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`bounds-and-normalization`,children:`Bounds and normalization`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinValueByList / getMaxValueByList(axis, data)`}),` — bounds of a point list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinValueBySeries / getMaxValueBySeries(axis, seriesList)`}),` — bounds across series.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSumMaxValueBySeries(keyAxis, valueAxis, seriesList)`}),` — maximum stacked sum.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinMax(value) / normalizeSeriesList(data, fallbackType?)`}),` — canonical forms of values and series.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGridLinesX / getGridLinesY(list, forceShow?)`}),` — custom grid lines with a valid coordinate.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`rounding-and-geometry`,children:`Rounding and geometry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roundByStep(value, step?) / getRoundStep(value, roundDown?) / getRoundValue(range, segments)`}),` — clean step rounding.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFractionDigits(step) / getPaddingFactor(padding) / sanitizeResolution(resolution?, fallback?)`}),` — formatting and sizing values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getControlPoints(point, pointPrevious)`}),` — cubic Bezier control points.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUniqueKey(baseKey, usedKeys)`}),` — VNode key without collisions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartMath } from '@dxtmisha/constructor'

ChartMath.roundByStep(12.34) // 12.3
ChartMath.getMinMax([4, 9])
ChartMath.isNullValue(null) // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};