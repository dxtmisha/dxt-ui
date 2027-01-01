import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Meta - SEO Meta Tag Management`}),`
`,c.jsx(t.h1,{id:`meta-class`,children:`Meta Class`}),`
`,c.jsxs(t.p,{children:[`A unified facade for managing all document meta tags. Extends `,c.jsx(t.code,{children:`MetaManager`}),` and combines standard HTML tags, Open Graph (`,c.jsx(t.code,{children:`MetaOg`}),`), and Twitter Card (`,c.jsx(t.code,{children:`MetaTwitter`}),`) into a single interface.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single Management Point`}),` — one object manages `,c.jsx(t.code,{children:`<title>`}),`, `,c.jsx(t.code,{children:`name`}),` meta tags, `,c.jsx(t.code,{children:`og:*`}),`, and `,c.jsx(t.code,{children:`twitter:*`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronization`}),` — `,c.jsx(t.code,{children:`setTitle`}),`, `,c.jsx(t.code,{children:`setImage`}),`, `,c.jsx(t.code,{children:`setCanonical`}),`, and `,c.jsx(t.code,{children:`setSiteName`}),` automatically update corresponding tags in all three systems.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Title Suffix`}),` — built-in support for automatically appending site name to the page title.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Compatibility`}),` — `,c.jsx(t.code,{children:`html()`}),` generates full HTML of all tags.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To create a meta-data management object, call the `,c.jsx(t.code,{children:`new Meta()`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automation`}),` — the constructor automatically initializes registries for standard HTML, Open Graph, and Twitter Card tags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Integration`}),` — immediately creates internal `,c.jsx(t.code,{children:`MetaOg`}),` and `,c.jsx(t.code,{children:`MetaTwitter`}),` instances.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Meta } from '@dxtmisha/functional-basic'

const meta = new Meta()
`})}),`
`,c.jsx(t.h2,{id:`getters`,children:`Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — page title without suffix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeywords(): string`}),` — `,c.jsx(t.code,{children:`keywords`}),` meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — `,c.jsx(t.code,{children:`description`}),` meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — image URL from Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCanonical(): string`}),` — canonical URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRobots(): MetaRobots`}),` — `,c.jsx(t.code,{children:`robots`}),` meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAuthor(): string`}),` — `,c.jsx(t.code,{children:`author`}),` meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — site name from Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — locale from Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOg(): MetaOg`}),` — direct access to the `,c.jsx(t.code,{children:`MetaOg`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwitter(): MetaTwitter`}),` — direct access to the `,c.jsx(t.code,{children:`MetaTwitter`}),` instance.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods-for-generating-html`,children:`Methods for Generating HTML`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html(): string`}),` — generates the full HTML string of all meta tags: standard + Open Graph + Twitter Card. Used for SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`htmlTitle(): string`}),` — generates the page title.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`setters`,children:`Setters`}),`
`,c.jsxs(t.p,{children:[`All setters return `,c.jsx(t.code,{children:`this`}),` for method chaining.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(title: string)`}),` — sets `,c.jsx(t.code,{children:`document.title`}),` (with suffix), `,c.jsx(t.code,{children:`og:title`}),`, and `,c.jsx(t.code,{children:`twitter:title`}),` simultaneously.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(keywords: string | string[])`}),` — accepts a string or array; arrays are joined with commas.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(description: string)`}),` — sets `,c.jsx(t.code,{children:`<meta name="description">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(image: string)`}),` — sets `,c.jsx(t.code,{children:`og:image`}),` and `,c.jsx(t.code,{children:`twitter:image`}),` simultaneously.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(canonical: string)`}),` — sets `,c.jsx(t.code,{children:`<link rel="canonical" href="...">`}),`, `,c.jsx(t.code,{children:`og:url`}),`, and `,c.jsx(t.code,{children:`twitter:url`}),` simultaneously.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(robots: MetaRobots)`}),` — sets `,c.jsx(t.code,{children:`<meta name="robots">`}),` (`,c.jsx(t.code,{children:`'index, follow'`}),`, `,c.jsx(t.code,{children:`'noindex, nofollow'`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(author: string)`}),` — sets `,c.jsx(t.code,{children:`<meta name="author">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(siteName: string)`}),` — sets `,c.jsx(t.code,{children:`og:site_name`}),` and `,c.jsx(t.code,{children:`twitter:site`}),` simultaneously.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string)`}),` — sets `,c.jsx(t.code,{children:`og:locale`}),` (format: `,c.jsx(t.code,{children:`'en_US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix?: string)`}),` — title suffix. `,c.jsx(t.code,{children:`setTitle('Article')`}),` + `,c.jsx(t.code,{children:`setSuffix('Site')`}),` → `,c.jsx(t.code,{children:`'Article - Site'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`generic-writes`,children:`Generic Writes`}),`
`,c.jsxs(t.p,{children:[`The inherited `,c.jsx(t.code,{children:`set()`}),` and `,c.jsx(t.code,{children:`setByList()`}),` methods also use `,c.jsx(t.code,{children:`setTitle()`}),` for the `,c.jsx(t.code,{children:`title`}),` field: pass the raw title without an appended suffix. They update the raw text, full title, Open Graph, and Twitter Card. A later suffix change keeps the latest title text.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Meta, MetaTag } from '@dxtmisha/functional-basic'

const meta = new Meta().setSuffix('Site')
meta.set(MetaTag.title, 'Article')
meta.setByList({ title: 'New article' })
meta.getTitle()  // 'New article'
meta.htmlTitle() // 'New article - Site'
`})}),`
`,c.jsx(t.h2,{id:`html-generation`,children:`HTML Generation`}),`
`,c.jsx(t.h3,{id:`html-string`,children:c.jsx(t.code,{children:`html(): string`})}),`
`,c.jsx(t.p,{children:`Generates the full HTML string of all meta tags: standard + Open Graph + Twitter Card. Used for SSR.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setTitle('Article').setDescription('Description').setImage('https://example.com/img.jpg')

const html = meta.html()
// <meta name="description" content="Description">
// <meta property="og:title" content="Article">
// <meta property="og:image" content="https://example.com/img.jpg">
// <meta name="twitter:title" content="Article">
// ...
`})}),`
`,c.jsx(t.h3,{id:`htmltitle-string`,children:c.jsx(t.code,{children:`htmlTitle(): string`})}),`
`,c.jsx(t.p,{children:`Generates the current title (including suffix).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setSuffix('My Site').setTitle('Home')

meta.htmlTitle() // "Home - My Site"
`})}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Meta, MetaRobots } from '@dxtmisha/functional-basic'

const meta = new Meta()
meta.setSuffix('My Site')

meta
  .setTitle('How to Use Vue 3')
  .setDescription('A comprehensive guide to Vue 3')
  .setKeywords(['vue', 'javascript', 'typescript'])
  .setImage('https://example.com/images/vue.jpg')
  .setCanonical('https://example.com/articles/vue-3')
  .setRobots(MetaRobots.indexFollow)
  .setAuthor('John Smith')
  .setSiteName('My Site')
  .setLocale('en_US')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};