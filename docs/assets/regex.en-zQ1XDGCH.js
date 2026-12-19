import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/12. Regular Expressions`}),`
`,c.jsx(n.h1,{id:`regular-expressions`,children:`Regular Expressions`}),`
`,c.jsx(n.p,{children:`A set of utilities for simplifying work with regular expressions. Includes methods for safely escaping user input and generating complex patterns for "contains all words" or "contains any word" searches.`}),`
`,c.jsx(n.h2,{id:`escaping-and-creation`,children:`Escaping and Creation`}),`
`,c.jsx(n.p,{children:`Safely use strings inside regular expressions without the risk of syntax errors.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { escapeExp, getExp, isRegExp } from '@dxtmisha/functional-basic'

// 1. Escaping special characters (.*+?^\${}()|[\\]\\/-)
const safeText = escapeExp('price block ($)') // 'price block \\(\\$\\)'

// 2. Quick RegExp object creation with flags
const regex = getExp('search-term', 'ig') 

// 3. Regular expression verification (including cross-realm)
const isPattern = isRegExp(regex) // true
`})}),`
`,c.jsx(n.h2,{id:`search-patterns`,children:`Search Patterns`}),`
`,c.jsx(n.p,{children:`Specialized generators for implementing search and filtering functionality.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { 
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
`,c.jsx(n.h2,{id:`practical-example`,children:`Practical Example`}),`
`,c.jsx(n.p,{children:`Usage in data array filtering:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const search = 'John Developer'
const regex = getSearchExp(search)

const users = [
  { name: 'John Doe', job: 'Senior Developer' },
  { name: 'Peter Johnson', job: 'Designer' }
]

// Will find the first user, as their data contains both words
const filtered = users.filter(u => \`\${u.name} \${u.job}\`.match(regex))
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};