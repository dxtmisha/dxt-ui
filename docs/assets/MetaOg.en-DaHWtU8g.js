import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/MetaOg - Open Graph Meta Tags`}),`
`,c.jsx(t.h1,{id:`metaog-class`,children:`MetaOg Class`}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`MetaManager`}),`. Manages `,c.jsx(t.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` protocol meta tags — used by social networks (Facebook, VK, etc.) to generate link previews.`]}),`
`,c.jsxs(t.p,{children:[`Uses the `,c.jsx(t.code,{children:`property`}),` attribute (not `,c.jsx(t.code,{children:`name`}),`) for meta tags, as required by the Open Graph standard.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To manage Open Graph data, call the `,c.jsx(t.code,{children:`new MetaOg()`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Inheritance`}),` — extends `,c.jsx(t.code,{children:`MetaManager`}),`, using the `,c.jsx(t.code,{children:`property`}),` attribute to manage tags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standard`}),` — comes with a predefined list of all primary `,c.jsx(t.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` protocol tags.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaOg } from '@dxtmisha/functional-basic'

const og = new MetaOg()
`})}),`
`,c.jsx(t.h2,{id:`supported-tags`,children:`Supported Tags`}),`
`,c.jsxs(t.p,{children:[`Convenience methods cover `,c.jsx(t.code,{children:`og:title`}),`, `,c.jsx(t.code,{children:`og:type`}),`, `,c.jsx(t.code,{children:`og:url`}),`, `,c.jsx(t.code,{children:`og:image`}),`, `,c.jsx(t.code,{children:`og:description`}),`, `,c.jsx(t.code,{children:`og:locale`}),`, `,c.jsx(t.code,{children:`og:site_name`}),`. Other tags from `,c.jsx(t.code,{children:`MetaOpenGraphTag`}),` are available through the inherited `,c.jsx(t.code,{children:`get()`}),` and `,c.jsx(t.code,{children:`set()`}),` methods.`]}),`
`,c.jsx(t.h2,{id:`getters`,children:`Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — page title for preview.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(): MetaOpenGraphType | ''`}),` — content type (e.g. `,c.jsx(t.code,{children:`'website'`}),`, `,c.jsx(t.code,{children:`'article'`}),`); `,c.jsx(t.code,{children:`''`}),` when unset.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(): string`}),` — canonical page URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — preview image URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — page description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — locale in `,c.jsx(t.code,{children:`en_US`}),`, `,c.jsx(t.code,{children:`ru_RU`}),` format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — site name.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`setters`,children:`Setters`}),`
`,c.jsxs(t.p,{children:[`All setters update the corresponding tag in the DOM and return `,c.jsx(t.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setTitle(title: string): this`})}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setType(type: MetaOpenGraphType | ''): this`}),` — types: `,c.jsx(t.code,{children:`'website'`}),`, `,c.jsx(t.code,{children:`'article'`}),`, `,c.jsx(t.code,{children:`'book'`}),`, `,c.jsx(t.code,{children:`'music.song'`}),`, and others; `,c.jsx(t.code,{children:`''`}),` clears the value.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setImage(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setDescription(description: string): this`})}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string): this`}),` — format: `,c.jsx(t.code,{children:`'en_US'`}),`, `,c.jsx(t.code,{children:`'ru_RU'`}),`.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setSiteName(siteName: string): this`})}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaOg, MetaOpenGraphType } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};