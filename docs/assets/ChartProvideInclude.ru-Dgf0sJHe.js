import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartProvideInclude - Передача контекста графика`}),`
`,c.jsx(r.h1,{id:`класс-chartprovideinclude`,children:`Класс ChartProvideInclude`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`ChartProvideInclude`}),` `,c.jsxs(r.strong,{children:[`передаёт `,c.jsx(r.code,{children:`ChartContext`})]}),` дочерним частям графика через Vue `,c.jsx(r.code,{children:`provide`}),`. Колбэки контекста лениво обращаются к подсистемам главного графика.`]}),`
`,c.jsx(r.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.code,{children:`new ChartProvideInclude(context)`}),` — `,c.jsx(r.code,{children:`provide`}),` вызывается синхронно, поэтому создавайте объект внутри `,c.jsx(r.code,{children:`setup`}),` компонента. Дочерние части читают контекст через `,c.jsx(r.code,{children:`ChartContextInclude`}),`.`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartProvideInclude, type ChartContext } from '@dxtmisha/constructor'

const setupChart = (context: ChartContext) => new ChartProvideInclude(context)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};