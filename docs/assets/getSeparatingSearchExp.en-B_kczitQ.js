import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getSeparatingSearchExp - Build a RegExp for space-separated word search`}),`
`,c.jsx(n.h1,{id:`getseparatingsearchexp`,children:c.jsx(n.code,{children:`getSeparatingSearchExp`})}),`
`,c.jsxs(n.p,{children:[`A utility that builds a case-insensitive global `,c.jsx(n.code,{children:`RegExp`}),` for searching strings containing `,c.jsx(n.strong,{children:`any`}),` of the words from the search query (separated by whitespace), or clones a provided `,c.jsx(n.code,{children:`RegExp`}),` preserving its pattern and flags.`]}),`
`,c.jsxs(n.p,{children:[`Unique words are split by whitespace, sorted by length in descending order, escaped against regex metacharacters, and joined with the alternation operator `,c.jsx(n.code,{children:`|`}),` inside a capturing group `,c.jsx(n.code,{children:`(...)`}),`. This is essential for search filtering, tokenization, and highlight matching.`]}),`
`,c.jsx(n.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Word Disjunction Search (OR Logic)`}),`: Splits queries by any whitespace characters (`,c.jsx(n.code,{children:`/\\s+/`}),`) and joins words with `,c.jsx(n.code,{children:`|`}),` inside a capturing group `,c.jsx(n.code,{children:`(word1|word2)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefix Shadowing Protection`}),`: Automatically sorts words by length descending so longer compound words take precedence over prefixes in the regular expression (`,c.jsx(n.code,{children:`caterpillar`}),` matches completely rather than being truncated to `,c.jsx(n.code,{children:`cat`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Case-Insensitive Deduplication`}),`: Removes duplicate words case-insensitively before generating alternation branches, keeping the regex compact (e.g., `,c.jsx(n.code,{children:`apple Apple APPLE`}),` becomes a single `,c.jsx(n.code,{children:`(apple)`}),` token with the `,c.jsx(n.code,{children:`ig`}),` flags).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Comprehensive Metacharacter Escaping`}),`: Automatically escapes all regex metacharacters via `,c.jsx(n.code,{children:`escapeExp`}),` (`,c.jsx(n.code,{children:`.`}),`, `,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`?`}),`, `,c.jsx(n.code,{children:`$`}),`, `,c.jsx(n.code,{children:`[`}),`, `,c.jsx(n.code,{children:`]`}),`, `,c.jsx(n.code,{children:`(`}),`, `,c.jsx(n.code,{children:`)`}),`, `,c.jsx(n.code,{children:`|`}),`, etc.), preventing syntax errors and ReDoS vulnerabilities from untrusted user input.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe RegExp Cloning`}),`: When an existing `,c.jsx(n.code,{children:`RegExp`}),` instance is passed, it creates a fresh clone with `,c.jsx(n.code,{children:`lastIndex = 0`}),`, eliminating cross-call state contamination and race conditions.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Deterministic Safe Fallback `,c.jsx(n.code,{children:`/(?!)/`})]}),`: For empty queries, whitespace-only strings, exceeded length limits, or empty regular expressions (`,c.jsx(n.code,{children:`/(?:)/`}),` or `,c.jsx(n.code,{children:`new RegExp('')`}),`), it returns the negative lookahead pattern `,c.jsx(n.code,{children:`/(?!)/`}),`, which is guaranteed never to match anything and prevents infinite loops.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isomorphic & SSR Safe`}),`: Pure function with zero dependencies on browser globals (`,c.jsx(n.code,{children:`window`}),` or `,c.jsx(n.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The limit is checked after trimming outer whitespace. String queries are lowercased; words of equal length keep their input order. An existing `,c.jsx(n.code,{children:`RegExp`}),` is cloned without changing its pattern and is not subject to the string-query length limit.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: unknown`}),` — A search string consisting of one or more space-separated words, a `,c.jsx(n.code,{children:`RegExp`}),` object, or an arbitrary query value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — (Optional) The maximum allowed length of the search string (ignored if a `,c.jsx(n.code,{children:`RegExp`}),` is passed). Defaults to `,c.jsx(n.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — A regular expression with flags `,c.jsx(n.code,{children:`ig`}),` (case-insensitive, global) for string queries, or a cloned `,c.jsx(n.code,{children:`RegExp`}),` if a `,c.jsx(n.code,{children:`RegExp`}),` was passed. If the search string is empty, `,c.jsx(n.code,{children:`limit <= 0`}),`, exceeds `,c.jsx(n.code,{children:`limit`}),`, or an empty `,c.jsx(n.code,{children:`RegExp`}),` (`,c.jsx(n.code,{children:`/(?:)/`}),` or `,c.jsx(n.code,{children:`new RegExp('')`}),`) is passed, it returns `,c.jsx(n.code,{children:`/(?!)/`}),` (a regex that never matches anything).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getSeparatingSearchExp } from '@dxtmisha/functional-basic'

// 1. Standard multi-word search (OR logic)
const searchExpression = getSeparatingSearchExp('apple banana')

console.log('an apple and banana'.match(searchExpression)) 
// ['apple', 'banana']

// 2. Prefix shadowing prevention (sorted by descending length)
// 'caterpillar' is evaluated before 'cat'
const prefixExpression = getSeparatingSearchExp('cat caterpillar')
const matchedWord = 'caterpillar'.match(prefixExpression)?.[0]
console.log(matchedWord) // 'caterpillar'

// 3. Automatic metacharacter escaping
const symbolsExpression = getSeparatingSearchExp('C++ $10 .')
console.log(symbolsExpression.test('Code in C++')) // true
console.log(symbolsExpression.test('Total: $10'))  // true

// 4. Cloning existing RegExp with lastIndex isolation
const originalRegExp = /match/g
originalRegExp.lastIndex = 3

const clonedExpression = getSeparatingSearchExp(originalRegExp)
console.log(clonedExpression.lastIndex) // 0
console.log(originalRegExp.lastIndex)   // 3 (original remains unchanged)

// 5. Safe handling of empty strings and limits
getSeparatingSearchExp('').toString()      // '/(?!)/' (never matches)
getSeparatingSearchExp('   ').toString()   // '/(?!)/'
getSeparatingSearchExp('text', 0)          // '/(?!)/'

// 6. Text highlighting and tokenization
const highlightExpression = getSeparatingSearchExp('vue vite')
const sourceText = 'Awesome vue and vite setup'

const highlightedHtml = sourceText.replace(
  highlightExpression,
  matchedText => \`<mark>\${matchedText}</mark>\`
)
// 'Awesome <mark>vue</mark> and <mark>vite</mark> setup'

const tokens = sourceText.split(highlightExpression)
// ['Awesome ', 'vue', ' and ', 'vite', ' setup']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};