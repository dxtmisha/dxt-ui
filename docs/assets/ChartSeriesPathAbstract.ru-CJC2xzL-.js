import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartSeriesPathAbstract - Базовый класс путей линий и диапазонов`}),`
`,c.jsx(n.h1,{id:`класс-chartseriespathabstract`,children:`Класс ChartSeriesPathAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ChartSeriesPathAbstract`}),` наследует `,c.jsx(n.code,{children:`ChartSeriesGeometryAbstract`}),`. Он один раз на изменение данных `,c.jsx(n.strong,{children:`группирует точки линий и диапазонов`}),` в непрерывные участки и строит SVG-кривые.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract readonly points: ComputedRef<ChartCoordinateList>`}),` — точки серии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasPoints(): boolean`}),` — есть ли хотя бы одна непустая точка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getContiguousRuns(): Entry[][]`}),` — элементы серии с учётом базовых линий накопления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getUpperPoint(entry, isDirectionX): ChartPoint2D`}),` — координата линии или верхней границы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected splitRuns(entries, isGap): Entry[][]`}),` — делит по разрывам или пропускает их при `,c.jsx(n.code,{children:`connectNulls`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildPathFromPoints(coordinates, isDirectionX, includeMoveTo): string`}),` — путь согласно `,c.jsx(n.code,{children:`curve`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildAreaPath(upperPath, lowerPoints, isDirectionX): string`}),` — замыкает область по нижней границе.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsxs(n.p,{children:[`Смотрите `,c.jsx(n.code,{children:`ChartSeriesLine`}),` и `,c.jsx(n.code,{children:`ChartSeriesRange`}),`: их классы геометрии построены на этой базе.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};