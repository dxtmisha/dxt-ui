import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PackageInit - Trình khởi tạo gói`}),`
`,c.jsx(t.h1,{id:`lớp-packageinit`,children:`Lớp PackageInit`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PackageInit`}),` chịu trách nhiệm khởi tạo cấu trúc gói mới trong hệ thống thiết kế. Nó xử lý việc quét danh mục và ủy quyền khởi tạo tệp riêng lẻ cho lớp `,c.jsx(t.code,{children:`PackageInitItem`}),`, đảm bảo thiết lập môi trường nhất quán dựa trên các mẫu và loại được cung cấp.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động triển khai cấu trúc`}),` — Tự động tạo hệ thống phân cấp thư mục cần thiết cho các gói mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo dựa trên mẫu`}),` — Hỗ trợ các loại gói và bộ mẫu khác nhau để thiết lập môi trường linh hoạt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý thư mục đệ quy`}),` — Xác định và xử lý các thư mục trống hoặc mới trong thư mục gốc của gói.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý vòng đời`}),` — Cung cấp một điểm nhập duy nhất để kích hoạt toàn bộ chuỗi khởi tạo.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`PackageInit(type, templates, dir)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Mã định danh loại gói (ví dụ: `,c.jsx(t.code,{children:`'functional'`}),`, `,c.jsx(t.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`templates?: string`}),` — Danh sách các mẫu tùy chọn cần áp dụng (cách nhau bởi dấu phẩy).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — Thư mục cơ sở nơi đặt các gói (mặc định là `,c.jsx(t.code,{children:`UI_DIR_PACKAGES`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PackageInit } from '@dxtmisha/scripts'

// Khởi tạo cho gói 'functional' với các mẫu mặc định
const initializer = new PackageInit('functional', 'basic,test')
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Bắt đầu quá trình khởi tạo cho tất cả các thư mục được xác định trong đường dẫn mục tiêu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-khởi-tạo-chi-tiết`,children:`Quy trình khởi tạo chi tiết`}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`make()`}),` tuân theo một trình tự cụ thể để đảm bảo thiết lập gói sạch sẽ:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quét`}),`: Quét thư mục mục tiêu `,c.jsx(t.code,{children:`dir`}),` để xác định các thư mục con yêu cầu khởi tạo (thường là các thư mục trống).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ủy quyền`}),`: Đối với mỗi thư mục được xác định, nó tạo một thực thể của `,c.jsx(t.code,{children:`PackageInitItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi`}),`: Kích hoạt phương thức `,c.jsx(t.code,{children:`make()`}),` trên mỗi `,c.jsx(t.code,{children:`PackageInitItem`}),`, phương thức này xử lý việc tạo tệp thực tế và áp dụng mẫu.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xác-định-thư-mục-mục-tiêu`,children:`Xác định thư mục mục tiêu`}),`
`,c.jsxs(t.p,{children:[`Lớp sử dụng phương thức nội bộ `,c.jsx(t.code,{children:`getDirs()`}),` để tìm các thư mục "trống" (không chứa thư mục con), sau đó được coi là gốc cho các thành phần gói mới.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected getDirs(): string[] {
  return PropertiesFile.readDir(this.dir)
    .filter(
      path => PropertiesFile.readDir([this.dir, path]).length === 0
    )
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};