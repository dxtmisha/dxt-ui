import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/Icons - Icon Management`}),`
`,c.jsx(n.h1,{id:`icons-class`,children:`Icons Class`}),`
`,c.jsx(n.p,{children:`A static class for managing the application's icon registry. Provides a mechanism for registering, lazy-loading, and retrieving SVG icons.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Registry`}),` — Uses an isolated `,c.jsx(n.code,{children:`Object.create(null)`}),` dictionary to store icons without prototype property collisions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Loading`}),` — The `,c.jsx(n.code,{children:`addLoad`}),` method registers an icon as "loading"; `,c.jsx(n.code,{children:`get`}),` will wait for it to appear.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Types`}),` — An icon can be a string, a `,c.jsx(n.code,{children:`Promise`}),`, or a function returning a `,c.jsx(n.code,{children:`Promise`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic URL`}),` — Icons prefixed with `,c.jsx(n.code,{children:`@`}),` are expanded into a full URL based on the base `,c.jsx(n.code,{children:`url`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class is static and does not require instantiation. The base URL is configured via `,c.jsx(n.code,{children:`setUrl`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// Change the base path to icons
Icons.setUrl('/assets/svg/')
`})}),`
`,c.jsxs(n.p,{children:[`An asynchronous loader may return a string or a module with `,c.jsx(n.code,{children:`default: string`}),`, including the result of `,c.jsx(n.code,{children:`import()`}),`. `,c.jsx(n.code,{children:`get()`}),` extracts and caches the string. Loader rejections and other non-string results return `,c.jsx(n.code,{children:`''`}),` and are reported to `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`error`}),` or `,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`invalid`}),`).`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`registering-icons`,children:`Registering Icons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(index: string, file: IconsItem): void`}),` — Registers an icon by name. `,c.jsx(n.code,{children:`file`}),` can be a path string, a `,c.jsx(n.code,{children:`Promise`}),`, or a factory function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLoad(index: string): void`}),` — Marks an icon as "in the process of loading" (`,c.jsx(n.code,{children:`--LOAD--`}),` marker). `,c.jsx(n.code,{children:`get`}),` will wait for it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addGlobal(index: string, file: string): void`}),` — Registers an icon with a global URL (base URL + `,c.jsx(n.code,{children:`file`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addByList(list: Record<string, IconsItem>): void`}),` — Bulk-registers icons from an object.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`retrieving-icons`,children:`Retrieving Icons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(index: string): boolean`}),` — Checks whether an icon is registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async get(index: string, url?: string, wait?: number): Promise<string>`}),` — Returns the content or path of an icon by name. If the icon is marked as "loading", waits for it to appear (default timeout: 3 min).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAsync(index: string, url?: string): string`}),` — Synchronously returns the icon if it is already loaded as a string (otherwise `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNameList(): string[]`}),` — Returns a list of names of all registered icons.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrlGlobal(): string`}),` — Returns the current base URL for icons.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): void`}),` — Changes the base path for icon storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config: IconsConfig): void`}),` — Updates the icons configuration (URL and/or icon list).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Resets the icon registry and restores the default base URL (`,c.jsx(n.code,{children:`'/icons/'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`loading-system`,children:`Loading System`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Icons`}),` class supports an asynchronous waiting mechanism. This allows you to request an icon before it is actually loaded or registered in the system.`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Wait Registration`}),`: Using the `,c.jsx(n.code,{children:`addLoad(name)`}),` method, an icon is marked with a special `,c.jsx(n.code,{children:`--LOAD--`}),` marker. This tells the system that the icon will be available later.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Waiting Process`}),`: If `,c.jsx(n.code,{children:`get(name)`}),` is called for an icon that is in the loading state, the method will not return an error but will instead enter a waiting mode. It will check the registry every 120 ms.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Completion`}),`: Once the icon is added via `,c.jsx(n.code,{children:`add(name, ...)`}),`, all pending `,c.jsx(n.code,{children:`get`}),` calls will automatically resolve and return the icon's content.`]}),`
`]}),`
`,c.jsx(n.p,{children:`This mechanism is critical for distributed systems where components might request resources before the media database has finished initializing.`}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`iconsitem`,children:c.jsx(n.code,{children:`IconsItem`})}),`
`,c.jsx(n.p,{children:`The definition of an icon. Can be:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — Raw SVG content or a path to the SVG file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Promise<string | { default: string }>`}),` — A promise that resolves to the SVG content (useful for dynamic imports).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`() => Promise<string | { default: string }>`}),` — A factory function that returns a promise (useful for lazy-loading on demand).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`iconsconfig`,children:c.jsx(n.code,{children:`IconsConfig`})}),`
`,c.jsxs(n.p,{children:[`Configuration object for the `,c.jsx(n.code,{children:`setConfig`}),` method:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Base URL for icon storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: Record<string, IconsItem>`}),` — A list of icons to register.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`registering-and-using-icons`,children:`Registering and Using Icons`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// Register as a string
Icons.add('arrow', '<svg>...</svg>')

// Register via a Promise (dynamic import)
Icons.add('user', import('./icons/user.svg'))

// Register via a factory function
Icons.add('star', () => import('./icons/star.svg'))

// Retrieve
const svgContent = await Icons.get('arrow')

// Batch configuration via setConfig
Icons.setConfig({
  url: '/custom-icons/',
  list: {
    check: '<svg>...</svg>',
    error: () => import('./icons/error.svg')
  }
})
`})}),`
`,c.jsx(n.h3,{id:`bulk-registration`,children:`Bulk Registration`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`Icons.addByList({
  home: '<svg>...</svg>',
  search: () => import('./icons/search.svg'),
  bell: import('./icons/bell.svg')
})
`})}),`
`,c.jsx(n.h3,{id:`lazy-loading`,children:`Lazy Loading`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Mark as loading
Icons.addLoad('dynamic-icon')

// Load and register it later
fetch('/api/icons/dynamic').then(res => res.text()).then(svg => {
  Icons.add('dynamic-icon', svg)
})

// get() will wait until the icon appears in the registry
const svg = await Icons.get('dynamic-icon')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};