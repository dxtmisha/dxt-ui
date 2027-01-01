import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getSeparatingSearchExp - Build a RegExp for space-separated word search`}),`
`,c.jsx(t.h1,{id:`getseparatingsearchexp`,children:c.jsx(t.code,{children:`getSeparatingSearchExp`})}),`
`,c.jsxs(t.p,{children:[`A utility that builds a case-insensitive global `,c.jsx(t.code,{children:`RegExp`}),` for searching strings containing `,c.jsx(t.strong,{children:`any`}),` of the words from the search query (separated by whitespace), or clones a provided `,c.jsx(t.code,{children:`RegExp`}),` preserving its pattern and flags.`]}),`
`,c.jsxs(t.p,{children:[`Unique words are split by whitespace, sorted by length in descending order, escaped against regex metacharacters, and joined with the alternation operator `,c.jsx(t.code,{children:`|`}),` inside a capturing group `,c.jsx(t.code,{children:`(...)`}),`. This is essential for search filtering, tokenization, and highlight matching.`]}),`
`,c.jsx(t.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Word Disjunction Search (OR Logic)`}),`: Splits queries by any whitespace characters (`,c.jsx(t.code,{children:`/\\s+/`}),`) and joins words with `,c.jsx(t.code,{children:`|`}),` inside a capturing group `,c.jsx(t.code,{children:`(word1|word2)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prefix Shadowing Protection`}),`: Automatically sorts words by length descending so longer compound words take precedence over prefixes in the regular expression (`,c.jsx(t.code,{children:`caterpillar`}),` matches completely rather than being truncated to `,c.jsx(t.code,{children:`cat`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Case-Insensitive Deduplication`}),`: Removes duplicate words case-insensitively before generating alternation branches, keeping the regex compact (e.g., `,c.jsx(t.code,{children:`apple Apple APPLE`}),` becomes a single `,c.jsx(t.code,{children:`(apple)`}),` token with the `,c.jsx(t.code,{children:`ig`}),` flags).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Comprehensive Metacharacter Escaping`}),`: Automatically escapes all regex metacharacters via `,c.jsx(t.code,{children:`escapeExp`}),` (`,c.jsx(t.code,{children:`.`}),`, `,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`+`}),`, `,c.jsx(t.code,{children:`?`}),`, `,c.jsx(t.code,{children:`$`}),`, `,c.jsx(t.code,{children:`[`}),`, `,c.jsx(t.code,{children:`]`}),`, `,c.jsx(t.code,{children:`(`}),`, `,c.jsx(t.code,{children:`)`}),`, `,c.jsx(t.code,{children:`|`}),`, etc.), preventing syntax errors and ReDoS vulnerabilities from untrusted user input.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe RegExp Cloning`}),`: When an existing `,c.jsx(t.code,{children:`RegExp`}),` instance is passed, it creates a fresh clone with `,c.jsx(t.code,{children:`lastIndex = 0`}),`, eliminating cross-call state contamination and race conditions.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Deterministic Safe Fallback `,c.jsx(t.code,{children:`/(?!)/`})]}),`: For empty queries, whitespace-only strings, exceeded length limits, or empty regular expressions (`,c.jsx(t.code,{children:`/(?:)/`}),` or `,c.jsx(t.code,{children:`new RegExp('')`}),`), it returns the negative lookahead pattern `,c.jsx(t.code,{children:`/(?!)/`}),`, which is guaranteed never to match anything and prevents infinite loops.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isomorphic & SSR Safe`}),`: Pure function with zero dependencies on browser globals (`,c.jsx(t.code,{children:`window`}),` or `,c.jsx(t.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The limit is checked after trimming outer whitespace. String queries are lowercased; words of equal length keep their input order. An existing `,c.jsx(t.code,{children:`RegExp`}),` is cloned without changing its pattern and is not subject to the string-query length limit.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: unknown`}),` — A search string consisting of one or more space-separated words, a `,c.jsx(t.code,{children:`RegExp`}),` object, or an arbitrary query value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — (Optional) The maximum allowed length of the search string (ignored if a `,c.jsx(t.code,{children:`RegExp`}),` is passed). Defaults to `,c.jsx(t.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — A regular expression with flags `,c.jsx(t.code,{children:`ig`}),` (case-insensitive, global) for string queries, or a cloned `,c.jsx(t.code,{children:`RegExp`}),` if a `,c.jsx(t.code,{children:`RegExp`}),` was passed. If the search string is empty, `,c.jsx(t.code,{children:`limit <= 0`}),`, exceeds `,c.jsx(t.code,{children:`limit`}),`, or an empty `,c.jsx(t.code,{children:`RegExp`}),` (`,c.jsx(t.code,{children:`/(?:)/`}),` or `,c.jsx(t.code,{children:`new RegExp('')`}),`) is passed, it returns `,c.jsx(t.code,{children:`/(?!)/`}),` (a regex that never matches anything).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getSeparatingSearchExp } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};