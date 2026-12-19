import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toLocale - Приведение к каноническому формату локали (aa-AA)`}),`
`,l.jsx(n.h1,{id:`tolocale`,children:l.jsx(n.code,{children:`toLocale`})}),`
`,l.jsxs(n.p,{children:[`Приводит полную строку локали к стандартному каноническому формату `,l.jsx(n.code,{children:`aa-AA`}),` (например, `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-RU'`}),`, `,l.jsx(n.code,{children:`'vi-VN'`}),`). Если строка содержит неполный формат (только страну или только язык) либо является невалидной, функция возвращает пустую строку `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Канонический формат `,l.jsx(n.code,{children:`aa-AA`})]}),` — Гарантирует результат в виде `,l.jsx(n.code,{children:`[двухбуквенный язык]-[двухбуквенная страна]`}),` (строчный язык, заглавный код страны).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Строгая проверка полного формата`}),` — Требует наличия и языка, и страны. Если передан только код страны (`,l.jsx(n.code,{children:`'US'`}),`) или только код языка (`,l.jsx(n.code,{children:`'ru'`}),`), возвращает пустую строку `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка субтегов BCP-47`}),` — Корректно извлекает компоненты из расширенных тегов (например, `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'zh-CN'`}),`, `,l.jsx(n.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Гибкие форматы строк`}),` — Поддерживает классические (`,l.jsx(n.code,{children:`'en-US'`}),`), с подчеркиванием (`,l.jsx(n.code,{children:`'en_US'`}),`), регистронезависимые (`,l.jsx(n.code,{children:`'en-gb'`}),` -> `,l.jsx(n.code,{children:`'en-GB'`}),`) и инвертированные (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'ru-RU'`}),`) форматы.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и безопасность`}),` — Безопасно обрабатывает `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, пустые строки и нестроковые значения без runtime-ошибок.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Проверяемая строка локали.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Возвращает:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Канонический код локали в формате `,l.jsx(n.code,{children:`aa-AA`}),` или пустая строка, если формат не полный или значение невалидно.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toLocale } from '@dxtmisha/functional-basic'

// 1. Полные стандартные и инвертированные теги локалей
toLocale('en-US') // 'en-US'
toLocale('ru_RU') // 'ru-RU'
toLocale('RU-ru') // 'ru-RU'
toLocale('en-gb') // 'en-GB'

// 2. Расширенные субтеги BCP-47
toLocale('zh-Hans-CN')         // 'zh-CN'
toLocale('en-US-u-ca-gregory') // 'en-US'

// 3. Неполные форматы (только страна или только язык) возвращают пустую строку
toLocale('US') // ''
toLocale('RU') // ''
toLocale('ru') // ''
toLocale('vi') // ''

// 4. Невалидные значения
toLocale('')         // ''
toLocale(undefined)  // ''
toLocale(null)       // ''
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};