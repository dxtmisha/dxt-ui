import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/MetaTwitter - Twitter Card Meta Tags`}),`
`,c.jsx(n.h1,{id:`metatwitter-class`,children:`MetaTwitter Class`}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`MetaManager`}),`. Manages `,c.jsx(n.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` meta tags — used by Twitter/X to generate cards when sharing links.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To manage Twitter Card data, call the `,c.jsx(n.code,{children:`new MetaTwitter()`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Inheritance`}),` — extends `,c.jsx(n.code,{children:`MetaManager`}),`, using the standard `,c.jsx(n.code,{children:`name`}),` attribute to manage tags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standard`}),` — comes with a predefined list of all primary `,c.jsx(n.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` protocol tags.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaTwitter } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()
`})}),`
`,c.jsx(n.h2,{id:`supported-tags`,children:`Supported Tags`}),`
`,c.jsxs(n.p,{children:[`Convenience methods cover `,c.jsx(n.code,{children:`twitter:card`}),`, `,c.jsx(n.code,{children:`twitter:site`}),`, `,c.jsx(n.code,{children:`twitter:creator`}),`, `,c.jsx(n.code,{children:`twitter:url`}),`, `,c.jsx(n.code,{children:`twitter:title`}),`, `,c.jsx(n.code,{children:`twitter:description`}),`, `,c.jsx(n.code,{children:`twitter:image`}),`. Other tags from `,c.jsx(n.code,{children:`MetaTwitterTag`}),` are available through the inherited `,c.jsx(n.code,{children:`get()`}),` and `,c.jsx(n.code,{children:`set()`}),` methods.`]}),`
`,c.jsx(n.h2,{id:`getters`,children:`Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCard(): MetaTwitterCard | ''`}),` — card type (`,c.jsx(n.code,{children:`'summary'`}),`, `,c.jsx(n.code,{children:`'summary_large_image'`}),`, `,c.jsx(n.code,{children:`'app'`}),`, `,c.jsx(n.code,{children:`'player'`}),`); `,c.jsx(n.code,{children:`''`}),` when unset.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSite(): string`}),` — @username of the website or brand account.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCreator(): string`}),` — @username of the content creator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(): string`}),` — page URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — card title.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — card description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — image URL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`setters`,children:`Setters`}),`
`,c.jsxs(n.p,{children:[`All setters update the tag in the DOM and return `,c.jsx(n.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCard(card: MetaTwitterCard | ''): this`}),` — card type; `,c.jsx(n.code,{children:`''`}),` clears the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSite(site: string): this`}),` — site @username.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCreator(creator: string): this`}),` — creator @username.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setTitle(title: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setDescription(description: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setImage(image: string): this`})}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaTwitter, MetaTwitterCard } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};