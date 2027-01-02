import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartSeriesStepAbstract - Base class for sized marks`}),`
`,c.jsx(t.h1,{id:`chartseriesstepabstract-class`,children:`ChartSeriesStepAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ChartSeriesStepAbstract`}),` class extends `,c.jsx(t.code,{children:`ChartSeriesGeometryAbstract`}),` for series whose `,c.jsx(t.strong,{children:`marks have a width`}),`, such as bars: it measures the spacing between categories.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected get singleStepRatio(): number`}),` — axis fraction used when there are no two distinct coordinates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveStep(coordinates: readonly number[], totalSize: number): number`}),` — minimal distance between distinct coordinates.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartSeriesStepAbstract } from '@dxtmisha/constructor'

class ColumnGeometry extends ChartSeriesStepAbstract<{ data: number[] }> {
  getWidth(coordinates: number[]): number {
    return this.resolveStep(coordinates, 100) * 0.8
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};