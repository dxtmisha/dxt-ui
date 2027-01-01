import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartDownsample - Chart data downsampling`}),`
`,c.jsx(n.h1,{id:`chartdownsample-class`,children:`ChartDownsample Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ChartDownsample`}),` class reduces large data sets: `,c.jsx(n.strong,{children:`LTTB`}),` for scalar series, `,c.jsx(n.strong,{children:`min–max buckets`}),` for range bands and `,c.jsx(n.strong,{children:`OHLC aggregation`}),` for candlesticks. Null gaps are preserved.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartDownsample(props?)`}),` — `,c.jsx(n.code,{children:`props.maxPoints`}),` sets the point limit.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?): boolean`}),` — whether downsampling is enabled (`,c.jsx(n.code,{children:`maxPoints >= 2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(limitOverride?): number | undefined`}),` — sanitized point limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleData(data, type?, direction?, limitOverride?)`}),` — downsamples a point array by the strategy of its series type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleSeriesList(seriesList, defaultDirection?, limitOverride?): ChartSeriesItem[]`}),` — processes every eligible series; series within the limit keep their reference.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleSparkline(points, limitOverride?)`}),` — LTTB for sparkline values, keeping the first and last one.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartDownsample } from '@dxtmisha/constructor'

const data = Array.from({ length: 10000 }, (_, index) => ({ x: index, y: Math.sin(index / 100) }))

const short = new ChartDownsample().downsampleData(data, 'line', 'x', 200)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};