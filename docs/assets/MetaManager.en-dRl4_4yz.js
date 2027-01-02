import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/MetaManager - Meta Tag Management`}),`
`,c.jsx(t.h1,{id:`metamanager-class`,children:`MetaManager Class`}),`
`,c.jsx(t.p,{children:`A base generic class for synchronizing HTML document meta tags. Reads existing tags from the DOM on initialization and provides a unified interface for reading and writing them.`}),`
`,c.jsxs(t.p,{children:[`This class is the parent of `,c.jsx(t.code,{children:`MetaOg`}),`, `,c.jsx(t.code,{children:`MetaTwitter`}),`, and `,c.jsx(t.code,{children:`Meta`}),`.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class can be instantiated directly via `,c.jsx(t.code,{children:`new MetaManager(listMeta, isProperty)`}),` or extended by subclasses (`,c.jsx(t.code,{children:`MetaOg`}),`, `,c.jsx(t.code,{children:`MetaTwitter`}),`, `,c.jsx(t.code,{children:`Meta`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listMeta: T`}),` — a list of meta tag names managed by this instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isProperty?: boolean`}),` — determines the attribute used: `,c.jsx(t.code,{children:`true`}),` for `,c.jsx(t.code,{children:`property`}),` (Open Graph), `,c.jsx(t.code,{children:`false`}),` for `,c.jsx(t.code,{children:`name`}),` (standard tags). Default: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MetaManager } from '@dxtmisha/functional-basic'

// Extension example
class MyMeta extends MetaManager<string[]> {
  constructor() {
    super(['description', 'keywords'])
  }
}

const myMeta = new MyMeta()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(name): string`}),` — returns the content of a tag by name. Returns `,c.jsx(t.code,{children:`''`}),` if not set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItems(): MetaList<T>`}),` — returns an object with all tags: `,c.jsx(t.code,{children:`{ [name]: content }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListMeta(): T`}),` — returns the list of managed tag names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(name, content): this`}),` — sets the tag in the DOM (creates if not found). Supports chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByList(metaList): this`}),` — sets multiple tags from an object. Supports chaining.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`html-generation`,children:`HTML Generation`}),`
`,c.jsx(t.h3,{id:`html-string`,children:c.jsx(t.code,{children:`html(): string`})}),`
`,c.jsxs(t.p,{children:[`Generates an HTML string for all managed tags that have content (escaping attributes via `,c.jsx(t.code,{children:`encodeAttribute`}),` and rendering `,c.jsx(t.code,{children:`canonical`}),` as `,c.jsx(t.code,{children:`<link rel="canonical" href="...">`}),`). Used for SSR.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`manager.set('description', 'My description').set('keywords', 'vue, typescript')

manager.html()
// '<meta name="description" content="My description"><meta name="keywords" content="vue, typescript">'
`})}),`
`,c.jsx(t.h3,{id:`protected-tohtmltitletitle-string-string`,children:c.jsx(t.code,{children:`protected toHtmlTitle(title: string): string`})}),`
`,c.jsxs(t.p,{children:[`Protected helper that encodes HTML special characters (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`) in a title string via `,c.jsx(t.code,{children:`encodeLiteAttribute`}),` while preserving quotes.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};