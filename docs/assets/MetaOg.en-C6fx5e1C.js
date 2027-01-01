import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/MetaOg - Open Graph Meta Tags`}),`
`,c.jsx(n.h1,{id:`metaog-class`,children:`MetaOg Class`}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`MetaManager`}),`. Manages `,c.jsx(n.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` protocol meta tags — used by social networks (Facebook, VK, etc.) to generate link previews.`]}),`
`,c.jsxs(n.p,{children:[`Uses the `,c.jsx(n.code,{children:`property`}),` attribute (not `,c.jsx(n.code,{children:`name`}),`) for meta tags, as required by the Open Graph standard.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To manage Open Graph data, call the `,c.jsx(n.code,{children:`new MetaOg()`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Inheritance`}),` — extends `,c.jsx(n.code,{children:`MetaManager`}),`, using the `,c.jsx(n.code,{children:`property`}),` attribute to manage tags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standard`}),` — comes with a predefined list of all primary `,c.jsx(n.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` protocol tags.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaOg } from '@dxtmisha/functional-basic'

const og = new MetaOg()
`})}),`
`,c.jsx(n.h2,{id:`supported-tags`,children:`Supported Tags`}),`
`,c.jsxs(n.p,{children:[`Convenience methods cover `,c.jsx(n.code,{children:`og:title`}),`, `,c.jsx(n.code,{children:`og:type`}),`, `,c.jsx(n.code,{children:`og:url`}),`, `,c.jsx(n.code,{children:`og:image`}),`, `,c.jsx(n.code,{children:`og:description`}),`, `,c.jsx(n.code,{children:`og:locale`}),`, `,c.jsx(n.code,{children:`og:site_name`}),`. Other tags from `,c.jsx(n.code,{children:`MetaOpenGraphTag`}),` are available through the inherited `,c.jsx(n.code,{children:`get()`}),` and `,c.jsx(n.code,{children:`set()`}),` methods.`]}),`
`,c.jsx(n.h2,{id:`getters`,children:`Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — page title for preview.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): MetaOpenGraphType | ''`}),` — content type (e.g. `,c.jsx(n.code,{children:`'website'`}),`, `,c.jsx(n.code,{children:`'article'`}),`); `,c.jsx(n.code,{children:`''`}),` when unset.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(): string`}),` — canonical page URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — preview image URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — page description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocale(): string`}),` — locale in `,c.jsx(n.code,{children:`en_US`}),`, `,c.jsx(n.code,{children:`ru_RU`}),` format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSiteName(): string`}),` — site name.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`setters`,children:`Setters`}),`
`,c.jsxs(n.p,{children:[`All setters update the corresponding tag in the DOM and return `,c.jsx(n.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setTitle(title: string): this`})}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(type: MetaOpenGraphType | ''): this`}),` — types: `,c.jsx(n.code,{children:`'website'`}),`, `,c.jsx(n.code,{children:`'article'`}),`, `,c.jsx(n.code,{children:`'book'`}),`, `,c.jsx(n.code,{children:`'music.song'`}),`, and others; `,c.jsx(n.code,{children:`''`}),` clears the value.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setImage(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setDescription(description: string): this`})}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLocale(locale: string): this`}),` — format: `,c.jsx(n.code,{children:`'en_US'`}),`, `,c.jsx(n.code,{children:`'ru_RU'`}),`.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setSiteName(siteName: string): this`})}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaOg, MetaOpenGraphType } from '@dxtmisha/functional-basic'

const og = new MetaOg()

og
  .setTitle('My Article')
  .setType(MetaOpenGraphType.article)
  .setUrl('https://example.com/article/1')
  .setImage('https://example.com/images/cover.jpg')
  .setDescription('Description of my article')
  .setLocale('en_US')
  .setSiteName('My Site')

// For SSR
const html = og.html()
// '<meta property="og:title" content="My Article">...'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};