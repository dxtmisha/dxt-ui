import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartContextInclude - Chart parameter resolver`}),`
`,c.jsx(n.h1,{id:`chartcontextinclude-class`,children:`ChartContextInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ChartContextInclude`}),` class reads chart parameters with a strict precedence: `,c.jsx(n.strong,{children:`explicit prop`}),` (not `,c.jsx(n.code,{children:`undefined`}),`) → `,c.jsxs(n.strong,{children:[`context of the parent `,c.jsx(n.code,{children:`Chart`})]}),` → `,c.jsxs(n.strong,{children:[`local `,c.jsx(n.code,{children:`ChartScale`}),` fallback`]}),`. Chart parts therefore work both inside a chart and on their own.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartContextInclude(props, options?)`}),` — the parent context is captured synchronously through `,c.jsx(n.code,{children:`inject`}),`, so create it during `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state`,children:`State`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isBaseline / isCompact / isDisabled / isShowTooltip / isStacked(): boolean`}),` — resolved flags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasContext(): boolean`}),` — whether there is a parent chart.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geometry-and-scale`,children:`Geometry and scale`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDirection / getWidth / getHeight / getViewBox / getResolution()`}),` — axis direction and canvas size.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPaddingX / getPaddingY / getPaddingTop / getPaddingSizeX / getPaddingSizeY()`}),` — paddings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinX / getMaxX / getMinY / getMaxY / getMinByAxis / getMaxByAxis()`}),` — value bounds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTickListX / getTickListY / getTickRounding / getGridLines / getGridLineStyle / getGridVisibility()`}),` — ticks and grid lines.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`series-and-points`,children:`Series and points`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeriesList / getSeriesByName(name) / getSeriesByType(type)`}),` — series with coordinates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeriesPosition(name) / getSeriesPositionByType(type, name) / getPeerPointsAtAxis(point, type?)`}),` — position of a series and neighbouring points.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCoordinateItem(item) / toCoordinates(list, seriesType?)`}),` — convert raw data into coordinates, downsampling when `,c.jsx(n.code,{children:`maxPoints >= 2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxPoints(): number | undefined`}),` — point limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerSeries(registration) / unregisterSeries()`}),` — register a slot series in the parent; removed automatically when the scope is disposed.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`focus-labels-and-tooltip`,children:`Focus, labels and tooltip`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFocus / getFocusIndex(name) / getTooltipPosition / getTooltipItems / getLegendItems()`}),` — interaction state of the parent.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPointVisibility / getLabelVisibility / getDenseThreshold()`}),` — visibility settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activateFocusByElement() / requestOverlapUpdate()`}),` — ask the parent to update focus and label overlap.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getPaletteClasses(design: string, palette?: string): ConstrClassObject`}),` — palette classes of a chart element.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartContextInclude } from '@dxtmisha/constructor'

const context = new ChartContextInclude(() => props)

const points = context.toCoordinates(props.data ?? [])
const viewBox = context.getViewBox()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};