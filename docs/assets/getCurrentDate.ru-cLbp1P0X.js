import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Дата и время/getCurrentDate - Получение текущей даты`}),`
`,c.jsx(t.h1,{id:`getcurrentdate`,children:c.jsx(t.code,{children:`getCurrentDate`})}),`
`,c.jsxs(t.p,{children:[`Возвращает текущую дату в указанном формате. Функция является оберткой над классом `,c.jsx(t.code,{children:`Datetime`}),` и позволяет быстро получить отформатированную строку текущего времени.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание (SSR):`}),` Использование этой функции для отрисовки в SSR может привести к ошибкам гидратации, так как время или часовой пояс сервера могут отличаться от времени на стороне клиента. Рекомендуется использовать эту функцию только внутри хуков, выполняющихся на клиенте (например, `,c.jsx(t.code,{children:`onMounted`}),` в Vue или `,c.jsx(t.code,{children:`useEffect`}),` в React).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format?: GeoDate`}),` — тип формата даты вывода (по умолчанию `,c.jsx(t.code,{children:`'datetime'`}),`). Поддерживает значения: `,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'full'`}),` и другие.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeZone?: boolean`}),` — добавлять временную зону (по умолчанию: `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Текущая дата в указанном формате.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getCurrentDate } from '@dxtmisha/functional-basic'

// Стандартный формат (datetime со смещением таймзоны)
const now = getCurrentDate()
// Результат: "2024-03-15T14:30:00+03:00"

// Без временной зоны
const local = getCurrentDate('datetime', false)
// Результат: "2024-03-15T14:30:00"

// Только дата
const date = getCurrentDate('date')
// Результат: "2024-03-15"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};