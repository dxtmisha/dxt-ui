import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getRandomItem - Получение случайного элемента`}),`
`,c.jsx(n.h1,{id:`getrandomitem`,children:c.jsx(n.code,{children:`getRandomItem`})}),`
`,c.jsxs(n.p,{children:[`Возвращает случайный элемент из массива или объекта. Если массив или объект пуст или значение отсутствует, возвращает `,c.jsx(n.code,{children:`undefined`}),`. Для примитивных значений возвращает само значение.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | readonly T[] | Record<string, T> | null`}),` — (Необязательно) входной массив, объект или значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`T | undefined`}),` — случайный элемент из массива или объекта, или `,c.jsx(n.code,{children:`undefined`}),`, если данных нет.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getRandomItem } from '@dxtmisha/functional-basic'

console.log(getRandomItem([1, 2, 3, 4, 5])) // Например: 3
console.log(getRandomItem({ a: 10, b: 20 })) // Например: 20
console.log(getRandomItem([])) // undefined
console.log(getRandomItem({})) // undefined
console.log(getRandomItem('text')) // 'text'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};