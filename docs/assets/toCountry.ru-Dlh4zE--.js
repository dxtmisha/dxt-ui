import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toCountry - Извлечение и валидация кодов стран`}),`
`,l.jsx(t.h1,{id:`tocountry`,children:l.jsx(t.code,{children:`toCountry`})}),`
`,l.jsxs(t.p,{children:[`Извлекает и валидирует двухбуквенный ISO-код страны в верхнем регистре из строк локаций, тегов локалей или кодов стран через справочник `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка субтегов BCP-47`}),` — Корректно извлекает двухбуквенный код региона из стандартных и расширенных BCP-47 тегов (например, `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'CN'`}),`, `,l.jsx(t.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(t.code,{children:`'US'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Гибкие форматы тегов локали`}),` — Поддерживает классические (`,l.jsx(t.code,{children:`'en-US'`}),`), с разделителем подчеркивания (`,l.jsx(t.code,{children:`'en_US'`}),`), регистронезависимые (`,l.jsx(t.code,{children:`'en-gb'`}),` -> `,l.jsx(t.code,{children:`'GB'`}),`) и инвертированные (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'RU'`}),`) форматы.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Разрешение альтернативных кодов стран`}),` — Автоматически сопоставляет нестандартные или альтернативные коды, зарегистрированные в `,l.jsx(t.code,{children:`GeoList`}),` (например, `,l.jsx(t.code,{children:`'UK'`}),` -> `,l.jsx(t.code,{children:`'GB'`}),`, `,l.jsx(t.code,{children:`'EN'`}),` -> `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),` -> `,l.jsx(t.code,{children:`'BY'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Строгая верификация через `,l.jsx(t.code,{children:`GeoList`}),` или сырое извлечение`]}),` — Отличает коды стран от строчных кодов языков (`,l.jsx(t.code,{children:`'en'`}),` -> `,l.jsx(t.code,{children:`''`}),`, `,l.jsx(t.code,{children:`'ru'`}),` -> `,l.jsx(t.code,{children:`''`}),`). По умолчанию проверяет регион в `,l.jsx(t.code,{children:`GeoList`}),`, а при `,l.jsx(t.code,{children:`raw = true`}),` возвращает сырой извлеченный код страны в верхнем регистре.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и безопасная валидация`}),` — Чистая функция без побочных эффектов, использующая `,l.jsx(t.code,{children:`isString()`}),` для безопасного отсечения нестроковых значений, `,l.jsx(t.code,{children:`null`}),` и `,l.jsx(t.code,{children:`undefined`}),` без риска runtime-ошибок.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Проверяемая строка локации или код страны.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Пропускать ли проверку в `,l.jsx(t.code,{children:`GeoList`}),` и возвращать сырой извлеченный код страны.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Возвращает:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Код страны в верхнем регистре (например, `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'GB'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),`) или пустая строка, если страна не найдена.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};