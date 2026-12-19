import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/capitalize - Capitalizing the first letter of a string`}),`
`,l.jsx(n.h1,{id:`capitalize`,children:l.jsx(n.code,{children:`capitalize`})}),`
`,l.jsx(n.p,{children:`Transforms the first character of a given string to uppercase while leaving the remainder of the string unchanged. Fully isomorphic, locale-sensitive, and Unicode astral-plane resilient.`}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Astral Plane & Emoji Resilience`}),` — Accurately handles characters beyond the Basic Multilingual Plane (BMP, code points > `,l.jsx(n.code,{children:`0xFFFF`}),`, such as SMP alphabets, emojis, and surrogate pairs) without slicing high and low surrogates or producing corrupt Unicode sequences.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Locale-Aware Capitalization`}),` — Seamlessly respects language-specific casing rules (such as Turkish/Azerbaijani dotted `,l.jsx(n.code,{children:`'i'`}),` converting to `,l.jsx(n.code,{children:`'İ'`}),` instead of `,l.jsx(n.code,{children:`'I'`}),`) through either an explicit BCP 47 language tag (e.g., `,l.jsx(n.code,{children:`'tr-TR'`}),`) or the ambient global application locale retrieved dynamically via `,l.jsx(n.code,{children:`Geo.getLocation()`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Compile-Time Literal Type Preservation`}),` — Injects TypeScript's native `,l.jsx(n.code,{children:`Capitalize<T>`}),` utility type for string literals (`,l.jsx(n.code,{children:`'user'`}),` -> `,l.jsx(n.code,{children:`'User'`}),`), enabling robust compile-time autocomplete and type safety for event names, CSS classes, and object property keys.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Permissive & Crash-Proof Input Coercion`}),` — Employs `,l.jsx(n.code,{children:`toString()`}),` to safely handle non-string primitives, numbers (`,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`-42`}),`), booleans (`,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`true`}),`), `,l.jsx(n.code,{children:`null`}),`, and `,l.jsx(n.code,{children:`undefined`}),` without throwing runtime exceptions.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Deterministic, Pure & SSR-Safe`}),` — A pure, side-effect-free function with zero DOM dependencies and no mutable module state, executing with $O(n)$ time and result space for a string of length $n$ across Node.js, Nitro, Bun, and browser runtimes.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: T`}),` — The input string or value to capitalize. If omitted or nullish, an empty string is returned.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`locale: boolean | string = false`}),` — When set to `,l.jsx(n.code,{children:`true`}),`, uses the current global ambient locale from `,l.jsx(n.code,{children:`Geo.getLocation()`}),`; when a string is provided, uses it as an explicit BCP 47 locale tag (e.g., `,l.jsx(n.code,{children:`'tr-TR'`}),`).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`T extends string ? Capitalize<T> : string`}),` — The capitalized string.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { capitalize, Geo } from '@dxtmisha/functional-basic'

// 1. Basic capitalization
console.log(capitalize('hello'))     // 'Hello'
console.log(capitalize('helloWorld')) // 'HelloWorld' (preserves casing of the remainder)
console.log(capitalize('A'))          // 'A'
console.log(capitalize(''))           // ''

// 2. Locale-aware capitalization (Turkish dotted 'i')
console.log(capitalize('istanbul', false))     // 'Istanbul'
console.log(capitalize('istanbul', 'tr-TR'))   // 'İstanbul'

// Using global ambient Geo locale
Geo.set('tr-TR')
console.log(capitalize('i', true))             // 'İ'

// 3. Astral plane Unicode characters & surrogate pairs (> 0xFFFF)
console.log(capitalize('𐐨abc'))                // '𐐀abc' (Deseret small 'ee' -> capital 'ee')
console.log(capitalize('🚀rocket'))             // '🚀rocket' (emoji preserved intact)

// 4. Safe coercion of non-string values
console.log(capitalize(0))                     // '0'
console.log(capitalize(false))                 // 'False'
console.log(capitalize(null))                  // ''
console.log(capitalize(undefined))             // ''

// 5. TypeScript compile-time literal inference
const status = capitalize('active' as const)
// Type of status is strictly 'Active'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};