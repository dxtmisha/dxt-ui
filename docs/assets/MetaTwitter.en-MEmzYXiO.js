import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/MetaTwitter - Twitter Card Meta Tags`}),`
`,c.jsx(t.h1,{id:`metatwitter-class`,children:`MetaTwitter Class`}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`MetaManager`}),`. Manages `,c.jsx(t.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` meta tags — used by Twitter/X to generate cards when sharing links.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To manage Twitter Card data, call the `,c.jsx(t.code,{children:`new MetaTwitter()`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Inheritance`}),` — extends `,c.jsx(t.code,{children:`MetaManager`}),`, using the standard `,c.jsx(t.code,{children:`name`}),` attribute to manage tags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standard`}),` — comes with a predefined list of all primary `,c.jsx(t.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` protocol tags.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaTwitter } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()
`})}),`
`,c.jsx(t.h2,{id:`supported-tags`,children:`Supported Tags`}),`
`,c.jsxs(t.p,{children:[`Convenience methods cover `,c.jsx(t.code,{children:`twitter:card`}),`, `,c.jsx(t.code,{children:`twitter:site`}),`, `,c.jsx(t.code,{children:`twitter:creator`}),`, `,c.jsx(t.code,{children:`twitter:url`}),`, `,c.jsx(t.code,{children:`twitter:title`}),`, `,c.jsx(t.code,{children:`twitter:description`}),`, `,c.jsx(t.code,{children:`twitter:image`}),`. Other tags from `,c.jsx(t.code,{children:`MetaTwitterTag`}),` are available through the inherited `,c.jsx(t.code,{children:`get()`}),` and `,c.jsx(t.code,{children:`set()`}),` methods.`]}),`
`,c.jsx(t.h2,{id:`getters`,children:`Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCard(): MetaTwitterCard | ''`}),` — card type (`,c.jsx(t.code,{children:`'summary'`}),`, `,c.jsx(t.code,{children:`'summary_large_image'`}),`, `,c.jsx(t.code,{children:`'app'`}),`, `,c.jsx(t.code,{children:`'player'`}),`); `,c.jsx(t.code,{children:`''`}),` when unset.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSite(): string`}),` — @username of the website or brand account.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCreator(): string`}),` — @username of the content creator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(): string`}),` — page URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — card title.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — card description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — image URL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`setters`,children:`Setters`}),`
`,c.jsxs(t.p,{children:[`All setters update the tag in the DOM and return `,c.jsx(t.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCard(card: MetaTwitterCard | ''): this`}),` — card type; `,c.jsx(t.code,{children:`''`}),` clears the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSite(site: string): this`}),` — site @username.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCreator(creator: string): this`}),` — creator @username.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setTitle(title: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setDescription(description: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setImage(image: string): this`})}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaTwitter, MetaTwitterCard } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()

twitter
  .setCard(MetaTwitterCard.summaryLargeImage)
  .setSite('@mycompany')
  .setCreator('@author')
  .setTitle('Post Title')
  .setDescription('Brief description')
  .setUrl('https://example.com/post/1')
  .setImage('https://example.com/images/preview.jpg')

// For SSR
const html = twitter.html()
// '<meta name="twitter:card" content="summary_large_image">...'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};