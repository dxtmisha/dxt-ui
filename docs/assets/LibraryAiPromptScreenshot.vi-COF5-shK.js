import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPromptScreenshot - Mục ảnh chụp trong AI prompt`}),`
`,c.jsx(n.h1,{id:`lớp-libraryaipromptscreenshot`,children:`Lớp LibraryAiPromptScreenshot`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryAiPromptScreenshot`}),` tạo `,c.jsx(n.strong,{children:`phần tham chiếu trực quan`}),` của AI prompt: liệt kê ảnh chụp kèm mô tả từ `,c.jsx(n.code,{children:`screenshot.json`}),` và sao chép tệp HTML, CSS của trang trưng bày vào thư mục kiểu ở gốc.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new LibraryAiPromptScreenshot(dir?, projectName?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — các đoạn đường dẫn tới thư mục gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`projectName: string`}),` — tên gói dùng cho thư mục đích, mặc định `,c.jsx(n.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isScreenshot(): boolean`}),` — thư mục ảnh chụp có tồn tại hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string | undefined`}),` — trả về mục markdown và sao chép tệp trưng bày.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptScreenshot } from '@dxtmisha/scripts'

const screenshot = new LibraryAiPromptScreenshot(['packages', 'd1'], '@dxtmisha/d1')

if (screenshot.isScreenshot()) {
  const section = screenshot.make()
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};