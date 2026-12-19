import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useMeta - Meta tags management`}),`
`,c.jsx(n.h1,{id:`usemeta`,children:c.jsx(n.code,{children:`useMeta`})}),`
`,c.jsx(n.p,{children:`Composable for reactive management of meta tags (HTML, Open Graph, Twitter Card) with automatic DOM synchronization. Uses a singleton pattern where all components share the same meta state.`}),`
`,c.jsxs(n.p,{children:[`Prefer `,c.jsx(n.code,{children:`setTitle()`}),`, `,c.jsx(n.code,{children:`setDescription()`}),`, and the other `,c.jsx(n.code,{children:`set…`}),` methods when changing values. Direct writes to public refs are also supported: SSR metadata updates are synchronous, while browser changes are batched into one update.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`title: Ref<string>`}),` — reactive page title (without suffix).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: Ref<string>`}),` — reactive description meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyword: Ref<string>`}),` — reactive keywords meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image: Ref<string>`}),` — reactive image URL for Open Graph / Twitter Card.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`canonical: Ref<string>`}),` — reactive canonical URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`robots: Ref<MetaRobots>`}),` — reactive robots directive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`author: Ref<string>`}),` — reactive author meta tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`siteName: Ref<string>`}),` — reactive site name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHtmlMeta(): string`}),` — generates an HTML string for all meta tags (useful for SSR).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sync(): void`}),` — synchronizes all reactive values with the current state of `,c.jsx(n.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(): void`}),` — updates `,c.jsx(n.code,{children:`MetaStatic`}),` values with the current reactive state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateSsr(): void`}),` — updates `,c.jsx(n.code,{children:`MetaStatic`}),` values if the current environment is SSR (not a DOM runtime).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTitle(value: string): void`}),` — sets the page title.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKeywords(value: string): void`}),` — sets the keywords.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDescription(value: string): void`}),` — sets the page description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setImage(value: string): void`}),` — sets the image URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCanonical(value: string): void`}),` — sets the canonical URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRobots(value: MetaRobots): void`}),` — sets the robots directive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAuthor(value: string): void`}),` — sets the author.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSiteName(value: string): void`}),` — sets the site name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSuffix(suffix: string): Meta`}),` — sets the suffix for the page title and returns the `,c.jsx(n.code,{children:`Meta`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meta: Meta`}),` — the underlying `,c.jsx(n.code,{children:`Meta`}),` instance.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useMeta } from '@dxtmisha/functional'

const { setTitle, setDescription } = useMeta()

setTitle('My Page Title')
setDescription('Description of my cool page')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};