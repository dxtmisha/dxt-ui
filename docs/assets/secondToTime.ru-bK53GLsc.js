import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Дата и время/secondToTime - Преобразование секунд в строку времени`}),`
`,c.jsx(n.h1,{id:`secondtotime`,children:c.jsx(n.code,{children:`secondToTime`})}),`
`,c.jsxs(n.p,{children:[`Преобразует переданное количество секунд в отформатированную строку времени `,c.jsx(n.code,{children:`MM:SS`}),` (или `,c.jsx(n.code,{children:`HH:MM:SS`}),`, если включен параметр `,c.jsx(n.code,{children:`hasHour`}),`). Дробная часть секунд безопасно отсекается.`]}),`
`,c.jsxs(n.p,{children:[`Если значение секунд меньше или равно нулю, или оно не было передано, возвращается значение по умолчанию (`,c.jsx(n.code,{children:`00:00`}),` или `,c.jsx(n.code,{children:`00:00:00`}),` при `,c.jsx(n.code,{children:`hasHour = true`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`second?: number | string | null`}),` — Общее количество секунд (поддерживаются числа, числа с плавающей точкой и их строковые представления).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasHour?: boolean`}),` — Флаг принудительного включения формата с часами (`,c.jsx(n.code,{children:`HH:MM:SS`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Отформатированная строка времени (например, `,c.jsx(n.code,{children:`02:05`}),` или `,c.jsx(n.code,{children:`01:01:05`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { secondToTime } from '@dxtmisha/functional-basic'

console.log(secondToTime(125)) // '02:05'
console.log(secondToTime(65.4)) // '01:05' (дробная часть отсекается)
console.log(secondToTime(3665, true)) // '01:01:05'
console.log(secondToTime(125, true)) // '00:02:05'
console.log(secondToTime(0, true)) // '00:00:00'
console.log(secondToTime(undefined)) // '00:00'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};