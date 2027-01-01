import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useGeoIntlRef - Форматирование данных`}),`
`,c.jsx(t.h1,{id:`usegeointlref`,children:c.jsx(t.code,{children:`useGeoIntlRef`})}),`
`,c.jsxs(t.p,{children:[`Composable, возвращающий экземпляр класса `,c.jsx(t.code,{children:`GeoIntlRef`}),` для работы с интернационализацией и форматированием данных (чисел, валют, дат и т.д.) на основе текущей локали.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string>`}),` — Код локали, страны или языка (поддерживает реактивную ссылку `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`GeoIntlRef`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Объект класса `,c.jsx(t.code,{children:`GeoIntlRef`}),`, предоставляющий методы для реактивного форматирования.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`методы-geointlref`,children:[`Методы `,c.jsx(t.code,{children:`GeoIntlRef`})]}),`
`,c.jsx(t.p,{children:`Класс предоставляет реактивные методы для форматирования. Все доступные методы этого класса можно найти в описании GeoIntlRef.`}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useGeoIntlRef } from '@dxtmisha/functional'

const intl = useGeoIntlRef()

// Реактивное форматирование числа
const formattedNumber = intl.number(1234.56) // "1 234,56" (для ru-RU)

// Форматирование валюты
const price = intl.currency(1000, 'RUB') // "1 000 ₽"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};