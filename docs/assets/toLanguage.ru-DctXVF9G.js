import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toLanguage - Извлечение и валидация кодов языков`}),`
`,l.jsx(n.h1,{id:`tolanguage`,children:l.jsx(n.code,{children:`toLanguage`})}),`
`,l.jsxs(n.p,{children:[`Извлекает и валидирует канонический строчный код языка из строк локаций, тегов локалей или кодов языков через реестр `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка субтегов BCP-47`}),` — Точно извлекает первичный 2- или 3-буквенный языковой субтег из стандартных и расширенных BCP-47 тегов (например, `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'zh'`}),`, `,l.jsx(n.code,{children:`'cmn-SG'`}),` -> `,l.jsx(n.code,{children:`'cmn'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Гибкие форматы тегов локали`}),` — Поддерживает классические (`,l.jsx(n.code,{children:`'en-US'`}),`), с разделителем подчеркивания (`,l.jsx(n.code,{children:`'en_US'`}),`), регистронезависимые (`,l.jsx(n.code,{children:`'ru-ru'`}),` -> `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'EN-GB'`}),` -> `,l.jsx(n.code,{children:`'en'`}),`) и инвертированные (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'VN_vi'`}),` -> `,l.jsx(n.code,{children:`'vi'`}),`) форматы.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Разрешение альтернативных кодов языков`}),` — Автоматически сопоставляет нестандартные или альтернативные коды, зарегистрированные в `,l.jsx(n.code,{children:`GeoList`}),`, с их каноническими формами (например, `,l.jsx(n.code,{children:`'us'`}),` -> `,l.jsx(n.code,{children:`'en'`}),`, `,l.jsx(n.code,{children:`'ua'`}),` -> `,l.jsx(n.code,{children:`'uk'`}),`, `,l.jsx(n.code,{children:`'cz'`}),` -> `,l.jsx(n.code,{children:`'cs'`}),`, `,l.jsx(n.code,{children:`'il'`}),` -> `,l.jsx(n.code,{children:`'he'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Строгая верификация через `,l.jsx(n.code,{children:`GeoList`}),` или сырое извлечение`]}),` — Отличает коды языков от заглавных кодов стран (`,l.jsx(n.code,{children:`'US'`}),` -> `,l.jsx(n.code,{children:`''`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),` -> `,l.jsx(n.code,{children:`''`}),`). По умолчанию проверяет язык в `,l.jsx(n.code,{children:`GeoList`}),`, а при `,l.jsx(n.code,{children:`raw = true`}),` возвращает сырой извлеченный код языка в нижнем регистре.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и безопасная валидация`}),` — Чистая функция без побочных эффектов, использующая `,l.jsx(n.code,{children:`isString()`}),` для мгновенного отсечения нестроковых значений, `,l.jsx(n.code,{children:`null`}),` и `,l.jsx(n.code,{children:`undefined`}),` за $O(1)$ без риска runtime-ошибок.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Проверяемая строка локации или код языка.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Пропускать ли проверку в `,l.jsx(n.code,{children:`GeoList`}),` и возвращать сырой извлеченный код языка.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Возвращает:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Код языка в нижнем регистре (например, `,l.jsx(n.code,{children:`'en'`}),`, `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'vi'`}),`) или пустая строка, если язык не найден.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};