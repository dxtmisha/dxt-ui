import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartDownsample - Прореживание данных графика`}),`
`,c.jsx(t.h1,{id:`класс-chartdownsample`,children:`Класс ChartDownsample`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ChartDownsample`}),` уменьшает большие наборы данных: `,c.jsx(t.strong,{children:`LTTB`}),` для скалярных серий, `,c.jsx(t.strong,{children:`корзины min–max`}),` для диапазонов и `,c.jsx(t.strong,{children:`OHLC-агрегация`}),` для свечей. Разрывы с null сохраняются.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartDownsample(props?)`}),` — `,c.jsx(t.code,{children:`props.maxPoints`}),` задаёт лимит точек.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?): boolean`}),` — включено ли прореживание (`,c.jsx(t.code,{children:`maxPoints >= 2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLimit(limitOverride?): number | undefined`}),` — проверенный лимит точек.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleData(data, type?, direction?, limitOverride?)`}),` — прореживает массив точек по стратегии типа серии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleSeriesList(seriesList, defaultDirection?, limitOverride?): ChartSeriesItem[]`}),` — обрабатывает подходящие серии; серии в пределах лимита сохраняют ссылку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`downsampleSparkline(points, limitOverride?)`}),` — LTTB для значений спарклайна с сохранением первого и последнего.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartDownsample } from '@dxtmisha/constructor'

const data = Array.from({ length: 10000 }, (_, index) => ({ x: index, y: Math.sin(index / 100) }))

const short = new ChartDownsample().downsampleData(data, 'line', 'x', 200)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};