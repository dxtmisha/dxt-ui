import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/PackageInit - Trình khởi tạo gói`}),`
`,c.jsx(n.h1,{id:`lớp-packageinit`,children:`Lớp PackageInit`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PackageInit`}),` chịu trách nhiệm khởi tạo cấu trúc gói mới trong hệ thống thiết kế. Nó xử lý việc quét danh mục và ủy quyền khởi tạo tệp riêng lẻ cho lớp `,c.jsx(n.code,{children:`PackageInitItem`}),`, đảm bảo thiết lập môi trường nhất quán dựa trên các mẫu và loại được cung cấp.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động triển khai cấu trúc`}),` — Tự động tạo hệ thống phân cấp thư mục cần thiết cho các gói mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo dựa trên mẫu`}),` — Hỗ trợ các loại gói và bộ mẫu khác nhau để thiết lập môi trường linh hoạt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý thư mục đệ quy`}),` — Xác định và xử lý các thư mục trống hoặc mới trong thư mục gốc của gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý vòng đời`}),` — Cung cấp một điểm nhập duy nhất để kích hoạt toàn bộ chuỗi khởi tạo.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`PackageInit(type, templates, dir)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Mã định danh loại gói (ví dụ: `,c.jsx(n.code,{children:`'functional'`}),`, `,c.jsx(n.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`templates?: string`}),` — Danh sách các mẫu tùy chọn cần áp dụng (cách nhau bởi dấu phẩy).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — Thư mục cơ sở nơi đặt các gói (mặc định là `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageInit } from '@dxtmisha/scripts'

// Khởi tạo cho gói 'functional' với các mẫu mặc định
const initializer = new PackageInit('functional', 'basic,test')
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Bắt đầu quá trình khởi tạo cho tất cả các thư mục được xác định trong đường dẫn mục tiêu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-khởi-tạo-chi-tiết`,children:`Quy trình khởi tạo chi tiết`}),`
`,c.jsxs(n.p,{children:[`Phương thức `,c.jsx(n.code,{children:`make()`}),` tuân theo một trình tự cụ thể để đảm bảo thiết lập gói sạch sẽ:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quét`}),`: Quét thư mục mục tiêu `,c.jsx(n.code,{children:`dir`}),` để xác định các thư mục con yêu cầu khởi tạo (thường là các thư mục trống).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ủy quyền`}),`: Đối với mỗi thư mục được xác định, nó tạo một thực thể của `,c.jsx(n.code,{children:`PackageInitItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi`}),`: Kích hoạt phương thức `,c.jsx(n.code,{children:`make()`}),` trên mỗi `,c.jsx(n.code,{children:`PackageInitItem`}),`, phương thức này xử lý việc tạo tệp thực tế và áp dụng mẫu.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xác-định-thư-mục-mục-tiêu`,children:`Xác định thư mục mục tiêu`}),`
`,c.jsxs(n.p,{children:[`Lớp sử dụng phương thức nội bộ `,c.jsx(n.code,{children:`getDirs()`}),` để tìm các thư mục "trống" (không chứa thư mục con), sau đó được coi là gốc cho các thành phần gói mới.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected getDirs(): string[] {
  return PropertiesFile.readDir(this.dir)
    .filter(
      path => PropertiesFile.readDir([this.dir, path]).length === 0
    )
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};