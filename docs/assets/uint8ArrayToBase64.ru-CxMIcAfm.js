import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/uint8ArrayToBase64 - Преобразование Uint8Array в Base64`}),`
`,c.jsx(t.h1,{id:`uint8arraytobase64`,children:c.jsx(t.code,{children:`uint8ArrayToBase64`})}),`
`,c.jsxs(t.p,{children:[`Преобразует массив бинарных данных `,c.jsx(t.code,{children:`Uint8Array`}),` в строку в кодировке Base64. Поддерживает работу в среде Node.js (через `,c.jsx(t.code,{children:`Buffer`}),`), современный стандарт ECMAScript (`,c.jsx(t.code,{children:`Uint8Array.prototype.toBase64`}),`) и браузеры/воркеры (через порционный вызов `,c.jsx(t.code,{children:`btoa`}),`). Возвращает пустую строку (`,c.jsx(t.code,{children:`''`}),`), если `,c.jsx(t.code,{children:`bytes`}),` равен `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или пуст.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bytes?: Uint8Array | null`}),` — Бинарные данные в виде `,c.jsx(t.code,{children:`Uint8Array`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Строка в формате Base64.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uint8ArrayToBase64 } from '@dxtmisha/functional-basic'

const data = new Uint8Array([72, 101, 108, 108, 111])
console.log(uint8ArrayToBase64(data)) // 'SGVsbG8='
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};