import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/toString - Conversion of a value to a string`}),`
`,l.jsx(n.h1,{id:`tostring`,children:l.jsx(n.code,{children:`toString`})}),`
`,l.jsxs(n.p,{children:[`A utility for converting any value to a string safely. Returns an empty string `,l.jsx(n.code,{children:`''`}),` if the value is `,l.jsx(n.code,{children:`null`}),` or `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`,l.jsxs(n.p,{children:[`Unlike naive string conversions (such as `,l.jsx(n.code,{children:`value || ''`}),` or template literals `,l.jsx(n.code,{children:"${value}"}),`):`]}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[`Falsy values like `,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`-0`}),`, `,l.jsx(n.code,{children:`false`}),`, and `,l.jsx(n.code,{children:`0n`}),` are correctly preserved and converted to `,l.jsx(n.code,{children:`'0'`}),`, `,l.jsx(n.code,{children:`'false'`}),`, etc., rather than being collapsed to an empty string.`]}),`
`,l.jsxs(n.li,{children:[`Symbols (`,l.jsx(n.code,{children:`Symbol(...)`}),`) are safely converted to `,l.jsx(n.code,{children:`'Symbol(...)'`}),` without throwing a `,l.jsx(n.code,{children:`TypeError`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`null`}),` and `,l.jsx(n.code,{children:`undefined`}),` safely return `,l.jsx(n.code,{children:`''`}),` without throwing exceptions.`]}),`
`,l.jsxs(n.li,{children:[`Objects with custom `,l.jsx(n.code,{children:`toString()`}),` or `,l.jsx(n.code,{children:`Symbol.toPrimitive`}),` methods are properly resolved.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: T`}),` — The value for conversion.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`string`}),` — The string representation of the value, or an empty string for `,l.jsx(n.code,{children:`null`}),` / `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toString } from '@dxtmisha/functional-basic'

// Basic strings and primitives
toString('Hello')                      // 'Hello'
toString(123)                          // '123'
toString(true)                         // 'true'

// Safe preservation of falsy values (not lost to empty string)
toString(0)                            // '0'
toString(-0)                           // '0'
toString(false)                        // 'false'
toString(0n)                           // '0'

// Nullish values
toString(null)                         // ''
toString(undefined)                    // ''

// Symbols (does not throw TypeError)
toString(Symbol('id'))                 // 'Symbol(id)'

// Arrays and objects
toString([1, 2, 3])                    // '1,2,3'
toString([])                           // ''
toString({ a: 1 })                     // '[object Object]'
toString({ toString: () => 'custom' }) // 'custom'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};