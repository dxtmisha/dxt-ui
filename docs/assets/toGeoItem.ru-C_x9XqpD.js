import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toGeoItem - Получение объекта GeoItem по коду`}),`
`,l.jsx(t.h1,{id:`togeoitem`,children:l.jsx(t.code,{children:`toGeoItem`})}),`
`,l.jsxs(t.p,{children:[`Находит географические данные страны и локали (`,l.jsx(t.code,{children:`GeoItem`}),`) по коду язык-страна, коду страны или коду языка через `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поиск по полной локали`}),` — Распознаёт комбинированные строки в формате язык-страна или страна-язык (например, `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Фоллбэк по коду страны`}),` — Находит данные страны по двухбуквенному ISO-коду или альтернативным псевдонимам (например, `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`, `,l.jsx(t.code,{children:`'UK'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Фоллбэк по коду языка`}),` — Определяет основную страну для заданного кода языка (например, `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'vi'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасная обработка ввода`}),` — Чистая функция без побочных эффектов, возвращающая `,l.jsx(t.code,{children:`undefined`}),` при некорректных, пустых или нестроковых значениях.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Код локали, страны или языка для поиска.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Возвращает:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`GeoItem | undefined`}),` — Объект географических данных страны или `,l.jsx(t.code,{children:`undefined`}),`, если совпадение не найдено.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toGeoItem } from '@dxtmisha/functional-basic'

// 1. Полный код локали (включая underscore, разный регистр и BCP-47)
toGeoItem('en-US') // { country: 'US', language: 'en', ... }
toGeoItem('en_US') // { country: 'US', language: 'en', ... }
toGeoItem('RU-ru') // { country: 'RU', language: 'ru', ... }
toGeoItem('en-gb') // { country: 'GB', language: 'en', ... }
toGeoItem('zh-Hans-CN') // { country: 'CN', language: 'zh', ... }

// 2. Код страны
toGeoItem('VN')    // { country: 'VN', language: 'vi', ... }
toGeoItem('UK')    // { country: 'GB', language: 'en', ... }

// 3. Код языка
toGeoItem('ru')    // { country: 'RU', language: 'ru', ... }

// 4. Некорректный или отсутствующий код
toGeoItem('XYZ')   // undefined
toGeoItem(null)    // undefined
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};