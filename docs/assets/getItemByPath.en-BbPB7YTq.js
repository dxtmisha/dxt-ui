import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getItemByPath - Access deeply nested properties`}),`
`,c.jsx(n.h1,{id:`getitembypath`,children:c.jsx(n.code,{children:`getItemByPath`})}),`
`,c.jsxs(n.p,{children:[`A utility that safely retrieves a value from a deeply nested object using a path string with dot (`,c.jsx(n.code,{children:`.`}),`) separated keys. If the property or any intermediate segment is not found, the function gracefully returns `,c.jsx(n.code,{children:`undefined`}),` (preventing `,c.jsx(n.em,{children:`Cannot read properties of undefined`}),` errors).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Note:`}),` The function allows specifying a generic return type `,c.jsx(n.code,{children:`R`}),` (which defaults to `,c.jsx(n.code,{children:`string`}),`). It supports accessing array items by using a stringified index in the path (e.g., `,c.jsx(n.code,{children:`"list.0.name"`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: T | null | undefined`}),` — The target object (`,c.jsx(n.code,{children:`T extends Record<string, unknown>`}),`) to inspect.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — The dot-separated property path (e.g., `,c.jsx(n.code,{children:`"user.address.city"`}),` or `,c.jsx(n.code,{children:`"list.1.id"`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`R | undefined`}),` — The value of the requested property (of type `,c.jsx(n.code,{children:`R`}),`), or `,c.jsx(n.code,{children:`undefined`}),` if any segment in the path is missing.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getItemByPath } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};