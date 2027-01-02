import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPromptScreenshot - Mục ảnh chụp trong AI prompt`}),`
`,c.jsx(t.h1,{id:`lớp-libraryaipromptscreenshot`,children:`Lớp LibraryAiPromptScreenshot`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryAiPromptScreenshot`}),` tạo `,c.jsx(t.strong,{children:`phần tham chiếu trực quan`}),` của AI prompt: liệt kê ảnh chụp kèm mô tả từ `,c.jsx(t.code,{children:`screenshot.json`}),` và sao chép tệp HTML, CSS của trang trưng bày vào thư mục kiểu ở gốc.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new LibraryAiPromptScreenshot(dir?, projectName?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — các đoạn đường dẫn tới thư mục gói.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`projectName: string`}),` — tên gói dùng cho thư mục đích, mặc định `,c.jsx(t.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isScreenshot(): boolean`}),` — thư mục ảnh chụp có tồn tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string | undefined`}),` — trả về mục markdown và sao chép tệp trưng bày.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptScreenshot } from '@dxtmisha/scripts'

const screenshot = new LibraryAiPromptScreenshot(['packages', 'd1'], '@dxtmisha/d1')

if (screenshot.isScreenshot()) {
  const section = screenshot.make()
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};