import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/MapScaleMath - Map scale bar calculations`}),`
`,c.jsx(t.h1,{id:`mapscalemath-class`,children:`MapScaleMath Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MapScaleMath`}),` class contains `,c.jsx(t.strong,{children:`geodesic calculations for the scale bar`}),` in the Web Mercator projection.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getMetersPerPixel(latitude: number, zoom: number): number`}),` — ground resolution in meters per CSS pixel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getRoundNumber(value: number): number`}),` — rounds down to 1, 2 or 5 times a power of 10.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static calculate(latitude, zoom, maxWidthPixels?, unit?): MapScaleBarResult`}),` — rounded distance, bar width and label for a metric or imperial system.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MapScaleMath } from '@dxtmisha/constructor'

const scale = MapScaleMath.calculate(21.03, 12, 100, 'metric')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};