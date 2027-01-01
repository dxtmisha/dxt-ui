import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ChartScale - Chart scale and coordinates`}),`
`,c.jsx(n.h1,{id:`chartscale-class`,children:`ChartScale Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ChartScale`}),` class is a `,c.jsx(n.strong,{children:`reactive scaling engine`}),`: it computes axis bounds, paddings, the SVG viewBox and ticks, and converts raw points into render coordinates.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`new ChartScale(props, options?)`}),` — `,c.jsx(n.code,{children:`props`}),` is a function returning the scale properties.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`reactive-values`,children:`Reactive values`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`minX / maxX / minY / maxY: ComputedRef<number>`}),` — axis bounds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tickListX / tickListY`}),` — generated ticks, updated when the language changes.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`getters`,children:`Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`direction / resolution / width / height / viewBox`}),` — axis direction and canvas.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paddingX / paddingTop / paddingY / paddingSizeX / paddingSizeY`}),` — paddings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tickCountX / tickCountY / tickRounding / minByAxis / maxByAxis / stepX / stepY`}),` — tick and step settings.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`conversion`,children:`Conversion`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStacked(): boolean`}),` — whether stacking is active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPercentX(value) / getPercentY(value): number`}),` — value to percentage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValueX(percentX) / getValueY(percentY): number`}),` — percentage to viewBox units.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCoordinateItem(item) / toCoordinates(list)`}),` — raw points to coordinate items.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ChartScale } from '@dxtmisha/constructor'

const scale = new ChartScale(() => ({ minY: 0, maxY: 200 }))

scale.getPercentY(50)
scale.viewBox
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};