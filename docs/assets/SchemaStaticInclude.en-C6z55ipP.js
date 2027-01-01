import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/SchemaStaticInclude - Schema.org microdata builders`}),`
`,c.jsx(n.h1,{id:`schemastaticinclude-class`,children:`SchemaStaticInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SchemaStaticInclude`}),` class builds `,c.jsx(n.strong,{children:`static schema.org microdata`}),`: attributes and hidden tags. It is stateless and SSR-safe.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`attributes`,children:`Attributes`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scope(type: SchemaType): SchemaList`}),` — starts an item of the type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property(name: string): SchemaList`}),` — marks an element as a property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item(name: string, type: SchemaType): SchemaList`}),` — property with a nested item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meta(name, value?) / link(name, href?): SchemaList`}),` — attributes of `,c.jsx(n.code,{children:`meta`}),` and `,c.jsx(n.code,{children:`link`}),` tags.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`renderMeta(name, value?) / renderLink(name, href?): VNode[]`}),` — render the tag only when there is a value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url(term: string): string`}),` — full schema.org address of a term.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SchemaStaticInclude } from '@dxtmisha/constructor'

SchemaStaticInclude.scope('Brand') // { itemscope: '', itemtype: 'https://schema.org/Brand' }
SchemaStaticInclude.property('name') // { itemprop: 'name' }
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};