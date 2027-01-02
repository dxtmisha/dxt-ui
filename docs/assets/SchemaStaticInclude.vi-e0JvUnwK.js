import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/SchemaStaticInclude - Bộ dựng microdata schema.org`}),`
`,c.jsx(t.h1,{id:`lớp-schemastaticinclude`,children:`Lớp SchemaStaticInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SchemaStaticInclude`}),` tạo `,c.jsx(t.strong,{children:`microdata schema.org tĩnh`}),`: thuộc tính và thẻ ẩn. Lớp không giữ trạng thái và an toàn với SSR.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scope(type: SchemaType): SchemaList`}),` — bắt đầu một item theo kiểu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property(name: string): SchemaList`}),` — đánh dấu phần tử là thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item(name: string, type: SchemaType): SchemaList`}),` — thuộc tính chứa item lồng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meta(name, value?) / link(name, href?): SchemaList`}),` — thuộc tính của thẻ `,c.jsx(t.code,{children:`meta`}),` và `,c.jsx(t.code,{children:`link`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`renderMeta(name, value?) / renderLink(name, href?): VNode[]`}),` — chỉ kết xuất thẻ khi có giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url(term: string): string`}),` — địa chỉ schema.org đầy đủ của thuật ngữ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SchemaStaticInclude } from '@dxtmisha/constructor'

SchemaStaticInclude.scope('Brand') // { itemscope: '', itemtype: 'https://schema.org/Brand' }
SchemaStaticInclude.property('name') // { itemprop: 'name' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};