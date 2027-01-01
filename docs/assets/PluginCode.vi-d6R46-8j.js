import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginCode - Mã nguồn của tệp đang xử lý`}),`
`,c.jsx(t.h1,{id:`lớp-plugincode`,children:`Lớp PluginCode`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PluginCode`}),` bao `,c.jsx(t.strong,{children:`mã nguồn của một tệp`}),` trong plugin Vite: giữ bản gốc, bản đã sửa và cho phép chỉnh sửa theo chuỗi.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginCode(id, code)`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVue / isScss / isCss(): boolean`}),` — loại tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModified(): boolean`}),` — mã có khác bản gốc hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(pattern: string | RegExp, flags?: string): boolean`}),` — tìm trong mã.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đọc-và-sửa`,children:`Đọc và sửa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get() / getCode() / getId(): string`}),` — mã đã sửa, mã gốc, id tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code): this`}),` — đặt lại mã đã sửa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addStart(code) / addStartIfNone(code, pattern?)`}),` — thêm mã vào đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addAfterScript(code): this`}),` — thêm sau `,c.jsx(t.code,{children:`<script setup>`}),`, nếu không có thì thêm vào đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replace(pattern, replacement): this`}),` — thay thế đoạn mã.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginCode } from '@dxtmisha/constructor'

const code = new PluginCode('/src/App.vue', '<script setup>\\n<\/script>')

code.addAfterScript("import { ref } from 'vue'")
code.isModified() // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};