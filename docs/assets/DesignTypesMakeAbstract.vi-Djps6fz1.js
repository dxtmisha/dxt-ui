import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMakeAbstract - Lớp tạo định nghĩa kiểu trừu tượng cho AI`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesmakeabstract`,children:`Lớp DesignTypesMakeAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp cơ sở trừu tượng `,c.jsx(t.code,{children:`DesignTypesMakeAbstract`}),` thiết lập giao diện và kiến trúc quy chuẩn cho việc xử lý các tệp khai báo TypeScript, theo dõi thay đổi qua mã băm MD5 và tạo tệp hướng dẫn kiểu được tối ưu hóa cho AI (`,c.jsx(t.code,{children:`ai-types.md`}),`).`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — thực thể `,c.jsx(t.code,{children:`DesignTypesAi`}),` để tối ưu hóa và cấu hình xử lý AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — đường dẫn thư mục đầu vào chứa các tệp khai báo. Mặc định lấy từ `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — đường dẫn thư mục đầu vào chứa các tệp JavaScript đã biên dịch. Mặc định lấy từ `,c.jsx(t.code,{children:`PropertiesConfig.getDistDir()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMakeAbstract } from '@dxtmisha/scripts'

class CustomTypesMake extends DesignTypesMakeAbstract {
  getFullContent(): string {
    return ''
  }

  getFullJsContent(): string {
    return ''
  }

  async make(): Promise<this> {
    return this
  }

  makeSave(): this {
    return this
  }
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`abstract-getfullcontent-string`,children:c.jsx(t.code,{children:`abstract getFullContent(): string`})}),`
`,c.jsx(t.p,{children:`Đọc các tệp khai báo đã xử lý, hợp nhất chúng thành một chuỗi duy nhất và làm sạch mã khuôn mẫu thừa.`}),`
`,c.jsx(t.h3,{id:`abstract-getfulljscontent-string`,children:c.jsx(t.code,{children:`abstract getFullJsContent(): string`})}),`
`,c.jsx(t.p,{children:`Truy xuất và hợp nhất nội dung của tất cả các tệp JavaScript đã được lọc.`}),`
`,c.jsx(t.h3,{id:`abstract-make-promisethis`,children:c.jsx(t.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Thực thi toàn bộ quy trình tạo định nghĩa kiểu, bao gồm kiểm tra bộ nhớ đệm MD5, xử lý AI và lưu kết quả.`}),`
`,c.jsx(t.h3,{id:`abstract-makesave-this`,children:c.jsx(t.code,{children:`abstract makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Tổng hợp nội dung kiểu dữ liệu hoàn chỉnh và lưu trực tiếp vào tệp `,c.jsx(t.code,{children:`ai-types.md`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};