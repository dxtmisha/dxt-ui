import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/uint8ArrayToBase64 - Преобразование Uint8Array в Base64`}),`
`,c.jsx(n.h1,{id:`uint8arraytobase64`,children:c.jsx(n.code,{children:`uint8ArrayToBase64`})}),`
`,c.jsxs(n.p,{children:[`Преобразует массив бинарных данных `,c.jsx(n.code,{children:`Uint8Array`}),` в строку в кодировке Base64. Поддерживает работу в среде Node.js (через `,c.jsx(n.code,{children:`Buffer`}),`), современный стандарт ECMAScript (`,c.jsx(n.code,{children:`Uint8Array.prototype.toBase64`}),`) и браузеры/воркеры (через порционный вызов `,c.jsx(n.code,{children:`btoa`}),`). Возвращает пустую строку (`,c.jsx(n.code,{children:`''`}),`), если `,c.jsx(n.code,{children:`bytes`}),` равен `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или пуст.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bytes?: Uint8Array | null`}),` — Бинарные данные в виде `,c.jsx(n.code,{children:`Uint8Array`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Строка в формате Base64.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uint8ArrayToBase64 } from '@dxtmisha/functional-basic'

const data = new Uint8Array([72, 101, 108, 108, 111])
console.log(uint8ArrayToBase64(data)) // 'SGVsbG8='
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};