import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toLocale - Приведение к каноническому формату локали (aa-AA)`}),`
`,l.jsx(t.h1,{id:`tolocale`,children:l.jsx(t.code,{children:`toLocale`})}),`
`,l.jsxs(t.p,{children:[`Приводит полную строку локали к стандартному каноническому формату `,l.jsx(t.code,{children:`aa-AA`}),` (например, `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-RU'`}),`, `,l.jsx(t.code,{children:`'vi-VN'`}),`). Если строка содержит неполный формат (только страну или только язык) либо является невалидной, функция возвращает пустую строку `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Канонический формат `,l.jsx(t.code,{children:`aa-AA`})]}),` — Гарантирует результат в виде `,l.jsx(t.code,{children:`[двухбуквенный язык]-[двухбуквенная страна]`}),` (строчный язык, заглавный код страны).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Строгая проверка полного формата`}),` — Требует наличия и языка, и страны. Если передан только код страны (`,l.jsx(t.code,{children:`'US'`}),`) или только код языка (`,l.jsx(t.code,{children:`'ru'`}),`), возвращает пустую строку `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка субтегов BCP-47`}),` — Корректно извлекает компоненты из расширенных тегов (например, `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'zh-CN'`}),`, `,l.jsx(t.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Гибкие форматы строк`}),` — Поддерживает классические (`,l.jsx(t.code,{children:`'en-US'`}),`), с подчеркиванием (`,l.jsx(t.code,{children:`'en_US'`}),`), регистронезависимые (`,l.jsx(t.code,{children:`'en-gb'`}),` -> `,l.jsx(t.code,{children:`'en-GB'`}),`) и инвертированные (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'ru-RU'`}),`) форматы.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и безопасность`}),` — Безопасно обрабатывает `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, пустые строки и нестроковые значения без runtime-ошибок.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Проверяемая строка локали.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Возвращает:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Канонический код локали в формате `,l.jsx(t.code,{children:`aa-AA`}),` или пустая строка, если формат не полный или значение невалидно.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};