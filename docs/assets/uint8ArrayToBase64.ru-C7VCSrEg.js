import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/uint8ArrayToBase64 - Преобразование Uint8Array в Base64`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};