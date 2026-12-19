import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Дата и время/getCurrentDate - Получение текущей даты`}),`
`,c.jsx(n.h1,{id:`getcurrentdate`,children:c.jsx(n.code,{children:`getCurrentDate`})}),`
`,c.jsxs(n.p,{children:[`Возвращает текущую дату в указанном формате. Функция является оберткой над классом `,c.jsx(n.code,{children:`Datetime`}),` и позволяет быстро получить отформатированную строку текущего времени.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание (SSR):`}),` Использование этой функции для отрисовки в SSR может привести к ошибкам гидратации, так как время или часовой пояс сервера могут отличаться от времени на стороне клиента. Рекомендуется использовать эту функцию только внутри хуков, выполняющихся на клиенте (например, `,c.jsx(n.code,{children:`onMounted`}),` в Vue или `,c.jsx(n.code,{children:`useEffect`}),` в React).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format?: GeoDate`}),` — тип формата даты вывода (по умолчанию `,c.jsx(n.code,{children:`'datetime'`}),`). Поддерживает значения: `,c.jsx(n.code,{children:`'date'`}),`, `,c.jsx(n.code,{children:`'time'`}),`, `,c.jsx(n.code,{children:`'datetime'`}),`, `,c.jsx(n.code,{children:`'full'`}),` и другие.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone?: boolean`}),` — добавлять временную зону (по умолчанию: `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Текущая дата в указанном формате.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getCurrentDate } from '@dxtmisha/functional-basic'

// Стандартный формат (datetime со смещением таймзоны)
const now = getCurrentDate()
// Результат: "2024-03-15T14:30:00+03:00"

// Без временной зоны
const local = getCurrentDate('datetime', false)
// Результат: "2024-03-15T14:30:00"

// Только дата
const date = getCurrentDate('date')
// Результат: "2024-03-15"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};