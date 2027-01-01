import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toGeoItemFull - Преобразование GeoItem в GeoItemFull`}),`
`,l.jsx(t.h1,{id:`togeoitemfull`,children:l.jsx(t.code,{children:`toGeoItemFull`})}),`
`,l.jsxs(t.p,{children:[`Преобразует базовый географический объект (`,l.jsx(t.code,{children:`GeoItem`}),`) в полный географический объект (`,l.jsx(t.code,{children:`GeoItemFull`}),`) с вычисленными полями локации (`,l.jsx(t.code,{children:`standard`}),`, `,l.jsx(t.code,{children:`location`}),`, `,l.jsx(t.code,{children:`locationCountry`}),`, `,l.jsx(t.code,{children:`locationLanguage`}),`) и значениями по умолчанию (`,l.jsx(t.code,{children:`firstDay`}),`).`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`item: GeoItem`}),` — Базовый объект географических данных.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: string`}),` — Опциональный код локали, страны или языка для разрешения активной локации.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Возвращает:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`GeoItemFull`}),` — Полный объект географических данных с разрешёнными параметрами локации и стандарта.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toGeoItemFull } from '@dxtmisha/functional-basic'

const baseVn = { country: 'VN', language: 'vi', firstDay: 'Mo' }

// 1. Стандартное преобразование
toGeoItemFull(baseVn)
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'vi-VN', location: 'vi-VN', locationCountry: 'VN', locationLanguage: 'vi' }

// 2. Переопределение кода локации
toGeoItemFull(baseVn, 'en-VN')
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'en-VN', location: 'en-VN', locationCountry: 'VN', locationLanguage: 'en' }
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};