import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartContextInclude - Chart parameter resolver`}),`
`,c.jsx(t.h1,{id:`chartcontextinclude-class`,children:`ChartContextInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ChartContextInclude`}),` class reads chart parameters with a strict precedence: `,c.jsx(t.strong,{children:`explicit prop`}),` (not `,c.jsx(t.code,{children:`undefined`}),`) → `,c.jsxs(t.strong,{children:[`context of the parent `,c.jsx(t.code,{children:`Chart`})]}),` → `,c.jsxs(t.strong,{children:[`local `,c.jsx(t.code,{children:`ChartScale`}),` fallback`]}),`. Chart parts therefore work both inside a chart and on their own.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartContextInclude(props, options?)`}),` — the parent context is captured synchronously through `,c.jsx(t.code,{children:`inject`}),`, so create it during `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state`,children:`State`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isBaseline / isCompact / isDisabled / isShowTooltip / isStacked(): boolean`}),` — resolved flags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasContext(): boolean`}),` — whether there is a parent chart.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geometry-and-scale`,children:`Geometry and scale`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDirection / getWidth / getHeight / getViewBox / getResolution()`}),` — axis direction and canvas size.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPaddingX / getPaddingY / getPaddingTop / getPaddingSizeX / getPaddingSizeY()`}),` — paddings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinX / getMaxX / getMinY / getMaxY / getMinByAxis / getMaxByAxis()`}),` — value bounds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTickListX / getTickListY / getTickRounding / getGridLines / getGridLineStyle / getGridVisibility()`}),` — ticks and grid lines.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`series-and-points`,children:`Series and points`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeriesList / getSeriesByName(name) / getSeriesByType(type)`}),` — series with coordinates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeriesPosition(name) / getSeriesPositionByType(type, name) / getPeerPointsAtAxis(point, type?)`}),` — position of a series and neighbouring points.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCoordinateItem(item) / toCoordinates(list, seriesType?)`}),` — convert raw data into coordinates, downsampling when `,c.jsx(t.code,{children:`maxPoints >= 2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxPoints(): number | undefined`}),` — point limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerSeries(registration) / unregisterSeries()`}),` — register a slot series in the parent; removed automatically when the scope is disposed.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`focus-labels-and-tooltip`,children:`Focus, labels and tooltip`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFocus / getFocusIndex(name) / getTooltipPosition / getTooltipItems / getLegendItems()`}),` — interaction state of the parent.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPointVisibility / getLabelVisibility / getDenseThreshold()`}),` — visibility settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activateFocusByElement() / requestOverlapUpdate()`}),` — ask the parent to update focus and label overlap.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getPaletteClasses(design: string, palette?: string): ConstrClassObject`}),` — palette classes of a chart element.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartContextInclude } from '@dxtmisha/constructor'

const context = new ChartContextInclude(() => props)

const points = context.toCoordinates(props.data ?? [])
const viewBox = context.getViewBox()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};