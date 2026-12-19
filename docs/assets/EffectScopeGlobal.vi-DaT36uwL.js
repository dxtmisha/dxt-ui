import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/EffectScopeGlobal - Phạm vi hiệu ứng toàn cục`}),`
`,c.jsx(n.h1,{id:`lớp-effectscopeglobal`,children:`Lớp EffectScopeGlobal`}),`
`,c.jsxs(n.p,{children:[`Điểm truy cập tĩnh để chạy hiệu ứng trong phạm vi Vue tách rời được tạo lười. Phạm vi được lưu qua `,c.jsx(n.code,{children:`ServerStorage`}),`; quyền sở hữu SSR phụ thuộc ngữ cảnh yêu cầu đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phạm vi lười`}),` — tạo khi gọi `,c.jsx(n.code,{children:`run()`}),` lần đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng đời tách rời`}),` — dừng phạm vi thành phần gọi không dừng các hiệu ứng này.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giữ kết quả`}),` — kết quả và lỗi callback được chuyển về bên gọi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Khởi tạo `,c.jsx(n.code,{children:`ServerStorage`}),` bằng ngữ cảnh yêu cầu hiện tại trước khi dùng SSR. Lớp không có phương thức dừng; callback nên trả hàm dọn dẹp khi bên gọi cần dừng riêng. Công việc bất đồng bộ sau `,c.jsx(n.code,{children:`await`}),` không tự thuộc phạm vi.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EffectScopeGlobal } from '@dxtmisha/functional'
import { ref, watch } from 'vue'

const source = /*#__PURE__*/ ref(0)
const observed = /*#__PURE__*/ ref(0)
const stop = /*#__PURE__*/ EffectScopeGlobal.run(() => watch(source, value => {
  observed.value = value
}))
stop?.()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thực-thi-hiệu-ứng`,children:`Thực thi hiệu ứng`}),`
`,c.jsx(n.h4,{id:`run`,children:c.jsx(n.code,{children:`run`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`run<T>(fn: () => T): T | undefined`})}),`
`,c.jsx(n.p,{children:`Chạy callback đồng bộ trong phạm vi hiệu ứng tách rời đã lưu và trả kết quả.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fn: () => T`}),` — Callback chạy trong phạm vi tách rời.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`T | undefined`}),` — Kết quả callback hoặc undefined khi phạm vi đã lưu không hoạt động.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ EffectScopeGlobal.run(() => 0)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};