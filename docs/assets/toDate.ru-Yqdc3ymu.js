import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Дата и время/toDate - Преобразование значения в объект Date`}),`
`,c.jsx(n.h1,{id:`todate`,children:c.jsx(n.code,{children:`toDate`})}),`
`,c.jsxs(n.p,{children:[`Преобразует входное значение (дату, число или строку) в объект `,c.jsx(n.code,{children:`Date`}),`. Поддерживает различные строковые форматы, включая ISO-подобные строки без разделителей.`]}),`
`,c.jsxs(n.p,{children:[`Смещение в строке имеет приоритет над настройкой `,c.jsx(n.code,{children:`Geo.setTimezone()`}),`. Если оба отсутствуют, используется местный часовой пояс на дату из строки с учётом сезонного смещения.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | null`}),` — Входное значение (`,c.jsx(n.code,{children:`T extends Date | number | string`}),`: объект `,c.jsx(n.code,{children:`Date`}),`, метка времени в миллисекундах или строка даты).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`(T & Date) | Date`}),` — Полученный объект даты. Если значение не передано или равно `,c.jsx(n.code,{children:`null`}),`, возвращается текущая дата.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toDate } from '@dxtmisha/functional-basic'

console.log(toDate('20231027Z').toISOString()) // '2023-10-27T00:00:00.000Z'
console.log(toDate(1672531200000).toISOString()) // '2023-01-01T00:00:00.000Z'
console.log(toDate('12:00Z').toISOString()) // '2000-01-01T12:00:00.000Z'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};