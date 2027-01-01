import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartDownsample - Chart data downsampling`}),`
`,c.jsx(t.h1,{id:`chartdownsample-class`,children:`ChartDownsample Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ChartDownsample`}),` class reduces large data sets: `,c.jsx(t.strong,{children:`LTTB`}),` for scalar series, `,c.jsx(t.strong,{children:`min–max buckets`}),` for range bands and `,c.jsx(t.strong,{children:`OHLC aggregation`}),` for candlesticks. Null gaps are preserved.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartDownsample(props?)`}),` — `,c.jsx(t.code,{children:`props.maxPoints`}),` sets the point limit.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?): boolean`}),` — whether downsampling is enabled (`,c.jsx(t.code,{children:`maxPoints >= 2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLimit(limitOverride?): number | undefined`}),` — sanitized point limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleData(data, type?, direction?, limitOverride?)`}),` — downsamples a point array by the strategy of its series type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleSeriesList(seriesList, defaultDirection?, limitOverride?): ChartSeriesItem[]`}),` — processes every eligible series; series within the limit keep their reference.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleSparkline(points, limitOverride?)`}),` — LTTB for sparkline values, keeping the first and last one.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartDownsample } from '@dxtmisha/constructor'

const data = Array.from({ length: 10000 }, (_, index) => ({ x: index, y: Math.sin(index / 100) }))

const short = new ChartDownsample().downsampleData(data, 'line', 'x', 200)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};