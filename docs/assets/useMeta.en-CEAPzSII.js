import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useMeta - Meta tags management`}),`
`,c.jsx(t.h1,{id:`usemeta`,children:c.jsx(t.code,{children:`useMeta`})}),`
`,c.jsx(t.p,{children:`Composable for reactive management of meta tags (HTML, Open Graph, Twitter Card) with automatic DOM synchronization. Uses a singleton pattern where all components share the same meta state.`}),`
`,c.jsxs(t.p,{children:[`Prefer `,c.jsx(t.code,{children:`setTitle()`}),`, `,c.jsx(t.code,{children:`setDescription()`}),`, and the other `,c.jsx(t.code,{children:`set…`}),` methods when changing values. Direct writes to public refs are also supported: SSR metadata updates are synchronous, while browser changes are batched into one update.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`title: Ref<string>`}),` — reactive page title (without suffix).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: Ref<string>`}),` — reactive description meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyword: Ref<string>`}),` — reactive keywords meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image: Ref<string>`}),` — reactive image URL for Open Graph / Twitter Card.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`canonical: Ref<string>`}),` — reactive canonical URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`robots: Ref<MetaRobots>`}),` — reactive robots directive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`author: Ref<string>`}),` — reactive author meta tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`siteName: Ref<string>`}),` — reactive site name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHtmlMeta(): string`}),` — generates an HTML string for all meta tags (useful for SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sync(): void`}),` — synchronizes all reactive values with the current state of `,c.jsx(t.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(): void`}),` — updates `,c.jsx(t.code,{children:`MetaStatic`}),` values with the current reactive state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateSsr(): void`}),` — updates `,c.jsx(t.code,{children:`MetaStatic`}),` values if the current environment is SSR (not a DOM runtime).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(value: string): void`}),` — sets the page title.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(value: string): void`}),` — sets the keywords.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(value: string): void`}),` — sets the page description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(value: string): void`}),` — sets the image URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(value: string): void`}),` — sets the canonical URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(value: MetaRobots): void`}),` — sets the robots directive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(value: string): void`}),` — sets the author.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(value: string): void`}),` — sets the site name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix: string): Meta`}),` — sets the suffix for the page title and returns the `,c.jsx(t.code,{children:`Meta`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meta: Meta`}),` — the underlying `,c.jsx(t.code,{children:`Meta`}),` instance.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useMeta } from '@dxtmisha/functional'

const { setTitle, setDescription } = useMeta()

setTitle('My Page Title')
setDescription('Description of my cool page')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};