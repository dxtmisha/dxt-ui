import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Дата и время/toDate - Преобразование значения в объект Date`}),`
`,c.jsx(t.h1,{id:`todate`,children:c.jsx(t.code,{children:`toDate`})}),`
`,c.jsxs(t.p,{children:[`Преобразует входное значение (дату, число или строку) в объект `,c.jsx(t.code,{children:`Date`}),`. Поддерживает различные строковые форматы, включая ISO-подобные строки без разделителей.`]}),`
`,c.jsxs(t.p,{children:[`Смещение в строке имеет приоритет над настройкой `,c.jsx(t.code,{children:`Geo.setTimezone()`}),`. Если оба отсутствуют, используется местный часовой пояс на дату из строки с учётом сезонного смещения.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | null`}),` — Входное значение (`,c.jsx(t.code,{children:`T extends Date | number | string`}),`: объект `,c.jsx(t.code,{children:`Date`}),`, метка времени в миллисекундах или строка даты).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`(T & Date) | Date`}),` — Полученный объект даты. Если значение не передано или равно `,c.jsx(t.code,{children:`null`}),`, возвращается текущая дата.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toDate } from '@dxtmisha/functional-basic'

console.log(toDate('20231027Z').toISOString()) // '2023-10-27T00:00:00.000Z'
console.log(toDate(1672531200000).toISOString()) // '2023-01-01T00:00:00.000Z'
console.log(toDate('12:00Z').toISOString()) // '2000-01-01T12:00:00.000Z'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};