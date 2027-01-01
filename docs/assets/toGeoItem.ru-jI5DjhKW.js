import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/toGeoItem - Получение объекта GeoItem по коду`}),`
`,l.jsx(n.h1,{id:`togeoitem`,children:l.jsx(n.code,{children:`toGeoItem`})}),`
`,l.jsxs(n.p,{children:[`Находит географические данные страны и локали (`,l.jsx(n.code,{children:`GeoItem`}),`) по коду язык-страна, коду страны или коду языка через `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поиск по полной локали`}),` — Распознаёт комбинированные строки в формате язык-страна или страна-язык (например, `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Фоллбэк по коду страны`}),` — Находит данные страны по двухбуквенному ISO-коду или альтернативным псевдонимам (например, `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`, `,l.jsx(n.code,{children:`'UK'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Фоллбэк по коду языка`}),` — Определяет основную страну для заданного кода языка (например, `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'vi'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасная обработка ввода`}),` — Чистая функция без побочных эффектов, возвращающая `,l.jsx(n.code,{children:`undefined`}),` при некорректных, пустых или нестроковых значениях.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Код локали, страны или языка для поиска.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Возвращает:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`GeoItem | undefined`}),` — Объект географических данных страны или `,l.jsx(n.code,{children:`undefined`}),`, если совпадение не найдено.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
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
`})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};