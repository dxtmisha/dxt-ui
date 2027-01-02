import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/GitIgnore - Quản lý .gitignore`}),`
`,c.jsx(t.h1,{id:`lớp-gitignore`,children:`Lớp GitIgnore`}),`
`,c.jsxs(t.p,{children:[`Lớp tiện ích để quản lý và cập nhật các mục trong tệp `,c.jsx(t.code,{children:`.gitignore`}),`. Cho phép cấu hình linh hoạt các đường dẫn và tiêu đề nhận xét thông qua chuỗi phương thức và ghi dữ liệu an toàn thông qua việc gọi `,c.jsx(t.code,{children:`make()`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa đường dẫn`}),` — tự động cắt khoảng trắng, loại bỏ chuỗi rỗng và loại bỏ các đường dẫn trùng lặp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chèn an toàn`}),` — kiểm tra các mục hiện có dựa trên đường dẫn mới mà bỏ qua sự khác biệt về dấu gạch chéo để ngăn chặn trùng lặp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêu đề bình luận`}),` — tùy chọn thêm tiêu đề bình luận `,c.jsx(t.code,{children:`# <comment>`}),` phía trên các mục mới mà không làm trùng lặp tiêu đề đã tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`API biến đổi trạng thái`}),` — quản lý đường dẫn (`,c.jsx(t.code,{children:`addPaths`}),`, `,c.jsx(t.code,{children:`setPaths`}),`), nhận xét (`,c.jsx(t.code,{children:`setComment`}),`), và đường dẫn tệp đích (`,c.jsx(t.code,{children:`setGitignorePath`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức-chính`,children:`Phương thức chính`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Tạo và ghi các đường dẫn vào tệp `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu các mục mới đã được ghi vào tệp, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore([
  'ai-prompt.md',
  'ai-packages-types'
], 'AI Resources').make()
`})}),`
`,c.jsx(t.h3,{id:`các-phương-thức-thay-đổi-trạng-thái`,children:`Các phương thức thay đổi trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPaths(paths: string | string[]): this`}),` — thêm đường dẫn vào danh sách hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPaths(paths: string | string[]): this`}),` — thay thế danh sách đường dẫn hiện tại bằng tập hợp mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPaths(): string[]`}),` — trả về mảng đường dẫn hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setComment(comment?: string): this`}),` — đặt tiêu đề bình luận cho phần được thêm vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComment(): string | undefined`}),` — trả về tiêu đề bình luận hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setGitignorePath(path: PropertiesFilePath): this`}),` — đặt đường dẫn tệp `,c.jsx(t.code,{children:`.gitignore`}),` đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGitignorePath(): PropertiesFilePath`}),` — trả về đường dẫn tệp `,c.jsx(t.code,{children:`.gitignore`}),` hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContent(): string`}),` — đọc và lưu vào bộ nhớ cache nội dung tệp `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContent(): this`}),` — đặt lại nội dung đã lưu trong bộ nhớ cache.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ chuỗi phương thức:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitIgnore } from '@dxtmisha/scripts'

new GitIgnore()
  .addPaths(['dist', 'temp'])
  .addPaths('coverage')
  .setComment('Build Outputs')
  .make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};