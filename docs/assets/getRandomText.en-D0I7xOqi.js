import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/getRandomText - Generate random text`}),`
`,c.jsx(n.h1,{id:`getrandomtext`,children:c.jsx(n.code,{children:`getRandomText`})}),`
`,c.jsx(n.p,{children:`Generates a string consisting of a random number of "words". A word is defined as a sequence of identical symbols of a specific length. This function is useful for populating UI layouts with placeholder text that mimics the structure of real text without carrying any meaning or language constraints.`}),`
`,c.jsxs(n.p,{children:[`It relies on the `,c.jsx(n.code,{children:`random`}),` (for choosing random numbers) and `,c.jsx(n.code,{children:`strFill`}),` (for repeating the symbol) utility functions.`]}),`
`,c.jsxs(n.p,{children:[`Each word repeats the string representation of `,c.jsx(n.code,{children:`symbol`}),`; the length bounds specify repetition counts. For a multi-character value such as `,c.jsx(n.code,{children:`'ab'`}),`, three repetitions produce `,c.jsx(n.code,{children:`'ababab'`}),`. A null symbol produces empty words, which still retain separator spaces. An undefined symbol uses the default `,c.jsx(n.code,{children:`'#'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number`}),` — (Optional) Minimum number of words in the resulting string. Defaults to `,c.jsx(n.code,{children:`1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: number`}),` — (Optional) Maximum number of words in the resulting string. Defaults to `,c.jsx(n.code,{children:`10`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`symbol?: unknown`}),` — (Optional) The value repeated within each word, converted by `,c.jsx(n.code,{children:`strFill`}),`. Defaults to `,c.jsx(n.code,{children:`'#'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lengthMin?: number`}),` — (Optional) Minimum repetitions per word. Defaults to `,c.jsx(n.code,{children:`2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lengthMax?: number`}),` — (Optional) Maximum repetitions per word. Defaults to `,c.jsx(n.code,{children:`12`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — A string of space-separated generated words.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getRandomText } from '@dxtmisha/functional-basic'

// Generate between 2 and 5 words made of '#' symbols
// Length of each word ranges from 2 to 12 chars
console.log(getRandomText(2, 5)) // '#### ## #######'

// Exact number of words (3) with a specific symbol ('*')
// Word lengths are strictly 5 chars
console.log(getRandomText(3, 3, '*', 5, 5)) // '***** ***** *****'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};