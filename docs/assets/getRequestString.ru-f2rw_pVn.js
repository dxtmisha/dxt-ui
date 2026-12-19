import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/getRequestString - Формирование строки запроса`}),`
`,c.jsx(n.h1,{id:`getrequeststring`,children:c.jsx(n.code,{children:`getRequestString`})}),`
`,c.jsxs(n.p,{children:[`Преобразует объект или массив в URL-формат (по умолчанию строку запроса для GET-параметров), где ключи и значения объединяются заданными разделителями. Ключи очищаются от пробелов по краям и кодируются через `,c.jsx(n.code,{children:`encodeURIComponent`}),`, значения приводятся к строке и кодируются через `,c.jsx(n.code,{children:`encodeURIComponent`}),`, вложенные объекты и массивы рекурсивно сериализуются с использованием скобочной нотации (`,c.jsx(n.code,{children:`key[subKey]`}),` или `,c.jsx(n.code,{children:`key[]`}),`), а итоговые пары сортируются в алфавитном порядке.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: unknown`}),` — Объект или массив с данными для преобразования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sign?: string`}),` — (Необязательно) Символ соединения между ключом и значением. По умолчанию `,c.jsx(n.code,{children:`'='`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`separator?: string`}),` — (Необязательно) Разделитель между парами. По умолчанию `,c.jsx(n.code,{children:`'&'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subKey?: string`}),` — (Необязательно) Родительский ключ для форматирования вложенных объектов или элементов массива.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Отформатированная и отсортированная строка запроса (или `,c.jsx(n.code,{children:`''`}),`, если `,c.jsx(n.code,{children:`request`}),` не является объектом или массивом).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getRequestString } from '@dxtmisha/functional-basic'

const params = {
  sort: 'desc',
  page: 2,
  search: 'удобный стул'
}

console.log(getRequestString(params)) 
// 'page=2&search=%D1%83%D0%B4%D0%BE%D0%B1%D0%BD%D1%8B%D0%B9%20%D1%81%D1%82%D1%83%D0%BB&sort=desc'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};