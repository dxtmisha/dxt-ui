import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/MapScaleMath - Map scale bar calculations`}),`
`,c.jsx(r.h1,{id:`mapscalemath-class`,children:`MapScaleMath Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`MapScaleMath`}),` class contains `,c.jsx(r.strong,{children:`geodesic calculations for the scale bar`}),` in the Web Mercator projection.`]}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getMetersPerPixel(latitude: number, zoom: number): number`}),` — ground resolution in meters per CSS pixel.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getRoundNumber(value: number): number`}),` — rounds down to 1, 2 or 5 times a power of 10.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static calculate(latitude, zoom, maxWidthPixels?, unit?): MapScaleBarResult`}),` — rounded distance, bar width and label for a metric or imperial system.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { MapScaleMath } from '@dxtmisha/constructor'

const scale = MapScaleMath.calculate(21.03, 12, 100, 'metric')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};