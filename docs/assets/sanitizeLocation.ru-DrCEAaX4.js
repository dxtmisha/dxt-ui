import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/sanitizeLocation - Валидация и нормализация тегов локали`}),`
`,l.jsx(t.h1,{id:`sanitizelocation`,children:l.jsx(t.code,{children:`sanitizeLocation`})}),`
`,l.jsxs(t.p,{children:[`Валидирует и очищает внешнюю строку кода локали. Обеспечивает безопасность для URL и структурную корректность тегов локали: удаляет крайние пробелы, проверяет максимальную длину (`,l.jsx(t.code,{children:`64`}),` символа) и структуру субтегов с разделителями `,l.jsx(t.code,{children:`-`}),` или `,l.jsx(t.code,{children:`_`}),`, сохраняя исходный регистр и разделители без изменений.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Проверяемый код локали.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`string | undefined`}),` — Валидный очищенный код локали (например, `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-BY_BY'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`) или `,l.jsx(t.code,{children:`undefined`}),`, если значение некорректно или небезопасно.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sanitizeLocation } from '@dxtmisha/functional-basic'

// 1. Удаление пробелов и сохранение исходного регистра/разделителей
sanitizeLocation('  en-US  ')  // 'en-US'
sanitizeLocation('en_US')      // 'en_US'
sanitizeLocation('ru-BY_BY')   // 'ru-BY_BY'
sanitizeLocation('VN')         // 'VN'

// 2. Отклонение опасных строк и некорректных символов
sanitizeLocation('<script>alert(1)<\/script>') // undefined
sanitizeLocation('../en')                     // undefined
sanitizeLocation('en;drop table')             // undefined

// 3. Отклонение нестроковых или структурно невалидных значений
sanitizeLocation(undefined)   // undefined
sanitizeLocation(null)        // undefined
sanitizeLocation('12-34')     // undefined
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};