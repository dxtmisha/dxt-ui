import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toLanguage - Извлечение и валидация кодов языков`}),`
`,l.jsx(t.h1,{id:`tolanguage`,children:l.jsx(t.code,{children:`toLanguage`})}),`
`,l.jsxs(t.p,{children:[`Извлекает и валидирует канонический строчный код языка из строк локаций, тегов локалей или кодов языков через реестр `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка субтегов BCP-47`}),` — Точно извлекает первичный 2- или 3-буквенный языковой субтег из стандартных и расширенных BCP-47 тегов (например, `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'zh'`}),`, `,l.jsx(t.code,{children:`'cmn-SG'`}),` -> `,l.jsx(t.code,{children:`'cmn'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Гибкие форматы тегов локали`}),` — Поддерживает классические (`,l.jsx(t.code,{children:`'en-US'`}),`), с разделителем подчеркивания (`,l.jsx(t.code,{children:`'en_US'`}),`), регистронезависимые (`,l.jsx(t.code,{children:`'ru-ru'`}),` -> `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'EN-GB'`}),` -> `,l.jsx(t.code,{children:`'en'`}),`) и инвертированные (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'VN_vi'`}),` -> `,l.jsx(t.code,{children:`'vi'`}),`) форматы.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Разрешение альтернативных кодов языков`}),` — Автоматически сопоставляет нестандартные или альтернативные коды, зарегистрированные в `,l.jsx(t.code,{children:`GeoList`}),`, с их каноническими формами (например, `,l.jsx(t.code,{children:`'us'`}),` -> `,l.jsx(t.code,{children:`'en'`}),`, `,l.jsx(t.code,{children:`'ua'`}),` -> `,l.jsx(t.code,{children:`'uk'`}),`, `,l.jsx(t.code,{children:`'cz'`}),` -> `,l.jsx(t.code,{children:`'cs'`}),`, `,l.jsx(t.code,{children:`'il'`}),` -> `,l.jsx(t.code,{children:`'he'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Строгая верификация через `,l.jsx(t.code,{children:`GeoList`}),` или сырое извлечение`]}),` — Отличает коды языков от заглавных кодов стран (`,l.jsx(t.code,{children:`'US'`}),` -> `,l.jsx(t.code,{children:`''`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),` -> `,l.jsx(t.code,{children:`''`}),`). По умолчанию проверяет язык в `,l.jsx(t.code,{children:`GeoList`}),`, а при `,l.jsx(t.code,{children:`raw = true`}),` возвращает сырой извлеченный код языка в нижнем регистре.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и безопасная валидация`}),` — Чистая функция без побочных эффектов, использующая `,l.jsx(t.code,{children:`isString()`}),` для мгновенного отсечения нестроковых значений, `,l.jsx(t.code,{children:`null`}),` и `,l.jsx(t.code,{children:`undefined`}),` за $O(1)$ без риска runtime-ошибок.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Проверяемая строка локации или код языка.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Пропускать ли проверку в `,l.jsx(t.code,{children:`GeoList`}),` и возвращать сырой извлеченный код языка.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Возвращает:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Код языка в нижнем регистре (например, `,l.jsx(t.code,{children:`'en'`}),`, `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'vi'`}),`) или пустая строка, если язык не найден.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toLanguage } from '@dxtmisha/functional-basic'

// 1. Прямые коды языков
toLanguage('en')  // 'en'
toLanguage('ru')  // 'ru'
toLanguage('cmn') // 'cmn'

// 2. Стандартные и обратные теги локалей
toLanguage('en-US') // 'en'
toLanguage('en_US') // 'en'
toLanguage('RU-ru') // 'ru'
toLanguage('VN_vi') // 'vi'

// 3. Расширенные субтеги BCP-47
toLanguage('zh-Hans-CN')         // 'zh'
toLanguage('en-US-u-ca-gregory') // 'en'
toLanguage('cmn-SG')             // 'cmn'

// 4. Альтернативные коды языков (через GeoList)
toLanguage('ua')    // 'uk'
toLanguage('ua-UA') // 'uk'
toLanguage('cz')    // 'cs'
toLanguage('il')    // 'he'

// 5. Сырое извлечение (raw = true)
toLanguage('us-US', true) // 'us'
toLanguage('QQ-qq', true) // 'qq'
toLanguage('VN', true)    // ''
toLanguage('BY_BY', true) // ''

// 6. Одиночные коды стран и невалидные значения
toLanguage('US')      // '' (код страны, не языка)
toLanguage('')        // ''
toLanguage(undefined) // ''
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};