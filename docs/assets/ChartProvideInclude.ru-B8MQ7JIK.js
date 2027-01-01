import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartProvideInclude - Передача контекста графика`}),`
`,c.jsx(t.h1,{id:`класс-chartprovideinclude`,children:`Класс ChartProvideInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ChartProvideInclude`}),` `,c.jsxs(t.strong,{children:[`передаёт `,c.jsx(t.code,{children:`ChartContext`})]}),` дочерним частям графика через Vue `,c.jsx(t.code,{children:`provide`}),`. Колбэки контекста лениво обращаются к подсистемам главного графика.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartProvideInclude(context)`}),` — `,c.jsx(t.code,{children:`provide`}),` вызывается синхронно, поэтому создавайте объект внутри `,c.jsx(t.code,{children:`setup`}),` компонента. Дочерние части читают контекст через `,c.jsx(t.code,{children:`ChartContextInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartProvideInclude, type ChartContext } from '@dxtmisha/constructor'

const setupChart = (context: ChartContext) => new ChartProvideInclude(context)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};