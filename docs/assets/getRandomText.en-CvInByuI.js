import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/getRandomText - Generate random text`}),`
`,c.jsx(t.h1,{id:`getrandomtext`,children:c.jsx(t.code,{children:`getRandomText`})}),`
`,c.jsx(t.p,{children:`Generates a string consisting of a random number of "words". A word is defined as a sequence of identical symbols of a specific length. This function is useful for populating UI layouts with placeholder text that mimics the structure of real text without carrying any meaning or language constraints.`}),`
`,c.jsxs(t.p,{children:[`It relies on the `,c.jsx(t.code,{children:`random`}),` (for choosing random numbers) and `,c.jsx(t.code,{children:`strFill`}),` (for repeating the symbol) utility functions.`]}),`
`,c.jsxs(t.p,{children:[`Each word repeats the string representation of `,c.jsx(t.code,{children:`symbol`}),`; the length bounds specify repetition counts. For a multi-character value such as `,c.jsx(t.code,{children:`'ab'`}),`, three repetitions produce `,c.jsx(t.code,{children:`'ababab'`}),`. A null symbol produces empty words, which still retain separator spaces. An undefined symbol uses the default `,c.jsx(t.code,{children:`'#'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number`}),` — (Optional) Minimum number of words in the resulting string. Defaults to `,c.jsx(t.code,{children:`1`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number`}),` — (Optional) Maximum number of words in the resulting string. Defaults to `,c.jsx(t.code,{children:`10`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`symbol?: unknown`}),` — (Optional) The value repeated within each word, converted by `,c.jsx(t.code,{children:`strFill`}),`. Defaults to `,c.jsx(t.code,{children:`'#'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lengthMin?: number`}),` — (Optional) Minimum repetitions per word. Defaults to `,c.jsx(t.code,{children:`2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lengthMax?: number`}),` — (Optional) Maximum repetitions per word. Defaults to `,c.jsx(t.code,{children:`12`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — A string of space-separated generated words.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getRandomText } from '@dxtmisha/functional-basic'

// Generate between 2 and 5 words made of '#' symbols
// Length of each word ranges from 2 to 12 chars
console.log(getRandomText(2, 5)) // '#### ## #######'

// Exact number of words (3) with a specific symbol ('*')
// Word lengths are strictly 5 chars
console.log(getRandomText(3, 3, '*', 5, 5)) // '***** ***** *****'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};