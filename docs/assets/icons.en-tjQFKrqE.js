import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/13. Icons`}),`
`,c.jsx(t.h1,{id:`icons`,children:`Icons`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Icons`}),` class is a centralized registry for registering, storing, and lazy-loading icons. It manages asset paths, supports dynamic imports, and synchronizes state across different parts of the application via a global object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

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
`,c.jsxs(t.p,{children:[`An asynchronous loader may return a string or a module with `,c.jsx(t.code,{children:`default: string`}),`, including the result of `,c.jsx(t.code,{children:`import()`}),`. `,c.jsx(t.code,{children:`get()`}),` extracts and caches the string. Loader rejections and other non-string results return `,c.jsx(t.code,{children:`''`}),` and are reported to `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`error`}),` or `,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`invalid`}),`).`]}),`
`,c.jsx(t.h2,{id:`lazy-loading`,children:`Lazy Loading`}),`
`,c.jsxs(t.p,{children:[`A key feature is the support for `,c.jsx(t.code,{children:`Promise`}),` and functions, allowing icons to be loaded only when they are actually needed, reducing the initial bundle size.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Registration via dynamic import
Icons.add('user', () => import('./user.svg'))

// Automatic wait for loading when calling get
const iconData = await Icons.get('user')
`})}),`
`,c.jsx(t.h2,{id:`global-synchronization`,children:`Global Synchronization`}),`
`,c.jsxs(t.p,{children:[`Icons are stored in the static registry of the `,c.jsx(t.code,{children:`Icons`}),` class. Registrations are available to all consumers of this class in the application; storage does not use the browser `,c.jsx(t.code,{children:`window`}),` object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Adding an icon relative to the global path
Icons.addGlobal('logo', 'logo.svg')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};