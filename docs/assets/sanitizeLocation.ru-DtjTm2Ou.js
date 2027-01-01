import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Geo и локализация/sanitizeLocation - Валидация и нормализация тегов локали`}),`
`,l.jsx(n.h1,{id:`sanitizelocation`,children:l.jsx(n.code,{children:`sanitizeLocation`})}),`
`,l.jsxs(n.p,{children:[`Валидирует и очищает внешнюю строку кода локали. Обеспечивает безопасность для URL и структурную корректность тегов локали: удаляет крайние пробелы, проверяет максимальную длину (`,l.jsx(n.code,{children:`64`}),` символа) и структуру субтегов с разделителями `,l.jsx(n.code,{children:`-`}),` или `,l.jsx(n.code,{children:`_`}),`, сохраняя исходный регистр и разделители без изменений.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Проверяемый код локали.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`string | undefined`}),` — Валидный очищенный код локали (например, `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-BY_BY'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`) или `,l.jsx(n.code,{children:`undefined`}),`, если значение некорректно или небезопасно.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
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
`})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};