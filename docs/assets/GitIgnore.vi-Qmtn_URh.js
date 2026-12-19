import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/GitIgnore - Quản lý .gitignore`}),`
`,c.jsx(n.h1,{id:`lớp-gitignore`,children:`Lớp GitIgnore`}),`
`,c.jsxs(n.p,{children:[`Lớp tiện ích để quản lý và cập nhật các mục trong tệp `,c.jsx(n.code,{children:`.gitignore`}),`. Cho phép cấu hình linh hoạt các đường dẫn và tiêu đề nhận xét thông qua chuỗi phương thức và ghi dữ liệu an toàn thông qua việc gọi `,c.jsx(n.code,{children:`make()`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa đường dẫn`}),` — tự động cắt khoảng trắng, loại bỏ chuỗi rỗng và loại bỏ các đường dẫn trùng lặp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chèn an toàn`}),` — kiểm tra các mục hiện có dựa trên đường dẫn mới mà bỏ qua sự khác biệt về dấu gạch chéo để ngăn chặn trùng lặp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêu đề bình luận`}),` — tùy chọn thêm tiêu đề bình luận `,c.jsx(n.code,{children:`# <comment>`}),` phía trên các mục mới mà không làm trùng lặp tiêu đề đã tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`API biến đổi trạng thái`}),` — quản lý đường dẫn (`,c.jsx(n.code,{children:`addPaths`}),`, `,c.jsx(n.code,{children:`setPaths`}),`), nhận xét (`,c.jsx(n.code,{children:`setComment`}),`), và đường dẫn tệp đích (`,c.jsx(n.code,{children:`setGitignorePath`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức-chính`,children:`Phương thức chính`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Tạo và ghi các đường dẫn vào tệp `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu các mục mới đã được ghi vào tệp, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore([
  'ai-prompt.md',
  'ai-packages-types'
], 'AI Resources').make()
`})}),`
`,c.jsx(n.h3,{id:`các-phương-thức-thay-đổi-trạng-thái`,children:`Các phương thức thay đổi trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPaths(paths: string | string[]): this`}),` — thêm đường dẫn vào danh sách hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPaths(paths: string | string[]): this`}),` — thay thế danh sách đường dẫn hiện tại bằng tập hợp mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPaths(): string[]`}),` — trả về mảng đường dẫn hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setComment(comment?: string): this`}),` — đặt tiêu đề bình luận cho phần được thêm vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComment(): string | undefined`}),` — trả về tiêu đề bình luận hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setGitignorePath(path: PropertiesFilePath): this`}),` — đặt đường dẫn tệp `,c.jsx(n.code,{children:`.gitignore`}),` đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGitignorePath(): PropertiesFilePath`}),` — trả về đường dẫn tệp `,c.jsx(n.code,{children:`.gitignore`}),` hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContent(): string`}),` — đọc và lưu vào bộ nhớ cache nội dung tệp `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContent(): this`}),` — đặt lại nội dung đã lưu trong bộ nhớ cache.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ chuỗi phương thức:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore()
  .addPaths(['dist', 'temp'])
  .addPaths('coverage')
  .setComment('Build Outputs')
  .make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};