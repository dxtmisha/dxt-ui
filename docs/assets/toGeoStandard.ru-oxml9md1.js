import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toGeoStandard - Преобразование GeoItem в стандартную строку локали`}),`
`,l.jsx(t.h1,{id:`togeostandard`,children:l.jsx(t.code,{children:`toGeoStandard`})}),`
`,l.jsxs(t.p,{children:[`Преобразует объект гео-данных (`,l.jsx(t.code,{children:`GeoItem`}),`) в стандартную строку локали вида `,l.jsx(t.code,{children:`'язык-страна'`}),` (например, `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-RU'`}),`, `,l.jsx(t.code,{children:`'vi-VN'`}),`). Поддерживает опциональное переопределение языка и флаг прямого использования языка без повторной нормализации.`]}),`
`,l.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Форматирование `,l.jsx(t.code,{children:`'язык-страна'`})]}),` — Формирует каноническую строку на основе свойств `,l.jsx(t.code,{children:`language`}),` и `,l.jsx(t.code,{children:`country`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Переопределение языка`}),` — Позволяет указать альтернативный язык для заданной страны с валидацией через `,l.jsx(t.code,{children:`toLanguage`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Флаг `,l.jsx(t.code,{children:`raw`})]}),` — Исключает повторную нормализацию языка при передаче уже проверенных значений.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасная обработка`}),` — Возвращает пустую строку при отсутствии объекта `,l.jsx(t.code,{children:`item`}),`.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`item?: GeoItem | null`}),` — Объект географических данных.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`language?: string | null`}),` — Опциональный код языка для переопределения.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Не нормализовать язык через `,l.jsx(t.code,{children:`toLanguage`}),`, если передан `,l.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Возвращает:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Строка стандартного кода локали или пустая строка.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toGeoStandard } from '@dxtmisha/functional-basic'

const vietnam = { country: 'VN', language: 'vi' }
const usa = { country: 'US', language: 'en' }

// 1. Стандартное преобразование
toGeoStandard(vietnam) // 'vi-VN'
toGeoStandard(usa)     // 'en-US'

// 2. Переопределение языка (с валидацией через toLanguage)
toGeoStandard(vietnam, 'en') // 'en-VN'
toGeoStandard(usa, 'ua')     // 'uk-US'

// 3. Флаг raw (без нормализации языка)
toGeoStandard(vietnam, 'custom-lang', true) // 'custom-lang-VN'

// 4. Граничные случаи
toGeoStandard(undefined) // ''
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};