import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartScale - Масштаб и координаты графика`}),`
`,c.jsx(n.h1,{id:`класс-chartscale`,children:`Класс ChartScale`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ChartScale`}),` — `,c.jsx(n.strong,{children:`реактивный движок масштабирования`}),`: вычисляет границы осей, отступы, SVG viewBox и деления и переводит сырые точки в координаты отрисовки.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartScale(props, options?)`}),` — `,c.jsx(n.code,{children:`props`}),` — функция, возвращающая свойства масштаба.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`реактивные-значения`,children:`Реактивные значения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`minX / maxX / minY / maxY: ComputedRef<number>`}),` — границы осей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tickListX / tickListY`}),` — сгенерированные деления, обновляются при смене языка.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`direction / resolution / width / height / viewBox`}),` — направление оси и холст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paddingX / paddingTop / paddingY / paddingSizeX / paddingSizeY`}),` — отступы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tickCountX / tickCountY / tickRounding / minByAxis / maxByAxis / stepX / stepY`}),` — настройки делений и шагов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`преобразование`,children:`Преобразование`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStacked(): boolean`}),` — включено ли накопление.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPercentX(value) / getPercentY(value): number`}),` — значение в проценты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValueX(percentX) / getValueY(percentY): number`}),` — проценты в единицы viewBox.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCoordinateItem(item) / toCoordinates(list)`}),` — сырые точки в элементы координат.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartScale } from '@dxtmisha/constructor'

const scale = new ChartScale(() => ({ minY: 0, maxY: 200 }))

scale.getPercentY(50)
scale.viewBox
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};