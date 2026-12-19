import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toGeoStandard - Преобразование GeoItem в стандартную строку локали`}),`
`,l.jsx(n.h1,{id:`togeostandard`,children:l.jsx(n.code,{children:`toGeoStandard`})}),`
`,l.jsxs(n.p,{children:[`Преобразует объект гео-данных (`,l.jsx(n.code,{children:`GeoItem`}),`) в стандартную строку локали вида `,l.jsx(n.code,{children:`'язык-страна'`}),` (например, `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-RU'`}),`, `,l.jsx(n.code,{children:`'vi-VN'`}),`). Поддерживает опциональное переопределение языка и флаг прямого использования языка без повторной нормализации.`]}),`
`,l.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Форматирование `,l.jsx(n.code,{children:`'язык-страна'`})]}),` — Формирует каноническую строку на основе свойств `,l.jsx(n.code,{children:`language`}),` и `,l.jsx(n.code,{children:`country`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Переопределение языка`}),` — Позволяет указать альтернативный язык для заданной страны с валидацией через `,l.jsx(n.code,{children:`toLanguage`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Флаг `,l.jsx(n.code,{children:`raw`})]}),` — Исключает повторную нормализацию языка при передаче уже проверенных значений.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасная обработка`}),` — Возвращает пустую строку при отсутствии объекта `,l.jsx(n.code,{children:`item`}),`.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`item?: GeoItem | null`}),` — Объект географических данных.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`language?: string | null`}),` — Опциональный код языка для переопределения.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Не нормализовать язык через `,l.jsx(n.code,{children:`toLanguage`}),`, если передан `,l.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Возвращает:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Строка стандартного кода локали или пустая строка.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};