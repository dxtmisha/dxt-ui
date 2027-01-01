import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartSeriesStepAbstract - Базовый класс для маркеров с размером`}),`
`,c.jsx(r.h1,{id:`класс-chartseriesstepabstract`,children:`Класс ChartSeriesStepAbstract`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`ChartSeriesStepAbstract`}),` наследует `,c.jsx(r.code,{children:`ChartSeriesGeometryAbstract`}),` для серий, `,c.jsx(r.strong,{children:`маркеры которых имеют ширину`}),`, например столбцов: он измеряет расстояние между категориями.`]}),`
`,c.jsx(r.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`protected get singleStepRatio(): number`}),` — доля оси, когда нет двух разных координат.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`protected resolveStep(coordinates: readonly number[], totalSize: number): number`}),` — минимальное расстояние между разными координатами.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartSeriesStepAbstract } from '@dxtmisha/constructor'

class ColumnGeometry extends ChartSeriesStepAbstract<{ data: number[] }> {
  getWidth(coordinates: number[]): number {
    return this.resolveStep(coordinates, 100) * 0.8
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};