import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/12. Regular Expressions`}),`
`,c.jsx(t.h1,{id:`regular-expressions`,children:`Regular Expressions`}),`
`,c.jsx(t.p,{children:`A set of utilities for simplifying work with regular expressions. Includes methods for safely escaping user input and generating complex patterns for "contains all words" or "contains any word" searches.`}),`
`,c.jsx(t.h2,{id:`escaping-and-creation`,children:`Escaping and Creation`}),`
`,c.jsx(t.p,{children:`Safely use strings inside regular expressions without the risk of syntax errors.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { escapeExp, getExp, isRegExp } from '@dxtmisha/functional-basic'

// 1. Escaping special characters (.*+?^\${}()|[\\]\\/-)
const safeText = escapeExp('price block ($)') // 'price block \\(\\$\\)'

// 2. Quick RegExp object creation with flags
const regex = getExp('search-term', 'ig') 

// 3. Regular expression verification (including cross-realm)
const isPattern = isRegExp(regex) // true
`})}),`
`,c.jsx(t.h2,{id:`search-patterns`,children:`Search Patterns`}),`
`,c.jsx(t.p,{children:`Specialized generators for implementing search and filtering functionality.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { 
  getSearchExp, 
  getSeparatingSearchExp, 
  getExactSearchExp 
} from '@dxtmisha/functional-basic'

// 1. "Contains all words" search (any order)
// Good for: "red car buy" -> matches "buy red car"
const searchAll = getSearchExp('red car')

// 2. "Contains any word" search (OR-based)
const searchAny = getSeparatingSearchExp('apple orange') // (apple|orange)

// 3. Exact phrase match (case-insensitive)
const exact = getExactSearchExp('React Router') // Matches 'React Router', but not 'React and Router'
`})}),`
`,c.jsx(t.h2,{id:`practical-example`,children:`Practical Example`}),`
`,c.jsx(t.p,{children:`Usage in data array filtering:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const search = 'John Developer'
const regex = getSearchExp(search)

const users = [
  { name: 'John Doe', job: 'Senior Developer' },
  { name: 'Peter Johnson', job: 'Designer' }
]

// Will find the first user, as their data contains both words
const filtered = users.filter(u => \`\${u.name} \${u.job}\`.match(regex))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};