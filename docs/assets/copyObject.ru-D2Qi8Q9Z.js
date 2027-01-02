import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/copyObject - Копирование объекта`}),`
`,l.jsx(t.h1,{id:`copyobject`,children:l.jsx(t.code,{children:`copyObject`})}),`
`,l.jsx(t.p,{children:`Создает глубокую копию объекта для независимого управления данными. Цель метода — получить полностью новый отдельный экземпляр данных во избежание нежелательных мутаций в исходном объекте.`}),`
`,l.jsxs(t.p,{children:[`Внутри функция использует нативный API `,l.jsx(t.code,{children:`structuredClone`}),` (если он доступен), а в случае его отсутствия или ошибки клонирования (например, при наличии неклонируемых свойств) автоматически переключается на резервную сериализацию через `,l.jsx(t.code,{children:`JSON.parse(JSON.stringify(value))`}),`.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Объект или массив, который необходимо скопировать.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`T`}),` — Копия значения. Если клонирование и JSON-сериализация завершаются ошибкой, функция возвращает исходное значение.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy — это полностью новый экземпляр для независимого управления
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};