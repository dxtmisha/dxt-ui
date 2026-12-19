import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/MetaManager - Meta Tag Management`}),`
`,c.jsx(n.h1,{id:`metamanager-class`,children:`MetaManager Class`}),`
`,c.jsx(n.p,{children:`A base generic class for synchronizing HTML document meta tags. Reads existing tags from the DOM on initialization and provides a unified interface for reading and writing them.`}),`
`,c.jsxs(n.p,{children:[`This class is the parent of `,c.jsx(n.code,{children:`MetaOg`}),`, `,c.jsx(n.code,{children:`MetaTwitter`}),`, and `,c.jsx(n.code,{children:`Meta`}),`.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class can be instantiated directly via `,c.jsx(n.code,{children:`new MetaManager(listMeta, isProperty)`}),` or extended by subclasses (`,c.jsx(n.code,{children:`MetaOg`}),`, `,c.jsx(n.code,{children:`MetaTwitter`}),`, `,c.jsx(n.code,{children:`Meta`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listMeta: T`}),` — a list of meta tag names managed by this instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isProperty?: boolean`}),` — determines the attribute used: `,c.jsx(n.code,{children:`true`}),` for `,c.jsx(n.code,{children:`property`}),` (Open Graph), `,c.jsx(n.code,{children:`false`}),` for `,c.jsx(n.code,{children:`name`}),` (standard tags). Default: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MetaManager } from '@dxtmisha/functional-basic'

// Extension example
class MyMeta extends MetaManager<string[]> {
  constructor() {
    super(['description', 'keywords'])
  }
}

const myMeta = new MyMeta()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(name): string`}),` — returns the content of a tag by name. Returns `,c.jsx(n.code,{children:`''`}),` if not set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItems(): MetaList<T>`}),` — returns an object with all tags: `,c.jsx(n.code,{children:`{ [name]: content }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListMeta(): T`}),` — returns the list of managed tag names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(name, content): this`}),` — sets the tag in the DOM (creates if not found). Supports chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByList(metaList): this`}),` — sets multiple tags from an object. Supports chaining.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`html-generation`,children:`HTML Generation`}),`
`,c.jsx(n.h3,{id:`html-string`,children:c.jsx(n.code,{children:`html(): string`})}),`
`,c.jsxs(n.p,{children:[`Generates an HTML string for all managed tags that have content (escaping attributes via `,c.jsx(n.code,{children:`encodeAttribute`}),` and rendering `,c.jsx(n.code,{children:`canonical`}),` as `,c.jsx(n.code,{children:`<link rel="canonical" href="...">`}),`). Used for SSR.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`manager.set('description', 'My description').set('keywords', 'vue, typescript')

manager.html()
// '<meta name="description" content="My description"><meta name="keywords" content="vue, typescript">'
`})}),`
`,c.jsx(n.h3,{id:`protected-tohtmltitletitle-string-string`,children:c.jsx(n.code,{children:`protected toHtmlTitle(title: string): string`})}),`
`,c.jsxs(n.p,{children:[`Protected helper that encodes HTML special characters (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`) in a title string via `,c.jsx(n.code,{children:`encodeLiteAttribute`}),` while preserving quotes.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};