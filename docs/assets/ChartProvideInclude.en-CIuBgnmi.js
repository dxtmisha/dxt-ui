import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartProvideInclude - Providing the chart context`}),`
`,c.jsx(r.h1,{id:`chartprovideinclude-class`,children:`ChartProvideInclude Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`ChartProvideInclude`}),` class `,c.jsxs(r.strong,{children:[`provides a `,c.jsx(r.code,{children:`ChartContext`})]}),` to child chart parts through Vue `,c.jsx(r.code,{children:`provide`}),`. The callbacks of the context delegate lazily to the subsystems of the master chart.`]}),`
`,c.jsx(r.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.code,{children:`new ChartProvideInclude(context)`}),` — `,c.jsx(r.code,{children:`provide`}),` is called synchronously, so create the object inside component `,c.jsx(r.code,{children:`setup`}),`. Children read the context with `,c.jsx(r.code,{children:`ChartContextInclude`}),`.`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartProvideInclude, type ChartContext } from '@dxtmisha/constructor'

const setupChart = (context: ChartContext) => new ChartProvideInclude(context)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};