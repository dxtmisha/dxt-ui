import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartScale - Масштаб и координаты графика`}),`
`,c.jsx(t.h1,{id:`класс-chartscale`,children:`Класс ChartScale`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ChartScale`}),` — `,c.jsx(t.strong,{children:`реактивный движок масштабирования`}),`: вычисляет границы осей, отступы, SVG viewBox и деления и переводит сырые точки в координаты отрисовки.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartScale(props, options?)`}),` — `,c.jsx(t.code,{children:`props`}),` — функция, возвращающая свойства масштаба.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`реактивные-значения`,children:`Реактивные значения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`minX / maxX / minY / maxY: ComputedRef<number>`}),` — границы осей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tickListX / tickListY`}),` — сгенерированные деления, обновляются при смене языка.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`direction / resolution / width / height / viewBox`}),` — направление оси и холст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paddingX / paddingTop / paddingY / paddingSizeX / paddingSizeY`}),` — отступы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tickCountX / tickCountY / tickRounding / minByAxis / maxByAxis / stepX / stepY`}),` — настройки делений и шагов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`преобразование`,children:`Преобразование`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStacked(): boolean`}),` — включено ли накопление.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPercentX(value) / getPercentY(value): number`}),` — значение в проценты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValueX(percentX) / getValueY(percentY): number`}),` — проценты в единицы viewBox.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCoordinateItem(item) / toCoordinates(list)`}),` — сырые точки в элементы координат.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartScale } from '@dxtmisha/constructor'

const scale = new ChartScale(() => ({ minY: 0, maxY: 200 }))

scale.getPercentY(50)
scale.viewBox
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};