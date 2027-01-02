import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/EffectScopeGlobal - Phạm vi hiệu ứng toàn cục`}),`
`,c.jsx(t.h1,{id:`lớp-effectscopeglobal`,children:`Lớp EffectScopeGlobal`}),`
`,c.jsxs(t.p,{children:[`Điểm truy cập tĩnh để chạy hiệu ứng trong phạm vi Vue tách rời được tạo lười. Phạm vi được lưu qua `,c.jsx(t.code,{children:`ServerStorage`}),`; quyền sở hữu SSR phụ thuộc ngữ cảnh yêu cầu đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phạm vi lười`}),` — tạo khi gọi `,c.jsx(t.code,{children:`run()`}),` lần đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng đời tách rời`}),` — dừng phạm vi thành phần gọi không dừng các hiệu ứng này.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giữ kết quả`}),` — kết quả và lỗi callback được chuyển về bên gọi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo `,c.jsx(t.code,{children:`ServerStorage`}),` bằng ngữ cảnh yêu cầu hiện tại trước khi dùng SSR. Lớp không có phương thức dừng; callback nên trả hàm dọn dẹp khi bên gọi cần dừng riêng. Công việc bất đồng bộ sau `,c.jsx(t.code,{children:`await`}),` không tự thuộc phạm vi.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EffectScopeGlobal } from '@dxtmisha/functional'
import { ref, watch } from 'vue'

const source = /*#__PURE__*/ ref(0)
const observed = /*#__PURE__*/ ref(0)
const stop = /*#__PURE__*/ EffectScopeGlobal.run(() => watch(source, value => {
  observed.value = value
}))
stop?.()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thực-thi-hiệu-ứng`,children:`Thực thi hiệu ứng`}),`
`,c.jsx(t.h4,{id:`run`,children:c.jsx(t.code,{children:`run`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`run<T>(fn: () => T): T | undefined`})}),`
`,c.jsx(t.p,{children:`Chạy callback đồng bộ trong phạm vi hiệu ứng tách rời đã lưu và trả kết quả.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fn: () => T`}),` — Callback chạy trong phạm vi tách rời.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`T | undefined`}),` — Kết quả callback hoặc undefined khi phạm vi đã lưu không hoạt động.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ EffectScopeGlobal.run(() => 0)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};