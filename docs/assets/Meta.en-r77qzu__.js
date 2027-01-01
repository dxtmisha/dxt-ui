import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Meta - SEO Meta Tag Management`}),`
`,c.jsx(n.h1,{id:`meta-class`,children:`Meta Class`}),`
`,c.jsxs(n.p,{children:[`A unified facade for managing all document meta tags. Extends `,c.jsx(n.code,{children:`MetaManager`}),` and combines standard HTML tags, Open Graph (`,c.jsx(n.code,{children:`MetaOg`}),`), and Twitter Card (`,c.jsx(n.code,{children:`MetaTwitter`}),`) into a single interface.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single Management Point`}),` — one object manages `,c.jsx(n.code,{children:`<title>`}),`, `,c.jsx(n.code,{children:`name`}),` meta tags, `,c.jsx(n.code,{children:`og:*`}),`, and `,c.jsx(n.code,{children:`twitter:*`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronization`}),` — `,c.jsx(n.code,{children:`setTitle`}),`, `,c.jsx(n.code,{children:`setImage`}),`, `,c.jsx(n.code,{children:`setCanonical`}),`, and `,c.jsx(n.code,{children:`setSiteName`}),` automatically update corresponding tags in all three systems.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Title Suffix`}),` — built-in support for automatically appending site name to the page title.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Compatibility`}),` — `,c.jsx(n.code,{children:`html()`}),` generates full HTML of all tags.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To create a meta-data management object, call the `,c.jsx(n.code,{children:`new Meta()`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automation`}),` — the constructor automatically initializes registries for standard HTML, Open Graph, and Twitter Card tags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Integration`}),` — immediately creates internal `,c.jsx(n.code,{children:`MetaOg`}),` and `,c.jsx(n.code,{children:`MetaTwitter`}),` instances.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Meta } from '@dxtmisha/functional-basic'

const meta = new Meta()
`})}),`
`,c.jsx(n.h2,{id:`getters`,children:`Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — page title without suffix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeywords(): string`}),` — `,c.jsx(n.code,{children:`keywords`}),` meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — `,c.jsx(n.code,{children:`description`}),` meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — image URL from Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCanonical(): string`}),` — canonical URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRobots(): MetaRobots`}),` — `,c.jsx(n.code,{children:`robots`}),` meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAuthor(): string`}),` — `,c.jsx(n.code,{children:`author`}),` meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSiteName(): string`}),` — site name from Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocale(): string`}),` — locale from Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOg(): MetaOg`}),` — direct access to the `,c.jsx(n.code,{children:`MetaOg`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTwitter(): MetaTwitter`}),` — direct access to the `,c.jsx(n.code,{children:`MetaTwitter`}),` instance.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods-for-generating-html`,children:`Methods for Generating HTML`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`html(): string`}),` — generates the full HTML string of all meta tags: standard + Open Graph + Twitter Card. Used for SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`htmlTitle(): string`}),` — generates the page title.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`setters`,children:`Setters`}),`
`,c.jsxs(n.p,{children:[`All setters return `,c.jsx(n.code,{children:`this`}),` for method chaining.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTitle(title: string)`}),` — sets `,c.jsx(n.code,{children:`document.title`}),` (with suffix), `,c.jsx(n.code,{children:`og:title`}),`, and `,c.jsx(n.code,{children:`twitter:title`}),` simultaneously.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKeywords(keywords: string | string[])`}),` — accepts a string or array; arrays are joined with commas.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDescription(description: string)`}),` — sets `,c.jsx(n.code,{children:`<meta name="description">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setImage(image: string)`}),` — sets `,c.jsx(n.code,{children:`og:image`}),` and `,c.jsx(n.code,{children:`twitter:image`}),` simultaneously.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCanonical(canonical: string)`}),` — sets `,c.jsx(n.code,{children:`<link rel="canonical" href="...">`}),`, `,c.jsx(n.code,{children:`og:url`}),`, and `,c.jsx(n.code,{children:`twitter:url`}),` simultaneously.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRobots(robots: MetaRobots)`}),` — sets `,c.jsx(n.code,{children:`<meta name="robots">`}),` (`,c.jsx(n.code,{children:`'index, follow'`}),`, `,c.jsx(n.code,{children:`'noindex, nofollow'`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAuthor(author: string)`}),` — sets `,c.jsx(n.code,{children:`<meta name="author">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSiteName(siteName: string)`}),` — sets `,c.jsx(n.code,{children:`og:site_name`}),` and `,c.jsx(n.code,{children:`twitter:site`}),` simultaneously.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLocale(locale: string)`}),` — sets `,c.jsx(n.code,{children:`og:locale`}),` (format: `,c.jsx(n.code,{children:`'en_US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSuffix(suffix?: string)`}),` — title suffix. `,c.jsx(n.code,{children:`setTitle('Article')`}),` + `,c.jsx(n.code,{children:`setSuffix('Site')`}),` → `,c.jsx(n.code,{children:`'Article - Site'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`generic-writes`,children:`Generic Writes`}),`
`,c.jsxs(n.p,{children:[`The inherited `,c.jsx(n.code,{children:`set()`}),` and `,c.jsx(n.code,{children:`setByList()`}),` methods also use `,c.jsx(n.code,{children:`setTitle()`}),` for the `,c.jsx(n.code,{children:`title`}),` field: pass the raw title without an appended suffix. They update the raw text, full title, Open Graph, and Twitter Card. A later suffix change keeps the latest title text.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Meta, MetaTag } from '@dxtmisha/functional-basic'

const meta = new Meta().setSuffix('Site')
meta.set(MetaTag.title, 'Article')
meta.setByList({ title: 'New article' })
meta.getTitle()  // 'New article'
meta.htmlTitle() // 'New article - Site'
`})}),`
`,c.jsx(n.h2,{id:`html-generation`,children:`HTML Generation`}),`
`,c.jsx(n.h3,{id:`html-string`,children:c.jsx(n.code,{children:`html(): string`})}),`
`,c.jsx(n.p,{children:`Generates the full HTML string of all meta tags: standard + Open Graph + Twitter Card. Used for SSR.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setTitle('Article').setDescription('Description').setImage('https://example.com/img.jpg')

const html = meta.html()
// <meta name="description" content="Description">
// <meta property="og:title" content="Article">
// <meta property="og:image" content="https://example.com/img.jpg">
// <meta name="twitter:title" content="Article">
// ...
`})}),`
`,c.jsx(n.h3,{id:`htmltitle-string`,children:c.jsx(n.code,{children:`htmlTitle(): string`})}),`
`,c.jsx(n.p,{children:`Generates the current title (including suffix).`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setSuffix('My Site').setTitle('Home')

meta.htmlTitle() // "Home - My Site"
`})}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Meta, MetaRobots } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};