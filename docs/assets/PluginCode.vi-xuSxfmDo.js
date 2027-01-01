import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PluginCode - Mã nguồn của tệp đang xử lý`}),`
`,c.jsx(n.h1,{id:`lớp-plugincode`,children:`Lớp PluginCode`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PluginCode`}),` bao `,c.jsx(n.strong,{children:`mã nguồn của một tệp`}),` trong plugin Vite: giữ bản gốc, bản đã sửa và cho phép chỉnh sửa theo chuỗi.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginCode(id, code)`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVue / isScss / isCss(): boolean`}),` — loại tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModified(): boolean`}),` — mã có khác bản gốc hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(pattern: string | RegExp, flags?: string): boolean`}),` — tìm trong mã.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đọc-và-sửa`,children:`Đọc và sửa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get() / getCode() / getId(): string`}),` — mã đã sửa, mã gốc, id tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code): this`}),` — đặt lại mã đã sửa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addStart(code) / addStartIfNone(code, pattern?)`}),` — thêm mã vào đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addAfterScript(code): this`}),` — thêm sau `,c.jsx(n.code,{children:`<script setup>`}),`, nếu không có thì thêm vào đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replace(pattern, replacement): this`}),` — thay thế đoạn mã.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginCode } from '@dxtmisha/constructor'

const code = new PluginCode('/src/App.vue', '<script setup>\\n<\/script>')

code.addAfterScript("import { ref } from 'vue'")
code.isModified() // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};