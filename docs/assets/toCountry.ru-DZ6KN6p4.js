import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toCountry - Извлечение и валидация кодов стран`}),`
`,l.jsx(n.h1,{id:`tocountry`,children:l.jsx(n.code,{children:`toCountry`})}),`
`,l.jsxs(n.p,{children:[`Извлекает и валидирует двухбуквенный ISO-код страны в верхнем регистре из строк локаций, тегов локалей или кодов стран через справочник `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка субтегов BCP-47`}),` — Корректно извлекает двухбуквенный код региона из стандартных и расширенных BCP-47 тегов (например, `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'CN'`}),`, `,l.jsx(n.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(n.code,{children:`'US'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Гибкие форматы тегов локали`}),` — Поддерживает классические (`,l.jsx(n.code,{children:`'en-US'`}),`), с разделителем подчеркивания (`,l.jsx(n.code,{children:`'en_US'`}),`), регистронезависимые (`,l.jsx(n.code,{children:`'en-gb'`}),` -> `,l.jsx(n.code,{children:`'GB'`}),`) и инвертированные (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'RU'`}),`) форматы.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Разрешение альтернативных кодов стран`}),` — Автоматически сопоставляет нестандартные или альтернативные коды, зарегистрированные в `,l.jsx(n.code,{children:`GeoList`}),` (например, `,l.jsx(n.code,{children:`'UK'`}),` -> `,l.jsx(n.code,{children:`'GB'`}),`, `,l.jsx(n.code,{children:`'EN'`}),` -> `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),` -> `,l.jsx(n.code,{children:`'BY'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Строгая верификация через `,l.jsx(n.code,{children:`GeoList`}),` или сырое извлечение`]}),` — Отличает коды стран от строчных кодов языков (`,l.jsx(n.code,{children:`'en'`}),` -> `,l.jsx(n.code,{children:`''`}),`, `,l.jsx(n.code,{children:`'ru'`}),` -> `,l.jsx(n.code,{children:`''`}),`). По умолчанию проверяет регион в `,l.jsx(n.code,{children:`GeoList`}),`, а при `,l.jsx(n.code,{children:`raw = true`}),` возвращает сырой извлеченный код страны в верхнем регистре.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и безопасная валидация`}),` — Чистая функция без побочных эффектов, использующая `,l.jsx(n.code,{children:`isString()`}),` для безопасного отсечения нестроковых значений, `,l.jsx(n.code,{children:`null`}),` и `,l.jsx(n.code,{children:`undefined`}),` без риска runtime-ошибок.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Проверяемая строка локации или код страны.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Пропускать ли проверку в `,l.jsx(n.code,{children:`GeoList`}),` и возвращать сырой извлеченный код страны.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Возвращает:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Код страны в верхнем регистре (например, `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'GB'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),`) или пустая строка, если страна не найдена.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toCountry } from '@dxtmisha/functional-basic'

// 1. Прямые коды стран
toCountry('US') // 'US'
toCountry('VN') // 'VN'

// 2. Стандартные и обратные теги локалей
toCountry('en-US') // 'US'
toCountry('en_US') // 'US'
toCountry('RU-ru') // 'RU'
toCountry('en-gb') // 'GB'

// 3. Расширенные субтеги BCP-47
toCountry('zh-Hans-CN')          // 'CN'
toCountry('en-US-u-ca-gregory')  // 'US'

// 4. Альтернативные коды стран (через GeoList)
toCountry('UK')       // 'GB'
toCountry('en-UK')    // 'GB'
toCountry('BY_BY')    // 'BY'
toCountry('ru-BY_BY') // 'BY'

// 5. Сырое извлечение (raw = true)
toCountry('QQ-qq', true)    // 'QQ'
toCountry('ru-BY_BY', true) // 'BY_BY'
toCountry('BY_BY', true)    // 'BY_BY'
toCountry('vi', true)       // ''

// 6. Одиночные коды языков и невалидные значения
toCountry('en')       // '' (код языка, не страны)
toCountry('')         // ''
toCountry(undefined)  // ''
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};