import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isRegExp - Check if value is a regular expression`}),`
`,c.jsx(t.h1,{id:`isregexp`,children:c.jsx(t.code,{children:`isRegExp`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the provided value is a regular expression object (`,c.jsx(t.code,{children:`RegExp`}),`), including cross-realm instances (from `,c.jsx(t.code,{children:`iframe`}),`, Web Workers, or separate `,c.jsx(t.code,{children:`node:vm`}),` contexts).`]}),`
`,c.jsxs(t.p,{children:[`The function combines `,c.jsx(t.code,{children:`value instanceof RegExp`}),` with prototype tag verification `,c.jsx(t.code,{children:`Object.prototype.toString.call(value) === '[object RegExp]'`}),`. This guarantees accurate type narrowing across isolated execution environments (such as Figma plugin UIs or modular micro-frontends), where `,c.jsx(t.code,{children:`instanceof`}),` evaluates to `,c.jsx(t.code,{children:`false`}),` due to different global prototypes.`]}),`
`,c.jsxs(t.p,{children:[`An object with an explicit `,c.jsx(t.code,{children:`Symbol.toStringTag: "RegExp"`}),` also passes the string-tag check.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — The input value of any type to check.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`value is RegExp`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`value`}),` is a regular expression, otherwise `,c.jsx(t.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(t.code,{children:`value`}),` to `,c.jsx(t.code,{children:`RegExp`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isRegExp } from '@dxtmisha/functional-basic'

// Regular expression instances
console.log(isRegExp(/^[a-z]+$/i)) // true
console.log(isRegExp(new RegExp('test'))) // true

// Cross-realm instances (e.g. from an iframe)
const frame = document.createElement('iframe')
document.body.append(frame)
const iframeWindow = frame.contentWindow as Window & typeof globalThis
console.log(isRegExp(new iframeWindow.RegExp('foo'))) // true
frame.remove()

// Non-RegExp types
console.log(isRegExp('/^[a-z]+$/')) // false (string literal, not RegExp)
console.log(isRegExp({ source: 'test', flags: 'i' })) // false
console.log(isRegExp(null)) // false
console.log(isRegExp(undefined)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};