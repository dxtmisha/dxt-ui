import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/copyObject - Копирование объекта`}),`
`,l.jsx(n.h1,{id:`copyobject`,children:l.jsx(n.code,{children:`copyObject`})}),`
`,l.jsx(n.p,{children:`Создает глубокую копию объекта для независимого управления данными. Цель метода — получить полностью новый отдельный экземпляр данных во избежание нежелательных мутаций в исходном объекте.`}),`
`,l.jsxs(n.p,{children:[`Внутри функция использует нативный API `,l.jsx(n.code,{children:`structuredClone`}),` (если он доступен), а в случае его отсутствия или ошибки клонирования (например, при наличии неклонируемых свойств) автоматически переключается на резервную сериализацию через `,l.jsx(n.code,{children:`JSON.parse(JSON.stringify(value))`}),`.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — Объект или массив, который необходимо скопировать.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`T`}),` — Копия значения. Если клонирование и JSON-сериализация завершаются ошибкой, функция возвращает исходное значение.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy — это полностью новый экземпляр для независимого управления
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};