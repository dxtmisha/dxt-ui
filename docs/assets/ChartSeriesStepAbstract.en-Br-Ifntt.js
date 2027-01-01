import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartSeriesStepAbstract - Base class for sized marks`}),`
`,c.jsx(r.h1,{id:`chartseriesstepabstract-class`,children:`ChartSeriesStepAbstract Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`ChartSeriesStepAbstract`}),` class extends `,c.jsx(r.code,{children:`ChartSeriesGeometryAbstract`}),` for series whose `,c.jsx(r.strong,{children:`marks have a width`}),`, such as bars: it measures the spacing between categories.`]}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`protected get singleStepRatio(): number`}),` — axis fraction used when there are no two distinct coordinates.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`protected resolveStep(coordinates: readonly number[], totalSize: number): number`}),` — minimal distance between distinct coordinates.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartSeriesStepAbstract } from '@dxtmisha/constructor'

class ColumnGeometry extends ChartSeriesStepAbstract<{ data: number[] }> {
  getWidth(coordinates: number[]): number {
    return this.resolveStep(coordinates, 100) * 0.8
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};