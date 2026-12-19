import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMakeAbstract - Lớp tạo định nghĩa kiểu trừu tượng cho AI`}),`
`,c.jsx(n.h1,{id:`lớp-designtypesmakeabstract`,children:`Lớp DesignTypesMakeAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp cơ sở trừu tượng `,c.jsx(n.code,{children:`DesignTypesMakeAbstract`}),` thiết lập giao diện và kiến trúc quy chuẩn cho việc xử lý các tệp khai báo TypeScript, theo dõi thay đổi qua mã băm MD5 và tạo tệp hướng dẫn kiểu được tối ưu hóa cho AI (`,c.jsx(n.code,{children:`ai-types.md`}),`).`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — thực thể `,c.jsx(n.code,{children:`DesignTypesAi`}),` để tối ưu hóa và cấu hình xử lý AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — đường dẫn thư mục đầu vào chứa các tệp khai báo. Mặc định lấy từ `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — đường dẫn thư mục đầu vào chứa các tệp JavaScript đã biên dịch. Mặc định lấy từ `,c.jsx(n.code,{children:`PropertiesConfig.getDistDir()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMakeAbstract } from '@dxtmisha/scripts'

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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`abstract-getfullcontent-string`,children:c.jsx(n.code,{children:`abstract getFullContent(): string`})}),`
`,c.jsx(n.p,{children:`Đọc các tệp khai báo đã xử lý, hợp nhất chúng thành một chuỗi duy nhất và làm sạch mã khuôn mẫu thừa.`}),`
`,c.jsx(n.h3,{id:`abstract-getfulljscontent-string`,children:c.jsx(n.code,{children:`abstract getFullJsContent(): string`})}),`
`,c.jsx(n.p,{children:`Truy xuất và hợp nhất nội dung của tất cả các tệp JavaScript đã được lọc.`}),`
`,c.jsx(n.h3,{id:`abstract-make-promisethis`,children:c.jsx(n.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Thực thi toàn bộ quy trình tạo định nghĩa kiểu, bao gồm kiểm tra bộ nhớ đệm MD5, xử lý AI và lưu kết quả.`}),`
`,c.jsx(n.h3,{id:`abstract-makesave-this`,children:c.jsx(n.code,{children:`abstract makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Tổng hợp nội dung kiểu dữ liệu hoàn chỉnh và lưu trực tiếp vào tệp `,c.jsx(n.code,{children:`ai-types.md`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};