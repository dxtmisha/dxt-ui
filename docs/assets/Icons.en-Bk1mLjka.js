import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Icons - Icon Management`}),`
`,c.jsx(t.h1,{id:`icons-class`,children:`Icons Class`}),`
`,c.jsx(t.p,{children:`A static class for managing the application's icon registry. Provides a mechanism for registering, lazy-loading, and retrieving SVG icons.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Registry`}),` — Uses an isolated `,c.jsx(t.code,{children:`Object.create(null)`}),` dictionary to store icons without prototype property collisions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Loading`}),` — The `,c.jsx(t.code,{children:`addLoad`}),` method registers an icon as "loading"; `,c.jsx(t.code,{children:`get`}),` will wait for it to appear.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Types`}),` — An icon can be a string, a `,c.jsx(t.code,{children:`Promise`}),`, or a function returning a `,c.jsx(t.code,{children:`Promise`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic URL`}),` — Icons prefixed with `,c.jsx(t.code,{children:`@`}),` are expanded into a full URL based on the base `,c.jsx(t.code,{children:`url`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class is static and does not require instantiation. The base URL is configured via `,c.jsx(t.code,{children:`setUrl`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// Change the base path to icons
Icons.setUrl('/assets/svg/')
`})}),`
`,c.jsxs(t.p,{children:[`An asynchronous loader may return a string or a module with `,c.jsx(t.code,{children:`default: string`}),`, including the result of `,c.jsx(t.code,{children:`import()`}),`. `,c.jsx(t.code,{children:`get()`}),` extracts and caches the string. Loader rejections and other non-string results return `,c.jsx(t.code,{children:`''`}),` and are reported to `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`error`}),` or `,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`invalid`}),`).`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`registering-icons`,children:`Registering Icons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(index: string, file: IconsItem): void`}),` — Registers an icon by name. `,c.jsx(t.code,{children:`file`}),` can be a path string, a `,c.jsx(t.code,{children:`Promise`}),`, or a factory function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addLoad(index: string): void`}),` — Marks an icon as "in the process of loading" (`,c.jsx(t.code,{children:`--LOAD--`}),` marker). `,c.jsx(t.code,{children:`get`}),` will wait for it.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addGlobal(index: string, file: string): void`}),` — Registers an icon with a global URL (base URL + `,c.jsx(t.code,{children:`file`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addByList(list: Record<string, IconsItem>): void`}),` — Bulk-registers icons from an object.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`retrieving-icons`,children:`Retrieving Icons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(index: string): boolean`}),` — Checks whether an icon is registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async get(index: string, url?: string, wait?: number): Promise<string>`}),` — Returns the content or path of an icon by name. If the icon is marked as "loading", waits for it to appear (default timeout: 3 min).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAsync(index: string, url?: string): string`}),` — Synchronously returns the icon if it is already loaded as a string (otherwise `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNameList(): string[]`}),` — Returns a list of names of all registered icons.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrlGlobal(): string`}),` — Returns the current base URL for icons.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): void`}),` — Changes the base path for icon storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config: IconsConfig): void`}),` — Updates the icons configuration (URL and/or icon list).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Resets the icon registry and restores the default base URL (`,c.jsx(t.code,{children:`'/icons/'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`loading-system`,children:`Loading System`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Icons`}),` class supports an asynchronous waiting mechanism. This allows you to request an icon before it is actually loaded or registered in the system.`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Wait Registration`}),`: Using the `,c.jsx(t.code,{children:`addLoad(name)`}),` method, an icon is marked with a special `,c.jsx(t.code,{children:`--LOAD--`}),` marker. This tells the system that the icon will be available later.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Waiting Process`}),`: If `,c.jsx(t.code,{children:`get(name)`}),` is called for an icon that is in the loading state, the method will not return an error but will instead enter a waiting mode. It will check the registry every 120 ms.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Completion`}),`: Once the icon is added via `,c.jsx(t.code,{children:`add(name, ...)`}),`, all pending `,c.jsx(t.code,{children:`get`}),` calls will automatically resolve and return the icon's content.`]}),`
`]}),`
`,c.jsx(t.p,{children:`This mechanism is critical for distributed systems where components might request resources before the media database has finished initializing.`}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`iconsitem`,children:c.jsx(t.code,{children:`IconsItem`})}),`
`,c.jsx(t.p,{children:`The definition of an icon. Can be:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — Raw SVG content or a path to the SVG file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Promise<string | { default: string }>`}),` — A promise that resolves to the SVG content (useful for dynamic imports).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`() => Promise<string | { default: string }>`}),` — A factory function that returns a promise (useful for lazy-loading on demand).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`iconsconfig`,children:c.jsx(t.code,{children:`IconsConfig`})}),`
`,c.jsxs(t.p,{children:[`Configuration object for the `,c.jsx(t.code,{children:`setConfig`}),` method:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Base URL for icon storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: Record<string, IconsItem>`}),` — A list of icons to register.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`registering-and-using-icons`,children:`Registering and Using Icons`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h3,{id:`bulk-registration`,children:`Bulk Registration`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Icons.addByList({
  home: '<svg>...</svg>',
  search: () => import('./icons/search.svg'),
  bell: import('./icons/bell.svg')
})
`})}),`
`,c.jsx(t.h3,{id:`lazy-loading`,children:`Lazy Loading`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Mark as loading
Icons.addLoad('dynamic-icon')

// Load and register it later
fetch('/api/icons/dynamic').then(res => res.text()).then(svg => {
  Icons.add('dynamic-icon', svg)
})

// get() will wait until the icon appears in the registry
const svg = await Icons.get('dynamic-icon')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};