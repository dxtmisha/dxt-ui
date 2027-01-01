import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useGeoIntlRef - Форматирование данных`}),`
`,c.jsx(n.h1,{id:`usegeointlref`,children:c.jsx(n.code,{children:`useGeoIntlRef`})}),`
`,c.jsxs(n.p,{children:[`Composable, возвращающий экземпляр класса `,c.jsx(n.code,{children:`GeoIntlRef`}),` для работы с интернационализацией и форматированием данных (чисел, валют, дат и т.д.) на основе текущей локали.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string>`}),` — Код локали, страны или языка (поддерживает реактивную ссылку `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`GeoIntlRef`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Объект класса `,c.jsx(n.code,{children:`GeoIntlRef`}),`, предоставляющий методы для реактивного форматирования.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`методы-geointlref`,children:[`Методы `,c.jsx(n.code,{children:`GeoIntlRef`})]}),`
`,c.jsx(n.p,{children:`Класс предоставляет реактивные методы для форматирования. Все доступные методы этого класса можно найти в описании GeoIntlRef.`}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useGeoIntlRef } from '@dxtmisha/functional'

const intl = useGeoIntlRef()

// Реактивное форматирование числа
const formattedNumber = intl.number(1234.56) // "1 234,56" (для ru-RU)

// Форматирование валюты
const price = intl.currency(1000, 'RUB') // "1 000 ₽"
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};