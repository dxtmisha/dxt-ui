import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMake - Động cơ tạo và lưu bộ nhớ đệm kiểu cho AI`}),`
`,c.jsx(n.h1,{id:`lớp-designtypesmake`,children:`Lớp DesignTypesMake`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignTypesMake`}),` là một động cơ hiệu suất cao dùng để quét các tệp khai báo TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`), theo dõi thay đổi bằng mã băm MD5, loại bỏ mã mẫu thừa và tạo ra tệp kiểu hợp nhất `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm theo MD5`}),` — Tính toán mã băm của tệp khai báo và lưu kết quả tối ưu hóa của AI vào thư mục `,c.jsx(n.code,{children:`ai-types-list/`}),`, tránh các cuộc gọi API tốn kém và lặp lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm sạch khai báo thông minh`}),` — Loại bỏ các import nội bộ, tham chiếu vòng và chú thích thừa, chuẩn hóa thành các hợp đồng kiểu rõ ràng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bổ sung ngữ cảnh mã JS`}),` — Quét và kết hợp các tệp mã nguồn JavaScript tương ứng để cung cấp ngữ cảnh thực thi cho mô hình AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất thành một tệp duy nhất`}),` — Gộp hàng chục tệp `,c.jsx(n.code,{children:`.d.ts`}),` phân mảnh thành một tài liệu `,c.jsx(n.code,{children:`ai-types.md`}),` gọn gàng, dễ điều hướng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — thực thể AI client để tối ưu hóa khai báo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — đường dẫn thư mục khai báo đầu vào (mặc định `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — đường dẫn thư mục JavaScript đã biên dịch (mặc định `,c.jsx(n.code,{children:`PropertiesConfig.getDistDir()`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`getfullcontent-string`,children:c.jsx(n.code,{children:`getFullContent(): string`})}),`
`,c.jsx(n.p,{children:`Trả về nội dung định nghĩa kiểu đã được kết hợp và tối ưu hóa trên toàn bộ dự án.`}),`
`,c.jsx(n.h3,{id:`getfulljscontent-string`,children:c.jsx(n.code,{children:`getFullJsContent(): string`})}),`
`,c.jsx(n.p,{children:`Trả về nội dung JavaScript kết hợp từ tất cả các tệp nguồn được lọc.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(n.p,{children:[`Thực thi toàn bộ quy trình sinh mã bao gồm kiểm tra bộ nhớ đệm, xử lý qua AI và lưu tệp `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(n.h3,{id:`makesave-this`,children:c.jsx(n.code,{children:`makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Tổng hợp các định nghĩa kiểu cuối cùng và lưu trực tiếp vào tệp `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)

await makeTypes.make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};