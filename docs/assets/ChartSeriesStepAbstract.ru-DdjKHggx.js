import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartSeriesStepAbstract - Базовый класс для маркеров с размером`}),`
`,c.jsx(t.h1,{id:`класс-chartseriesstepabstract`,children:`Класс ChartSeriesStepAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ChartSeriesStepAbstract`}),` наследует `,c.jsx(t.code,{children:`ChartSeriesGeometryAbstract`}),` для серий, `,c.jsx(t.strong,{children:`маркеры которых имеют ширину`}),`, например столбцов: он измеряет расстояние между категориями.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected get singleStepRatio(): number`}),` — доля оси, когда нет двух разных координат.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveStep(coordinates: readonly number[], totalSize: number): number`}),` — минимальное расстояние между разными координатами.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartSeriesStepAbstract } from '@dxtmisha/constructor'

class ColumnGeometry extends ChartSeriesStepAbstract<{ data: number[] }> {
  getWidth(coordinates: number[]): number {
    return this.resolveStep(coordinates, 100) * 0.8
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};