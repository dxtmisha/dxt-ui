import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartScale - Chart scale and coordinates`}),`
`,c.jsx(t.h1,{id:`chartscale-class`,children:`ChartScale Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ChartScale`}),` class is a `,c.jsx(t.strong,{children:`reactive scaling engine`}),`: it computes axis bounds, paddings, the SVG viewBox and ticks, and converts raw points into render coordinates.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new ChartScale(props, options?)`}),` — `,c.jsx(t.code,{children:`props`}),` is a function returning the scale properties.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`reactive-values`,children:`Reactive values`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`minX / maxX / minY / maxY: ComputedRef<number>`}),` — axis bounds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tickListX / tickListY`}),` — generated ticks, updated when the language changes.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`getters`,children:`Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`direction / resolution / width / height / viewBox`}),` — axis direction and canvas.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paddingX / paddingTop / paddingY / paddingSizeX / paddingSizeY`}),` — paddings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tickCountX / tickCountY / tickRounding / minByAxis / maxByAxis / stepX / stepY`}),` — tick and step settings.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`conversion`,children:`Conversion`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStacked(): boolean`}),` — whether stacking is active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPercentX(value) / getPercentY(value): number`}),` — value to percentage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValueX(percentX) / getValueY(percentY): number`}),` — percentage to viewBox units.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCoordinateItem(item) / toCoordinates(list)`}),` — raw points to coordinate items.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ChartScale } from '@dxtmisha/constructor'

const scale = new ChartScale(() => ({ minY: 0, maxY: 200 }))

scale.getPercentY(50)
scale.viewBox
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};