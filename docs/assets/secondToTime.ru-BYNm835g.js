import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Дата и время/secondToTime - Преобразование секунд в строку времени`}),`
`,c.jsx(t.h1,{id:`secondtotime`,children:c.jsx(t.code,{children:`secondToTime`})}),`
`,c.jsxs(t.p,{children:[`Преобразует переданное количество секунд в отформатированную строку времени `,c.jsx(t.code,{children:`MM:SS`}),` (или `,c.jsx(t.code,{children:`HH:MM:SS`}),`, если включен параметр `,c.jsx(t.code,{children:`hasHour`}),`). Дробная часть секунд безопасно отсекается.`]}),`
`,c.jsxs(t.p,{children:[`Если значение секунд меньше или равно нулю, или оно не было передано, возвращается значение по умолчанию (`,c.jsx(t.code,{children:`00:00`}),` или `,c.jsx(t.code,{children:`00:00:00`}),` при `,c.jsx(t.code,{children:`hasHour = true`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`second?: number | string | null`}),` — Общее количество секунд (поддерживаются числа, числа с плавающей точкой и их строковые представления).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasHour?: boolean`}),` — Флаг принудительного включения формата с часами (`,c.jsx(t.code,{children:`HH:MM:SS`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Отформатированная строка времени (например, `,c.jsx(t.code,{children:`02:05`}),` или `,c.jsx(t.code,{children:`01:01:05`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { secondToTime } from '@dxtmisha/functional-basic'

console.log(secondToTime(125)) // '02:05'
console.log(secondToTime(65.4)) // '01:05' (дробная часть отсекается)
console.log(secondToTime(3665, true)) // '01:01:05'
console.log(secondToTime(125, true)) // '00:02:05'
console.log(secondToTime(0, true)) // '00:00:00'
console.log(secondToTime(undefined)) // '00:00'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};