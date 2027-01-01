import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/MapScaleMath - Расчёты масштабной линейки карты`}),`
`,c.jsx(r.h1,{id:`класс-mapscalemath`,children:`Класс MapScaleMath`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`MapScaleMath`}),` содержит `,c.jsx(r.strong,{children:`геодезические расчёты масштабной линейки`}),` в проекции Web Mercator.`]}),`
`,c.jsx(r.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getMetersPerPixel(latitude: number, zoom: number): number`}),` — разрешение в метрах на CSS-пиксель.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getRoundNumber(value: number): number`}),` — округляет вниз до 1, 2 или 5, умноженных на степень 10.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static calculate(latitude, zoom, maxWidthPixels?, unit?): MapScaleBarResult`}),` — округлённое расстояние, ширина линейки и подпись в метрической или имперской системе.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { MapScaleMath } from '@dxtmisha/constructor'

const scale = MapScaleMath.calculate(21.03, 12, 100, 'metric')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};