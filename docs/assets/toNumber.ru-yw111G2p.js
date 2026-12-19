import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toNumber - Преобразование значения в число`}),`
`,l.jsx(n.h1,{id:`tonumber`,children:l.jsx(n.code,{children:`toNumber`})}),`
`,l.jsx(n.p,{children:`Преобразует значение в конечное число с плавающей точкой. Функция разработана для обработки различных стилей форматирования, включая разделители тысяч и различные десятичные маркеры.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: unknown`}),` — Входное значение для преобразования.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`number`}),` — Распарсенное число float или `,l.jsx(n.code,{children:`0`}),`, если преобразование не удалось или значение не является конечным числом.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toNumber } from '@dxtmisha/functional-basic'

// 1. Обработка различных разделителей
toNumber('1 250,50')       // 1250.5
toNumber('1,000,000.99')   // 1000000.99
toNumber('1.250,50')       // 1250.5

// 2. Очистка от нечисловых символов
toNumber('abc-12.5')       // -12.5
toNumber('$1,234.56')      // 1234.56

// 3. Числа и специальные значения
toNumber(123.45)           // 123.45
toNumber(-0)               // 0 (нормализовано)
toNumber(Infinity)         // 0
toNumber(undefined)        // 0
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};