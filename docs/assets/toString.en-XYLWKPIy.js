import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/toString - Conversion of a value to a string`}),`
`,l.jsx(t.h1,{id:`tostring`,children:l.jsx(t.code,{children:`toString`})}),`
`,l.jsxs(t.p,{children:[`A utility for converting any value to a string safely. Returns an empty string `,l.jsx(t.code,{children:`''`}),` if the value is `,l.jsx(t.code,{children:`null`}),` or `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`,l.jsxs(t.p,{children:[`Unlike naive string conversions (such as `,l.jsx(t.code,{children:`value || ''`}),` or template literals `,l.jsx(t.code,{children:"${value}"}),`):`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`Falsy values like `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`-0`}),`, `,l.jsx(t.code,{children:`false`}),`, and `,l.jsx(t.code,{children:`0n`}),` are correctly preserved and converted to `,l.jsx(t.code,{children:`'0'`}),`, `,l.jsx(t.code,{children:`'false'`}),`, etc., rather than being collapsed to an empty string.`]}),`
`,l.jsxs(t.li,{children:[`Symbols (`,l.jsx(t.code,{children:`Symbol(...)`}),`) are safely converted to `,l.jsx(t.code,{children:`'Symbol(...)'`}),` without throwing a `,l.jsx(t.code,{children:`TypeError`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`null`}),` and `,l.jsx(t.code,{children:`undefined`}),` safely return `,l.jsx(t.code,{children:`''`}),` without throwing exceptions.`]}),`
`,l.jsxs(t.li,{children:[`Objects with custom `,l.jsx(t.code,{children:`toString()`}),` or `,l.jsx(t.code,{children:`Symbol.toPrimitive`}),` methods are properly resolved.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: T`}),` — The value for conversion.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`string`}),` — The string representation of the value, or an empty string for `,l.jsx(t.code,{children:`null`}),` / `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};