import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/12. Regular Expressions`}),`
`,c.jsx(r.h1,{id:`regular-expressions`,children:`Regular Expressions`}),`
`,c.jsx(r.p,{children:`A set of utilities for simplifying work with regular expressions. Includes methods for safely escaping user input and generating complex patterns for "contains all words" or "contains any word" searches.`}),`
`,c.jsx(r.h2,{id:`escaping-and-creation`,children:`Escaping and Creation`}),`
`,c.jsx(r.p,{children:`Safely use strings inside regular expressions without the risk of syntax errors.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { escapeExp, getExp, isRegExp } from '@dxtmisha/functional-basic'

// 1. Escaping special characters (.*+?^\${}()|[\\]\\/-)
const safeText = escapeExp('price block ($)') // 'price block \\(\\$\\)'

// 2. Quick RegExp object creation with flags
const regex = getExp('search-term', 'ig') 

// 3. Regular expression verification (including cross-realm)
const isPattern = isRegExp(regex) // true
`})}),`
`,c.jsx(r.h2,{id:`search-patterns`,children:`Search Patterns`}),`
`,c.jsx(r.p,{children:`Specialized generators for implementing search and filtering functionality.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { 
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
`,c.jsx(r.h2,{id:`practical-example`,children:`Practical Example`}),`
`,c.jsx(r.p,{children:`Usage in data array filtering:`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`const search = 'John Developer'
const regex = getSearchExp(search)

const users = [
  { name: 'John Doe', job: 'Senior Developer' },
  { name: 'Peter Johnson', job: 'Designer' }
]

// Will find the first user, as their data contains both words
const filtered = users.filter(u => \`\${u.name} \${u.job}\`.match(regex))
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};