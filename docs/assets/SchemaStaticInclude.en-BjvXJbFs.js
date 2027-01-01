import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/SchemaStaticInclude - Schema.org microdata builders`}),`
`,c.jsx(t.h1,{id:`schemastaticinclude-class`,children:`SchemaStaticInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SchemaStaticInclude`}),` class builds `,c.jsx(t.strong,{children:`static schema.org microdata`}),`: attributes and hidden tags. It is stateless and SSR-safe.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`attributes`,children:`Attributes`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scope(type: SchemaType): SchemaList`}),` — starts an item of the type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property(name: string): SchemaList`}),` — marks an element as a property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item(name: string, type: SchemaType): SchemaList`}),` — property with a nested item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meta(name, value?) / link(name, href?): SchemaList`}),` — attributes of `,c.jsx(t.code,{children:`meta`}),` and `,c.jsx(t.code,{children:`link`}),` tags.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`renderMeta(name, value?) / renderLink(name, href?): VNode[]`}),` — render the tag only when there is a value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url(term: string): string`}),` — full schema.org address of a term.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SchemaStaticInclude } from '@dxtmisha/constructor'

SchemaStaticInclude.scope('Brand') // { itemscope: '', itemtype: 'https://schema.org/Brand' }
SchemaStaticInclude.property('name') // { itemprop: 'name' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};