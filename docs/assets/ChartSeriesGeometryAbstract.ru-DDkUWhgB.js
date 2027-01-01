import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartSeriesGeometryAbstract - Базовый класс геометрии серий`}),`
`,c.jsx(r.h1,{id:`класс-chartseriesgeometryabstract`,children:`Класс ChartSeriesGeometryAbstract`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`ChartSeriesGeometryAbstract`}),` объединяет для классов геометрии серий `,c.jsx(r.strong,{children:`ленивый контекст графика и проверки SVG-вьюпорта`}),`.`]}),`
`,c.jsx(r.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.code,{children:`constructor(props, context: () => ChartContextInclude)`}),` — входные данные сохраняются без обращения к контексту.`]}),`
`,c.jsx(r.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`get viewBox(): string`}),` — значение SVG `,c.jsx(r.code,{children:`viewBox`}),`.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`hasViewBox(): boolean`}),` — имеет ли вьюпорт положительные размеры.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartSeriesGeometryAbstract } from '@dxtmisha/constructor'

class DotsGeometry extends ChartSeriesGeometryAbstract<{ data: number[] }> {
  get count(): number {
    return this.hasViewBox() ? this.props.data.length : 0
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};