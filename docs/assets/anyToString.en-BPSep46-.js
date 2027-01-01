import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/anyToString - Conversion of a value to a string`}),`
`,l.jsx(t.h1,{id:`anytostring`,children:l.jsx(t.code,{children:`anyToString`})}),`
`,l.jsx(t.p,{children:`A utility for safely converting any input value into a string according to deterministic conversion rules.`}),`
`,l.jsx(t.h3,{id:`key-features`,children:`Key Features:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Safe & Resilient`}),`: Never throws runtime errors on `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, circular object references, symbols, or BigInt values.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Configurable Boolean Serialization`}),`: Converts `,l.jsx(t.code,{children:`true`}),` to `,l.jsx(t.code,{children:`'1'`}),` and `,l.jsx(t.code,{children:`false`}),` to `,l.jsx(t.code,{children:`'0'`}),` by default for form attributes and query parameters, or returns `,l.jsx(t.code,{children:`'true'`}),` and `,l.jsx(t.code,{children:`'false'`}),` when `,l.jsx(t.code,{children:`isBooleanString: true`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Configurable Array Serialization`}),`: Joins flat primitive arrays with commas by default, or serializes as JSON when objects are present or when `,l.jsx(t.code,{children:`isArrayString`}),` is disabled.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Circular Reference Protection`}),`: Gracefully falls back to `,l.jsx(t.code,{children:`String()`}),` or `,l.jsx(t.code,{children:`Object.prototype.toString`}),` if `,l.jsx(t.code,{children:`JSON.stringify`}),` fails due to circular references.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Isomorphic & SSR Safe`}),`: Pure functional implementation without dependencies on browser globals or DOM APIs.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: V`}),` — (Optional) The value for conversion.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`options: AnyToStringOptions = {}`}),` — (Optional) Configuration options:`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isArrayString?: boolean`}),` — If `,l.jsx(t.code,{children:`true`}),`, flat arrays without objects are joined with commas; if `,l.jsx(t.code,{children:`false`}),`, serialized as a JSON string (default: `,l.jsx(t.code,{children:`true`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isBooleanString?: boolean`}),` — If `,l.jsx(t.code,{children:`true`}),`, boolean values return `,l.jsx(t.code,{children:`'true'`}),` or `,l.jsx(t.code,{children:`'false'`}),`; if `,l.jsx(t.code,{children:`false`}),`, return `,l.jsx(t.code,{children:`'1'`}),` or `,l.jsx(t.code,{children:`'0'`}),` (default: `,l.jsx(t.code,{children:`false`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`trim?: boolean`}),` — If `,l.jsx(t.code,{children:`true`}),`, the resulting string will be trimmed (applies to string values, default: `,l.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Conversion Rules:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Strings`}),`: Returned as is (trimmed if `,l.jsx(t.code,{children:`trim = true`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Nullish values`}),`: `,l.jsx(t.code,{children:`null`}),` and `,l.jsx(t.code,{children:`undefined`}),` return an empty string `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Arrays`}),`: If `,l.jsx(t.code,{children:`isArrayString = true`}),` and the array contains no objects, elements are joined with commas. Otherwise serialized as JSON.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Objects`}),`: Converted to JSON via `,l.jsx(t.code,{children:`JSON.stringify`}),`. In case of circular references or serialization errors, falls back to `,l.jsx(t.code,{children:`String()`}),` or `,l.jsx(t.code,{children:`Object.prototype.toString`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Booleans`}),`: By default (`,l.jsx(t.code,{children:`isBooleanString = false`}),`), `,l.jsx(t.code,{children:`true`}),` converts to `,l.jsx(t.code,{children:`'1'`}),` and `,l.jsx(t.code,{children:`false`}),` converts to `,l.jsx(t.code,{children:`'0'`}),`. If `,l.jsx(t.code,{children:`isBooleanString = true`}),`, returns `,l.jsx(t.code,{children:`'true'`}),` or `,l.jsx(t.code,{children:`'false'`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Other types`}),`: Numbers, BigInt, Symbol, functions, etc. are converted via `,l.jsx(t.code,{children:`.toString()`}),`.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`string`}),` — The string representation of the passed value.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};