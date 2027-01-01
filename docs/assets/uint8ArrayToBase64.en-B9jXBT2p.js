import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/uint8ArrayToBase64 - Converting Uint8Array to Base64`}),`
`,c.jsx(t.h1,{id:`uint8arraytobase64`,children:c.jsx(t.code,{children:`uint8ArrayToBase64`})}),`
`,c.jsxs(t.p,{children:[`Converts a `,c.jsx(t.code,{children:`Uint8Array`}),` of binary data into a Base64 encoded string. Supports Node.js environments (via `,c.jsx(t.code,{children:`Buffer`}),`), modern ECMAScript (`,c.jsx(t.code,{children:`Uint8Array.prototype.toBase64`}),`), and browsers/workers (via chunked `,c.jsx(t.code,{children:`btoa`}),`). Returns an empty string (`,c.jsx(t.code,{children:`''`}),`) if `,c.jsx(t.code,{children:`bytes`}),` is `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or empty.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bytes?: Uint8Array | null`}),` — The binary data as a `,c.jsx(t.code,{children:`Uint8Array`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — The Base64 encoded string.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uint8ArrayToBase64 } from '@dxtmisha/functional-basic'

const data = new Uint8Array([72, 101, 108, 108, 111])
console.log(uint8ArrayToBase64(data)) // 'SGVsbG8='
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};