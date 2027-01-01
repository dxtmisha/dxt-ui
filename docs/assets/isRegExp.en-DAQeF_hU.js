import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isRegExp - Check if value is a regular expression`}),`
`,c.jsx(n.h1,{id:`isregexp`,children:c.jsx(n.code,{children:`isRegExp`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the provided value is a regular expression object (`,c.jsx(n.code,{children:`RegExp`}),`), including cross-realm instances (from `,c.jsx(n.code,{children:`iframe`}),`, Web Workers, or separate `,c.jsx(n.code,{children:`node:vm`}),` contexts).`]}),`
`,c.jsxs(n.p,{children:[`The function combines `,c.jsx(n.code,{children:`value instanceof RegExp`}),` with prototype tag verification `,c.jsx(n.code,{children:`Object.prototype.toString.call(value) === '[object RegExp]'`}),`. This guarantees accurate type narrowing across isolated execution environments (such as Figma plugin UIs or modular micro-frontends), where `,c.jsx(n.code,{children:`instanceof`}),` evaluates to `,c.jsx(n.code,{children:`false`}),` due to different global prototypes.`]}),`
`,c.jsxs(n.p,{children:[`An object with an explicit `,c.jsx(n.code,{children:`Symbol.toStringTag: "RegExp"`}),` also passes the string-tag check.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — The input value of any type to check.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`value is RegExp`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`value`}),` is a regular expression, otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(n.code,{children:`value`}),` to `,c.jsx(n.code,{children:`RegExp`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRegExp } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};