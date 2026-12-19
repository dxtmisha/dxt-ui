import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getSearchExp - Build a RegExp matching all search words`}),`
`,c.jsx(n.h1,{id:`getsearchexp`,children:c.jsx(n.code,{children:`getSearchExp`})}),`
`,c.jsxs(n.p,{children:[`A utility that builds a case-insensitive regular expression `,c.jsx(n.code,{children:`RegExp`}),` matching strings that contain `,c.jsx(n.strong,{children:`all`}),` words from the search query (in any order).`]}),`
`,c.jsxs(n.p,{children:[`Each word in the search query is split by whitespace, deduplicated, escaped against special regex metacharacters, and wrapped in a positive lookahead assertion `,c.jsx(n.code,{children:`(?=.*?word)`}),`. This makes it ideal for live data filtering, search bars, and multi-field table lookups.`]}),`
`,c.jsx(n.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Order-Independent "AND" Search`}),`: Matches text containing every query token regardless of the sequence in which words appear (e.g., query `,c.jsx(n.code,{children:`"red car"`}),` matches both `,c.jsx(n.code,{children:`"red fast car"`}),` and `,c.jsx(n.code,{children:`"car is red"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Substring Matching`}),`: Looks for each word as a substring anywhere within tokens (e.g., `,c.jsx(n.code,{children:`"cat dog"`}),` matches `,c.jsx(n.code,{children:`"caterpillar hotdog"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Multiline & Case-Insensitive Matching (`,c.jsx(n.code,{children:`is`}),` flags)`]}),`: Configures the `,c.jsx(n.code,{children:`i`}),` (ignore case) and `,c.jsx(n.code,{children:`s`}),` (dotAll, allowing `,c.jsx(n.code,{children:`.`}),` to match newlines) flags, ensuring matches span across multiline paragraphs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Word Deduplication`}),`: Automatically deduplicates identical words in the query using `,c.jsx(n.code,{children:`Set`}),` to prevent redundant lookahead groups.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Metacharacter Escaping`}),`: Safely escapes special regex symbols via `,c.jsx(n.code,{children:`escapeExp`}),` (`,c.jsx(n.code,{children:`.`}),`, `,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`?`}),`, `,c.jsx(n.code,{children:`$`}),`, `,c.jsx(n.code,{children:`^`}),`, `,c.jsx(n.code,{children:`[`}),`, `,c.jsx(n.code,{children:`]`}),`, `,c.jsx(n.code,{children:`(`}),`, `,c.jsx(n.code,{children:`)`}),`, `,c.jsx(n.code,{children:`|`}),`, `,c.jsx(n.code,{children:`\\`}),`, `,c.jsx(n.code,{children:`/`}),`), preventing ReDoS attacks and regex syntax errors from user input.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Deterministic Safe Fallback `,c.jsx(n.code,{children:`/^/`})]}),`: If the query is empty, whitespace-only, not a string, or exceeds the length limit, it returns `,c.jsx(n.code,{children:`/^/`}),` (matching the start of any string). This allows list filters to return all items when the search input is cleared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isomorphic & SSR Safe`}),`: Pure functional implementation with zero dependencies on browser globals.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The length limit applies to the original query including outer whitespace; `,c.jsx(n.code,{children:`trim()`}),` is used during tokenization. `,c.jsx(n.code,{children:`Set`}),` deduplication compares exact token spelling, while the `,c.jsx(n.code,{children:`i`}),` flag handles case-insensitive matching. The matcher checks whether all words are present rather than extracting matched text.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: unknown`}),` — (Optional) A search string consisting of one or more space-separated words, or any query value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — (Optional) The maximum allowed length of the search string. Defaults to `,c.jsx(n.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — A regular expression with the `,c.jsx(n.code,{children:`is`}),` flags. If `,c.jsx(n.code,{children:`search`}),` is empty, not a string, or exceeds `,c.jsx(n.code,{children:`limit`}),`, it returns `,c.jsx(n.code,{children:`/^/`}),` (matching any string).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getSearchExp } from '@dxtmisha/functional-basic'

// 1. Basic multi-word "AND" search (order-independent)
const regex = getSearchExp('foo bar')

console.log(regex.test('foo bar baz'))  // true  — contains both words
console.log(regex.test('bar foo'))      // true  — order doesn't matter
console.log(regex.test('foo only'))     // false — word "bar" is missing

// 2. Multiline matching with dotAll (s flag)
const multilineRegex = getSearchExp('title description')
const targetText = 'Title: Product Card\\nDescription: Excellent quality'
console.log(multilineRegex.test(targetText)) // true

// 3. Special regex characters are escaped automatically
const priceRegex = getSearchExp('price $10.00')
console.log(priceRegex.test('The price $10.00 is final')) // true
console.log(priceRegex.test('The price X10Y00 is final')) // false

// 4. Word deduplication in search query
const deduplicatedRegex = getSearchExp('apple apple apple')
console.log(deduplicatedRegex.source) // '^(?=.*?apple)'

// 5. Safe handling of empty queries, non-strings, and limits
getSearchExp('').source             // '^' (matches all items)
getSearchExp('   ').source          // '^'
getSearchExp(null).source           // '^'
getSearchExp(undefined).source      // '^'
getSearchExp('long text', 4).source // '^' (exceeds limit 4)

// 6. Practical example: filtering an array of items
const searchInput = 'developer senior'
const searchPattern = getSearchExp(searchInput)

const employees = [
  { name: 'Alice Smith', position: 'Senior Frontend Developer' },
  { name: 'Bob Jones', position: 'Junior Developer' },
  { name: 'Charlie Brown', position: 'Senior Product Manager' }
]

const matchedEmployees = employees.filter(employee =>
  searchPattern.test(\`\${employee.name} \${employee.position}\`)
)
// Result: [ { name: 'Alice Smith', position: 'Senior Frontend Developer' } ]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};