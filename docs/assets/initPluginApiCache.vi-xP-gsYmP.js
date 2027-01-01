import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/initPluginApiCache - Khởi tạo bộ nhớ đệm API`}),`
`,c.jsx(r.h1,{id:`initpluginapicache`,children:c.jsx(r.code,{children:`initPluginApiCache`})}),`
`,c.jsxs(r.p,{children:[`Một hàm để cấu hình và khởi tạo hệ thống lưu trữ đệm API. Nó sử dụng bộ lưu trữ tích hợp của Nitro (`,c.jsx(r.code,{children:`useStorage`}),`) để lưu, lấy và xóa các mục trong bộ nhớ đệm. Nó cũng bao gồm việc xử lý lỗi thông qua `,c.jsx(r.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`storageKey: string`}),` (mặc định `,c.jsx(r.code,{children:`'Ui_ApiCache'`}),`) — Tiền tố khóa cho bộ lưu trữ Nitro.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cacheStepAgeClearOld?: number`}),` — Ngưỡng tuổi của bộ nhớ đệm để tự động xóa dữ liệu cũ.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initPluginApiCache } from '@dxtmisha/nitro-basic/plugin'

initPluginApiCache('my-custom-cache', 3600)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};