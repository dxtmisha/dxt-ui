import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ChartSeriesGeometryAbstract - Базовый класс геометрии серий`}),`
`,c.jsx(t.h1,{id:`класс-chartseriesgeometryabstract`,children:`Класс ChartSeriesGeometryAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ChartSeriesGeometryAbstract`}),` объединяет для классов геометрии серий `,c.jsx(t.strong,{children:`ленивый контекст графика и проверки SVG-вьюпорта`}),`.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`constructor(props, context: () => ChartContextInclude)`}),` — входные данные сохраняются без обращения к контексту.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get viewBox(): string`}),` — значение SVG `,c.jsx(t.code,{children:`viewBox`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasViewBox(): boolean`}),` — имеет ли вьюпорт положительные размеры.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartSeriesGeometryAbstract } from '@dxtmisha/constructor'

class DotsGeometry extends ChartSeriesGeometryAbstract<{ data: number[] }> {
  get count(): number {
    return this.hasViewBox() ? this.props.data.length : 0
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};