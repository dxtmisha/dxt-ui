import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/uint8ArrayToBase64 - Converting Uint8Array to Base64`}),`
`,c.jsx(n.h1,{id:`uint8arraytobase64`,children:c.jsx(n.code,{children:`uint8ArrayToBase64`})}),`
`,c.jsxs(n.p,{children:[`Converts a `,c.jsx(n.code,{children:`Uint8Array`}),` of binary data into a Base64 encoded string. Supports Node.js environments (via `,c.jsx(n.code,{children:`Buffer`}),`), modern ECMAScript (`,c.jsx(n.code,{children:`Uint8Array.prototype.toBase64`}),`), and browsers/workers (via chunked `,c.jsx(n.code,{children:`btoa`}),`). Returns an empty string (`,c.jsx(n.code,{children:`''`}),`) if `,c.jsx(n.code,{children:`bytes`}),` is `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or empty.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bytes?: Uint8Array | null`}),` — The binary data as a `,c.jsx(n.code,{children:`Uint8Array`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — The Base64 encoded string.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uint8ArrayToBase64 } from '@dxtmisha/functional-basic'

const data = new Uint8Array([72, 101, 108, 108, 111])
console.log(uint8ArrayToBase64(data)) // 'SGVsbG8='
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};