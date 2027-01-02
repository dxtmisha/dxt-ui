import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartSeriesPathAbstract - Базовый класс путей линий и диапазонов`}),`
`,c.jsx(t.h1,{id:`класс-chartseriespathabstract`,children:`Класс ChartSeriesPathAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ChartSeriesPathAbstract`}),` наследует `,c.jsx(t.code,{children:`ChartSeriesGeometryAbstract`}),`. Он один раз на изменение данных `,c.jsx(t.strong,{children:`группирует точки линий и диапазонов`}),` в непрерывные участки и строит SVG-кривые.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract readonly points: ComputedRef<ChartCoordinateList>`}),` — точки серии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasPoints(): boolean`}),` — есть ли хотя бы одна непустая точка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getContiguousRuns(): Entry[][]`}),` — элементы серии с учётом базовых линий накопления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getUpperPoint(entry, isDirectionX): ChartPoint2D`}),` — координата линии или верхней границы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected splitRuns(entries, isGap): Entry[][]`}),` — делит по разрывам или пропускает их при `,c.jsx(t.code,{children:`connectNulls`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildPathFromPoints(coordinates, isDirectionX, includeMoveTo): string`}),` — путь согласно `,c.jsx(t.code,{children:`curve`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildAreaPath(upperPath, lowerPoints, isDirectionX): string`}),` — замыкает область по нижней границе.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsxs(t.p,{children:[`Смотрите `,c.jsx(t.code,{children:`ChartSeriesLine`}),` и `,c.jsx(t.code,{children:`ChartSeriesRange`}),`: их классы геометрии построены на этой базе.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};