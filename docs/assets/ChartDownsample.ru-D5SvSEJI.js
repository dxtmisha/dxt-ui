import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartDownsample - Прореживание данных графика`}),`
`,c.jsx(n.h1,{id:`класс-chartdownsample`,children:`Класс ChartDownsample`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ChartDownsample`}),` уменьшает большие наборы данных: `,c.jsx(n.strong,{children:`LTTB`}),` для скалярных серий, `,c.jsx(n.strong,{children:`корзины min–max`}),` для диапазонов и `,c.jsx(n.strong,{children:`OHLC-агрегация`}),` для свечей. Разрывы с null сохраняются.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartDownsample(props?)`}),` — `,c.jsx(n.code,{children:`props.maxPoints`}),` задаёт лимит точек.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?): boolean`}),` — включено ли прореживание (`,c.jsx(n.code,{children:`maxPoints >= 2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(limitOverride?): number | undefined`}),` — проверенный лимит точек.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleData(data, type?, direction?, limitOverride?)`}),` — прореживает массив точек по стратегии типа серии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleSeriesList(seriesList, defaultDirection?, limitOverride?): ChartSeriesItem[]`}),` — обрабатывает подходящие серии; серии в пределах лимита сохраняют ссылку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`downsampleSparkline(points, limitOverride?)`}),` — LTTB для значений спарклайна с сохранением первого и последнего.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartDownsample } from '@dxtmisha/constructor'

const data = Array.from({ length: 10000 }, (_, index) => ({ x: index, y: Math.sin(index / 100) }))

const short = new ChartDownsample().downsampleData(data, 'line', 'x', 200)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};