import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/getRequestString - Формирование строки запроса`}),`
`,c.jsx(t.h1,{id:`getrequeststring`,children:c.jsx(t.code,{children:`getRequestString`})}),`
`,c.jsxs(t.p,{children:[`Преобразует объект или массив в URL-формат (по умолчанию строку запроса для GET-параметров), где ключи и значения объединяются заданными разделителями. Ключи очищаются от пробелов по краям и кодируются через `,c.jsx(t.code,{children:`encodeURIComponent`}),`, значения приводятся к строке и кодируются через `,c.jsx(t.code,{children:`encodeURIComponent`}),`, вложенные объекты и массивы рекурсивно сериализуются с использованием скобочной нотации (`,c.jsx(t.code,{children:`key[subKey]`}),` или `,c.jsx(t.code,{children:`key[]`}),`), а итоговые пары сортируются в алфавитном порядке.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: unknown`}),` — Объект или массив с данными для преобразования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sign?: string`}),` — (Необязательно) Символ соединения между ключом и значением. По умолчанию `,c.jsx(t.code,{children:`'='`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`separator?: string`}),` — (Необязательно) Разделитель между парами. По умолчанию `,c.jsx(t.code,{children:`'&'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subKey?: string`}),` — (Необязательно) Родительский ключ для форматирования вложенных объектов или элементов массива.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Отформатированная и отсортированная строка запроса (или `,c.jsx(t.code,{children:`''`}),`, если `,c.jsx(t.code,{children:`request`}),` не является объектом или массивом).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getRequestString } from '@dxtmisha/functional-basic'

const params = {
  sort: 'desc',
  page: 2,
  search: 'удобный стул'
}

console.log(getRequestString(params)) 
// 'page=2&search=%D1%83%D0%B4%D0%BE%D0%B1%D0%BD%D1%8B%D0%B9%20%D1%81%D1%82%D1%83%D0%BB&sort=desc'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};