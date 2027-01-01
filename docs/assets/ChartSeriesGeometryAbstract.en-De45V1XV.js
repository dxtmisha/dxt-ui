import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartSeriesGeometryAbstract - Base class of series geometry`}),`
`,c.jsx(r.h1,{id:`chartseriesgeometryabstract-class`,children:`ChartSeriesGeometryAbstract Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`ChartSeriesGeometryAbstract`}),` class shares the `,c.jsx(r.strong,{children:`lazy chart context and SVG viewport checks`}),` between series geometry classes.`]}),`
`,c.jsx(r.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.code,{children:`constructor(props, context: () => ChartContextInclude)`}),` — the inputs are stored without resolving the context.`]}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`get viewBox(): string`}),` — SVG `,c.jsx(r.code,{children:`viewBox`}),` value.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`hasViewBox(): boolean`}),` — whether the viewport has positive dimensions.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ChartSeriesGeometryAbstract } from '@dxtmisha/constructor'

class DotsGeometry extends ChartSeriesGeometryAbstract<{ data: number[] }> {
  get count(): number {
    return this.hasViewBox() ? this.props.data.length : 0
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};