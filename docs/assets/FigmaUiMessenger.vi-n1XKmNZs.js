import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma/Classes/FigmaUiMessenger - Trình nhắn tin UI`}),`
`,c.jsx(n.h1,{id:`lớp-figmauimessenger`,children:`Lớp FigmaUiMessenger`}),`
`,c.jsxs(n.p,{children:[`Trình nhắn tin cho phía UI Figma (frontend). Nó xử lý việc gửi tin nhắn đến plugin Figma và lắng nghe tin nhắn từ plugin bằng API `,c.jsx(n.code,{children:`postMessage`}),` của trình duyệt.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Kế thừa từ `,c.jsx(n.code,{children:`FigmaPostAbstract`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaUiMessenger } from '@dxtmisha/figma'

const messenger = new FigmaUiMessenger()
  .make()
  .add('plugin-update', (data) => console.log('Plugin:', data))
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức-tĩnh`,children:`Các phương thức tĩnh`}),`
`,c.jsx(n.h3,{id:`getinstance`,children:c.jsx(n.code,{children:`getInstance`})}),`
`,c.jsxs(n.p,{children:[`Trả về phiên bản đơn (singleton) của `,c.jsx(n.code,{children:`FigmaUiMessenger`}),` và tự động khởi tạo trình lắng nghe tin nhắn (`,c.jsx(n.code,{children:`make()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FigmaUiMessenger`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const messenger = FigmaUiMessenger.getInstance()
`})}),`
`,c.jsx(n.h3,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Đặt lại thực thể đơn (singleton) hiện tại của `,c.jsx(n.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`FigmaUiMessenger.reset()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình lắng nghe tin nhắn bằng sự kiện `,c.jsx(n.code,{children:`message`}),` của đối tượng `,c.jsx(n.code,{children:`window`}),`. Nên được gọi một lần để bắt đầu nhận tin nhắn từ plugin (backend).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.make()
`})}),`
`,c.jsx(n.h3,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:`Đăng ký một trình lắng nghe cho một loại tin nhắn cụ thể đến từ plugin (backend).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Mã định danh duy nhất cho loại tin nhắn cần lắng nghe.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (message: Message) => void`}),` — hàm sẽ thực thi khi có một tin nhắn phù hợp đến từ plugin.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.add('selection-changed', (data) => {
  renderSidebar(data.nodes)
})
`})}),`
`,c.jsx(n.h3,{id:`post`,children:c.jsx(n.code,{children:`post`})}),`
`,c.jsx(n.p,{children:`Gửi một tin nhắn đến phía backend của plugin Figma.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Mã định danh của tin nhắn (loại).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: Message`}),` — (Tùy chọn) Dữ liệu payload để gửi đến plugin.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.post('create-rectangles', { count: 5, color: '#FF0000' })
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};