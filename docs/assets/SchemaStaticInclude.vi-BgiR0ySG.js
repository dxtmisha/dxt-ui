import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/SchemaStaticInclude - Bộ dựng microdata schema.org`}),`
`,c.jsx(n.h1,{id:`lớp-schemastaticinclude`,children:`Lớp SchemaStaticInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SchemaStaticInclude`}),` tạo `,c.jsx(n.strong,{children:`microdata schema.org tĩnh`}),`: thuộc tính và thẻ ẩn. Lớp không giữ trạng thái và an toàn với SSR.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scope(type: SchemaType): SchemaList`}),` — bắt đầu một item theo kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property(name: string): SchemaList`}),` — đánh dấu phần tử là thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item(name: string, type: SchemaType): SchemaList`}),` — thuộc tính chứa item lồng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meta(name, value?) / link(name, href?): SchemaList`}),` — thuộc tính của thẻ `,c.jsx(n.code,{children:`meta`}),` và `,c.jsx(n.code,{children:`link`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`renderMeta(name, value?) / renderLink(name, href?): VNode[]`}),` — chỉ kết xuất thẻ khi có giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url(term: string): string`}),` — địa chỉ schema.org đầy đủ của thuật ngữ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SchemaStaticInclude } from '@dxtmisha/constructor'

SchemaStaticInclude.scope('Brand') // { itemscope: '', itemtype: 'https://schema.org/Brand' }
SchemaStaticInclude.property('name') // { itemprop: 'name' }
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};