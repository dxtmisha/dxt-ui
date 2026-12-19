import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/MetaStatic - Meta Tags Management (Static)`}),`
`,c.jsx(n.h1,{id:`class-metastatic`,children:`Class MetaStatic`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MetaStatic`}),` class is a `,c.jsx(n.strong,{children:`static entry point`}),` for managing page meta tags, Open Graph (OG), and Twitter Card data. It acts as a static wrapper around a globally managed `,c.jsx(n.code,{children:`Meta`}),` instance, providing a clean singleton interface for SEO and social sharing management.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Interface`}),` — Manage page titles, descriptions, and more without manual instantiation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Management`}),` — Automatically syncs titles and other information across standard meta, OG, and Twitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isolation`}),` — Uses `,c.jsx(n.code,{children:`ServerStorage`}),` to handle instance isolation during server-side rendering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent API`}),` — Support for method chaining in setter methods.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`access`,children:`Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): Meta`}),` — Returns the underlying `,c.jsx(n.code,{children:`Meta`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOg(): MetaOg`}),` — Gets the MetaOg instance for advanced Open Graph operations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTwitter(): MetaTwitter`}),` — Gets the MetaTwitter instance for advanced Twitter Card operations.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`getters`,children:`Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — Gets the current page title (without suffix).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — Gets the current description meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeywords(): string`}),` — Gets the current keywords.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — Gets the image URL (from OG settings).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCanonical(): string`}),` — Gets the canonical URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRobots(): MetaRobots`}),` — Gets the current robots directive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAuthor(): string`}),` — Gets the author name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSiteName(): string`}),` — Gets the site name (from OG settings).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocale(): string`}),` — Gets the locale (from OG settings).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`setters`,children:`Setters`}),`
`,c.jsxs(n.p,{children:[`All setter methods return `,c.jsx(n.code,{children:`typeof MetaStatic`}),` to support method chaining.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTitle(title: string): typeof MetaStatic`}),` — Sets the page title and updates OG/Twitter titles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDescription(description: string): typeof MetaStatic`}),` — Sets the description meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKeywords(keywords: string | string[]): typeof MetaStatic`}),` — Sets the keywords (string or array).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setImage(image: string): typeof MetaStatic`}),` — Sets the image for OG and Twitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCanonical(canonical: string): typeof MetaStatic`}),` — Sets the canonical URL and updates OG/Twitter URLs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRobots(robots: MetaRobots): typeof MetaStatic`}),` — Sets the robots directive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAuthor(author: string): typeof MetaStatic`}),` — Sets the author meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSiteName(siteName: string): typeof MetaStatic`}),` — Sets the site name for OG and Twitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLocale(locale: string): typeof MetaStatic`}),` — Sets the locale for Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSuffix(suffix?: string): typeof MetaStatic`}),` — Sets the suffix text (e.g., "My Site"); the `,c.jsx(n.code,{children:`-`}),` separator is added automatically.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`output`,children:`Output`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`html(): string`}),` — Generates a complete string of HTML meta tags for all managed properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`htmlTitle(): string`}),` — Generates a complete HTML-safe title string.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`architecture`,children:`Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`MetaStatic`}),` works as a `,c.jsx(n.strong,{children:`static proxy`}),`. All calls are forwarded to an internal `,c.jsx(n.code,{children:`Meta`}),` instance managed via `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h3,{id:`request-isolation-ssr`,children:`Request Isolation (SSR)`}),`
`,c.jsxs(n.p,{children:[`By using `,c.jsx(n.code,{children:`ServerStorage`}),`, `,c.jsx(n.code,{children:`MetaStatic`}),` ensures that during Server-Side Rendering (SSR), meta information for one request does not leak into another. Each request gets its own isolated context.`]}),`
`,c.jsxs(n.p,{children:[`This requires a configured `,c.jsx(n.code,{children:`ServerStorage.init(...)`}),` provider that returns the active request's store. In the browser, calls share the current application's instance. Updating `,c.jsx(n.code,{children:`title`}),` through `,c.jsx(n.code,{children:`getItem().set()`}),` or `,c.jsx(n.code,{children:`getItem().setByList()`}),` also keeps the title and suffix consistent.`]}),`
`,c.jsx(n.h3,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MetaStatic } from '@dxtmisha/functional-basic';

MetaStatic
  .setSuffix('My Online Store')
  .setTitle('Summer Collection')
  .setDescription('Explore our new arrivals.')
  .setImage('https://example.com/cover.jpg')
  .setLocale('en_US');

console.log(MetaStatic.getTitle()); // "Summer Collection"
document.title; // "Summer Collection - My Online Store"
console.log(MetaStatic.htmlTitle()); // "Summer Collection - My Online Store"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};