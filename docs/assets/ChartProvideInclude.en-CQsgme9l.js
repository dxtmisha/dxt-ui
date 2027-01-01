import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartProvideInclude - Providing the chart context`}),`
`,c.jsx(t.h1,{id:`chartprovideinclude-class`,children:`ChartProvideInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ChartProvideInclude`}),` class `,c.jsxs(t.strong,{children:[`provides a `,c.jsx(t.code,{children:`ChartContext`})]}),` to child chart parts through Vue `,c.jsx(t.code,{children:`provide`}),`. The callbacks of the context delegate lazily to the subsystems of the master chart.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartProvideInclude(context)`}),` — `,c.jsx(t.code,{children:`provide`}),` is called synchronously, so create the object inside component `,c.jsx(t.code,{children:`setup`}),`. Children read the context with `,c.jsx(t.code,{children:`ChartContextInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartProvideInclude, type ChartContext } from '@dxtmisha/constructor'

const setupChart = (context: ChartContext) => new ChartProvideInclude(context)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};