import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/13. Icons`}),`
`,c.jsx(n.h1,{id:`icons`,children:`Icons`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Icons`}),` class is a centralized registry for registering, storing, and lazy-loading icons. It manages asset paths, supports dynamic imports, and synchronizes state across different parts of the application via a global object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// 1. Setting the base path (default is /icons/)
Icons.setUrl('/assets/icons/')

// 2. Registering icons
Icons.add('home', 'home-icon.svg')
Icons.addByList({
  'search': 'search.svg',
  'close': 'close.svg'
})

// 3. Checking and retrieving
if (Icons.is('home')) {
  const path = await Icons.get('home')
}

// 4. Synchronous retrieval
const fastPath = Icons.getAsync('search') // returns string or empty string
`})}),`
`,c.jsxs(n.p,{children:[`An asynchronous loader may return a string or a module with `,c.jsx(n.code,{children:`default: string`}),`, including the result of `,c.jsx(n.code,{children:`import()`}),`. `,c.jsx(n.code,{children:`get()`}),` extracts and caches the string. Loader rejections and other non-string results return `,c.jsx(n.code,{children:`''`}),` and are reported to `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`error`}),` or `,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`invalid`}),`).`]}),`
`,c.jsx(n.h2,{id:`lazy-loading`,children:`Lazy Loading`}),`
`,c.jsxs(n.p,{children:[`A key feature is the support for `,c.jsx(n.code,{children:`Promise`}),` and functions, allowing icons to be loaded only when they are actually needed, reducing the initial bundle size.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Registration via dynamic import
Icons.add('user', () => import('./user.svg'))

// Automatic wait for loading when calling get
const iconData = await Icons.get('user')
`})}),`
`,c.jsx(n.h2,{id:`global-synchronization`,children:`Global Synchronization`}),`
`,c.jsxs(n.p,{children:[`Icons are stored in the static registry of the `,c.jsx(n.code,{children:`Icons`}),` class. Registrations are available to all consumers of this class in the application; storage does not use the browser `,c.jsx(n.code,{children:`window`}),` object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Adding an icon relative to the global path
Icons.addGlobal('logo', 'logo.svg')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};