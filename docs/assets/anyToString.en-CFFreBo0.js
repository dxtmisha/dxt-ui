import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/anyToString - Conversion of a value to a string`}),`
`,l.jsx(n.h1,{id:`anytostring`,children:l.jsx(n.code,{children:`anyToString`})}),`
`,l.jsx(n.p,{children:`A utility for safely converting any input value into a string according to deterministic conversion rules.`}),`
`,l.jsx(n.h3,{id:`key-features`,children:`Key Features:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Safe & Resilient`}),`: Never throws runtime errors on `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, circular object references, symbols, or BigInt values.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Configurable Boolean Serialization`}),`: Converts `,l.jsx(n.code,{children:`true`}),` to `,l.jsx(n.code,{children:`'1'`}),` and `,l.jsx(n.code,{children:`false`}),` to `,l.jsx(n.code,{children:`'0'`}),` by default for form attributes and query parameters, or returns `,l.jsx(n.code,{children:`'true'`}),` and `,l.jsx(n.code,{children:`'false'`}),` when `,l.jsx(n.code,{children:`isBooleanString: true`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Configurable Array Serialization`}),`: Joins flat primitive arrays with commas by default, or serializes as JSON when objects are present or when `,l.jsx(n.code,{children:`isArrayString`}),` is disabled.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Circular Reference Protection`}),`: Gracefully falls back to `,l.jsx(n.code,{children:`String()`}),` or `,l.jsx(n.code,{children:`Object.prototype.toString`}),` if `,l.jsx(n.code,{children:`JSON.stringify`}),` fails due to circular references.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Isomorphic & SSR Safe`}),`: Pure functional implementation without dependencies on browser globals or DOM APIs.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: V`}),` — (Optional) The value for conversion.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`options: AnyToStringOptions = {}`}),` — (Optional) Configuration options:`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isArrayString?: boolean`}),` — If `,l.jsx(n.code,{children:`true`}),`, flat arrays without objects are joined with commas; if `,l.jsx(n.code,{children:`false`}),`, serialized as a JSON string (default: `,l.jsx(n.code,{children:`true`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isBooleanString?: boolean`}),` — If `,l.jsx(n.code,{children:`true`}),`, boolean values return `,l.jsx(n.code,{children:`'true'`}),` or `,l.jsx(n.code,{children:`'false'`}),`; if `,l.jsx(n.code,{children:`false`}),`, return `,l.jsx(n.code,{children:`'1'`}),` or `,l.jsx(n.code,{children:`'0'`}),` (default: `,l.jsx(n.code,{children:`false`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`trim?: boolean`}),` — If `,l.jsx(n.code,{children:`true`}),`, the resulting string will be trimmed (applies to string values, default: `,l.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Conversion Rules:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Strings`}),`: Returned as is (trimmed if `,l.jsx(n.code,{children:`trim = true`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Nullish values`}),`: `,l.jsx(n.code,{children:`null`}),` and `,l.jsx(n.code,{children:`undefined`}),` return an empty string `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Arrays`}),`: If `,l.jsx(n.code,{children:`isArrayString = true`}),` and the array contains no objects, elements are joined with commas. Otherwise serialized as JSON.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Objects`}),`: Converted to JSON via `,l.jsx(n.code,{children:`JSON.stringify`}),`. In case of circular references or serialization errors, falls back to `,l.jsx(n.code,{children:`String()`}),` or `,l.jsx(n.code,{children:`Object.prototype.toString`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Booleans`}),`: By default (`,l.jsx(n.code,{children:`isBooleanString = false`}),`), `,l.jsx(n.code,{children:`true`}),` converts to `,l.jsx(n.code,{children:`'1'`}),` and `,l.jsx(n.code,{children:`false`}),` converts to `,l.jsx(n.code,{children:`'0'`}),`. If `,l.jsx(n.code,{children:`isBooleanString = true`}),`, returns `,l.jsx(n.code,{children:`'true'`}),` or `,l.jsx(n.code,{children:`'false'`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Other types`}),`: Numbers, BigInt, Symbol, functions, etc. are converted via `,l.jsx(n.code,{children:`.toString()`}),`.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`string`}),` — The string representation of the passed value.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { anyToString } from '@dxtmisha/functional-basic'

// 1. Strings & trimming
anyToString('  Hello  ')                          // 'Hello'
anyToString('  Hello  ', { trim: false })         // '  Hello  '
anyToString('')                                   // ''

// 2. Nullish & omitted values
anyToString(null)                                 // ''
anyToString(undefined)                            // ''
anyToString()                                     // ''

// 3. Booleans (1/0 default or true/false string)
anyToString(true)                                 // '1'
anyToString(false)                                // '0'
anyToString(true, { isBooleanString: true })      // 'true'
anyToString(false, { isBooleanString: true })     // 'false'

// 4. Arrays
anyToString([1, 2, 3])                            // '1,2,3'
anyToString([1, 2, 3], { isArrayString: false })  // '[1,2,3]'
anyToString([{ a: 1 }, 2])                        // '[{"a":1},2]'
anyToString([])                                   // ''

// 5. Objects & circular reference resilience
anyToString({ a: 1 })                             // '{"a":1}'

const circular: Record<string, unknown> = { id: 1 }
circular.self = circular
anyToString(circular)                             // '[object Object]'

// 6. Numbers, BigInt, and special types
anyToString(123)                                  // '123'
anyToString(0)                                    // '0'
anyToString(BigInt(42))                           // '42'
anyToString(Symbol('test'))                       // 'Symbol(test)'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};