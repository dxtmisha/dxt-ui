import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/copyObject - Копирование объекта`}),`
`,l.jsx(r.h1,{id:`copyobject`,children:l.jsx(r.code,{children:`copyObject`})}),`
`,l.jsx(r.p,{children:`Создает глубокую копию объекта для независимого управления данными. Цель метода — получить полностью новый отдельный экземпляр данных во избежание нежелательных мутаций в исходном объекте.`}),`
`,l.jsxs(r.p,{children:[`Внутри функция использует нативный API `,l.jsx(r.code,{children:`structuredClone`}),` (если он доступен), а в случае его отсутствия или ошибки клонирования (например, при наличии неклонируемых свойств) автоматически переключается на резервную сериализацию через `,l.jsx(r.code,{children:`JSON.parse(JSON.stringify(value))`}),`.`]}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Параметры:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`value: T`}),` — Объект или массив, который необходимо скопировать.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Возвращает:`}),`
`,l.jsx(r.code,{children:`T`}),` — Копия значения. Если клонирование и JSON-сериализация завершаются ошибкой, функция возвращает исходное значение.`]}),`
`,l.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy — это полностью новый экземпляр для независимого управления
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};