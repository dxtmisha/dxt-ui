import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma/Classes/FigmaUiMessenger - Trình nhắn tin UI`}),`
`,c.jsx(t.h1,{id:`lớp-figmauimessenger`,children:`Lớp FigmaUiMessenger`}),`
`,c.jsxs(t.p,{children:[`Trình nhắn tin cho phía UI Figma (frontend). Nó xử lý việc gửi tin nhắn đến plugin Figma và lắng nghe tin nhắn từ plugin bằng API `,c.jsx(t.code,{children:`postMessage`}),` của trình duyệt.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Kế thừa từ `,c.jsx(t.code,{children:`FigmaPostAbstract`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaUiMessenger } from '@dxtmisha/figma'

const messenger = new FigmaUiMessenger()
  .make()
  .add('plugin-update', (data) => console.log('Plugin:', data))
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức-tĩnh`,children:`Các phương thức tĩnh`}),`
`,c.jsx(t.h3,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsxs(t.p,{children:[`Trả về phiên bản đơn (singleton) của `,c.jsx(t.code,{children:`FigmaUiMessenger`}),` và tự động khởi tạo trình lắng nghe tin nhắn (`,c.jsx(t.code,{children:`make()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FigmaUiMessenger`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const messenger = FigmaUiMessenger.getInstance()
`})}),`
`,c.jsx(t.h3,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Đặt lại thực thể đơn (singleton) hiện tại của `,c.jsx(t.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`FigmaUiMessenger.reset()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình lắng nghe tin nhắn bằng sự kiện `,c.jsx(t.code,{children:`message`}),` của đối tượng `,c.jsx(t.code,{children:`window`}),`. Nên được gọi một lần để bắt đầu nhận tin nhắn từ plugin (backend).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.make()
`})}),`
`,c.jsx(t.h3,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:`Đăng ký một trình lắng nghe cho một loại tin nhắn cụ thể đến từ plugin (backend).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Mã định danh duy nhất cho loại tin nhắn cần lắng nghe.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (message: Message) => void`}),` — hàm sẽ thực thi khi có một tin nhắn phù hợp đến từ plugin.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.add('selection-changed', (data) => {
  renderSidebar(data.nodes)
})
`})}),`
`,c.jsx(t.h3,{id:`post`,children:c.jsx(t.code,{children:`post`})}),`
`,c.jsx(t.p,{children:`Gửi một tin nhắn đến phía backend của plugin Figma.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Mã định danh của tin nhắn (loại).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: Message`}),` — (Tùy chọn) Dữ liệu payload để gửi đến plugin.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.post('create-rectangles', { count: 5, color: '#FF0000' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};