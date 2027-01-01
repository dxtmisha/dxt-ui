import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMake - Động cơ tạo và lưu bộ nhớ đệm kiểu cho AI`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesmake`,children:`Lớp DesignTypesMake`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypesMake`}),` là một động cơ hiệu suất cao dùng để quét các tệp khai báo TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`), theo dõi thay đổi bằng mã băm MD5, loại bỏ mã mẫu thừa và tạo ra tệp kiểu hợp nhất `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm theo MD5`}),` — Tính toán mã băm của tệp khai báo và lưu kết quả tối ưu hóa của AI vào thư mục `,c.jsx(t.code,{children:`ai-types-list/`}),`, tránh các cuộc gọi API tốn kém và lặp lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Làm sạch khai báo thông minh`}),` — Loại bỏ các import nội bộ, tham chiếu vòng và chú thích thừa, chuẩn hóa thành các hợp đồng kiểu rõ ràng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bổ sung ngữ cảnh mã JS`}),` — Quét và kết hợp các tệp mã nguồn JavaScript tương ứng để cung cấp ngữ cảnh thực thi cho mô hình AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất thành một tệp duy nhất`}),` — Gộp hàng chục tệp `,c.jsx(t.code,{children:`.d.ts`}),` phân mảnh thành một tài liệu `,c.jsx(t.code,{children:`ai-types.md`}),` gọn gàng, dễ điều hướng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — thực thể AI client để tối ưu hóa khai báo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — đường dẫn thư mục khai báo đầu vào (mặc định `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — đường dẫn thư mục JavaScript đã biên dịch (mặc định `,c.jsx(t.code,{children:`PropertiesConfig.getDistDir()`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`getfullcontent-string`,children:c.jsx(t.code,{children:`getFullContent(): string`})}),`
`,c.jsx(t.p,{children:`Trả về nội dung định nghĩa kiểu đã được kết hợp và tối ưu hóa trên toàn bộ dự án.`}),`
`,c.jsx(t.h3,{id:`getfulljscontent-string`,children:c.jsx(t.code,{children:`getFullJsContent(): string`})}),`
`,c.jsx(t.p,{children:`Trả về nội dung JavaScript kết hợp từ tất cả các tệp nguồn được lọc.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(t.p,{children:[`Thực thi toàn bộ quy trình sinh mã bao gồm kiểm tra bộ nhớ đệm, xử lý qua AI và lưu tệp `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(t.h3,{id:`makesave-this`,children:c.jsx(t.code,{children:`makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Tổng hợp các định nghĩa kiểu cuối cùng và lưu trực tiếp vào tệp `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)

await makeTypes.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};