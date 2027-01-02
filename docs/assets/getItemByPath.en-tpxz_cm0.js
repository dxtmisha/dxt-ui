import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getItemByPath - Access deeply nested properties`}),`
`,c.jsx(t.h1,{id:`getitembypath`,children:c.jsx(t.code,{children:`getItemByPath`})}),`
`,c.jsxs(t.p,{children:[`A utility that safely retrieves a value from a deeply nested object using a path string with dot (`,c.jsx(t.code,{children:`.`}),`) separated keys. If the property or any intermediate segment is not found, the function gracefully returns `,c.jsx(t.code,{children:`undefined`}),` (preventing `,c.jsx(t.em,{children:`Cannot read properties of undefined`}),` errors).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Note:`}),` The function allows specifying a generic return type `,c.jsx(t.code,{children:`R`}),` (which defaults to `,c.jsx(t.code,{children:`string`}),`). It supports accessing array items by using a stringified index in the path (e.g., `,c.jsx(t.code,{children:`"list.0.name"`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: T | null | undefined`}),` — The target object (`,c.jsx(t.code,{children:`T extends Record<string, unknown>`}),`) to inspect.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — The dot-separated property path (e.g., `,c.jsx(t.code,{children:`"user.address.city"`}),` or `,c.jsx(t.code,{children:`"list.1.id"`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`R | undefined`}),` — The value of the requested property (of type `,c.jsx(t.code,{children:`R`}),`), or `,c.jsx(t.code,{children:`undefined`}),` if any segment in the path is missing.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getItemByPath } from '@dxtmisha/functional-basic'

const data = {
  profile: {
    details: {
      bio: 'UI Developer'
    }
  },
  roles: ['admin', 'manager']
}

// Successful retrieval
console.log(getItemByPath(data, 'profile.details.bio')) // 'UI Developer'

// Accessing an array via a string index
console.log(getItemByPath(data, 'roles.0')) // 'admin'

// Safely failing on nonexistent paths
console.log(getItemByPath(data, 'profile.missing.key')) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};