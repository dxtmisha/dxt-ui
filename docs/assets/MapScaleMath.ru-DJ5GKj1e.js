import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/MapScaleMath - Расчёты масштабной линейки карты`}),`
`,c.jsx(t.h1,{id:`класс-mapscalemath`,children:`Класс MapScaleMath`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MapScaleMath`}),` содержит `,c.jsx(t.strong,{children:`геодезические расчёты масштабной линейки`}),` в проекции Web Mercator.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getMetersPerPixel(latitude: number, zoom: number): number`}),` — разрешение в метрах на CSS-пиксель.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getRoundNumber(value: number): number`}),` — округляет вниз до 1, 2 или 5, умноженных на степень 10.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static calculate(latitude, zoom, maxWidthPixels?, unit?): MapScaleBarResult`}),` — округлённое расстояние, ширина линейки и подпись в метрической или имперской системе.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MapScaleMath } from '@dxtmisha/constructor'

const scale = MapScaleMath.calculate(21.03, 12, 100, 'metric')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};