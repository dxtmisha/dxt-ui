import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/MetaStatic - Meta Tags Management (Static)`}),`
`,c.jsx(t.h1,{id:`class-metastatic`,children:`Class MetaStatic`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MetaStatic`}),` class is a `,c.jsx(t.strong,{children:`static entry point`}),` for managing page meta tags, Open Graph (OG), and Twitter Card data. It acts as a static wrapper around a globally managed `,c.jsx(t.code,{children:`Meta`}),` instance, providing a clean singleton interface for SEO and social sharing management.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Interface`}),` — Manage page titles, descriptions, and more without manual instantiation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Management`}),` — Automatically syncs titles and other information across standard meta, OG, and Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isolation`}),` — Uses `,c.jsx(t.code,{children:`ServerStorage`}),` to handle instance isolation during server-side rendering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent API`}),` — Support for method chaining in setter methods.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`access`,children:`Access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): Meta`}),` — Returns the underlying `,c.jsx(t.code,{children:`Meta`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOg(): MetaOg`}),` — Gets the MetaOg instance for advanced Open Graph operations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwitter(): MetaTwitter`}),` — Gets the MetaTwitter instance for advanced Twitter Card operations.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`getters`,children:`Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — Gets the current page title (without suffix).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — Gets the current description meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeywords(): string`}),` — Gets the current keywords.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — Gets the image URL (from OG settings).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCanonical(): string`}),` — Gets the canonical URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRobots(): MetaRobots`}),` — Gets the current robots directive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAuthor(): string`}),` — Gets the author name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — Gets the site name (from OG settings).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — Gets the locale (from OG settings).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`setters`,children:`Setters`}),`
`,c.jsxs(t.p,{children:[`All setter methods return `,c.jsx(t.code,{children:`typeof MetaStatic`}),` to support method chaining.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(title: string): typeof MetaStatic`}),` — Sets the page title and updates OG/Twitter titles.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(description: string): typeof MetaStatic`}),` — Sets the description meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(keywords: string | string[]): typeof MetaStatic`}),` — Sets the keywords (string or array).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(image: string): typeof MetaStatic`}),` — Sets the image for OG and Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(canonical: string): typeof MetaStatic`}),` — Sets the canonical URL and updates OG/Twitter URLs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(robots: MetaRobots): typeof MetaStatic`}),` — Sets the robots directive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(author: string): typeof MetaStatic`}),` — Sets the author meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(siteName: string): typeof MetaStatic`}),` — Sets the site name for OG and Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string): typeof MetaStatic`}),` — Sets the locale for Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix?: string): typeof MetaStatic`}),` — Sets the suffix text (e.g., "My Site"); the `,c.jsx(t.code,{children:`-`}),` separator is added automatically.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`output`,children:`Output`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html(): string`}),` — Generates a complete string of HTML meta tags for all managed properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`htmlTitle(): string`}),` — Generates a complete HTML-safe title string.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`architecture`,children:`Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`MetaStatic`}),` works as a `,c.jsx(t.strong,{children:`static proxy`}),`. All calls are forwarded to an internal `,c.jsx(t.code,{children:`Meta`}),` instance managed via `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h3,{id:`request-isolation-ssr`,children:`Request Isolation (SSR)`}),`
`,c.jsxs(t.p,{children:[`By using `,c.jsx(t.code,{children:`ServerStorage`}),`, `,c.jsx(t.code,{children:`MetaStatic`}),` ensures that during Server-Side Rendering (SSR), meta information for one request does not leak into another. Each request gets its own isolated context.`]}),`
`,c.jsxs(t.p,{children:[`This requires a configured `,c.jsx(t.code,{children:`ServerStorage.init(...)`}),` provider that returns the active request's store. In the browser, calls share the current application's instance. Updating `,c.jsx(t.code,{children:`title`}),` through `,c.jsx(t.code,{children:`getItem().set()`}),` or `,c.jsx(t.code,{children:`getItem().setByList()`}),` also keeps the title and suffix consistent.`]}),`
`,c.jsx(t.h3,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MetaStatic } from '@dxtmisha/functional-basic';

MetaStatic
  .setSuffix('My Online Store')
  .setTitle('Summer Collection')
  .setDescription('Explore our new arrivals.')
  .setImage('https://example.com/cover.jpg')
  .setLocale('en_US');

console.log(MetaStatic.getTitle()); // "Summer Collection"
document.title; // "Summer Collection - My Online Store"
console.log(MetaStatic.htmlTitle()); // "Summer Collection - My Online Store"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};