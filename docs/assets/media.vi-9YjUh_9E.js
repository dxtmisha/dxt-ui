import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/2. Token toàn cầu và Media`}),`
`,c.jsx(t.h1,{id:`token-toàn-cầu-và-media-srcmedia`,children:`Token toàn cầu và Media (src/media)`}),`
`,c.jsxs(t.p,{children:[`Thư mục `,c.jsx(t.code,{children:`src/media`}),` dùng để lưu trữ các design token toàn cầu và tài nguyên phương tiện (như biểu tượng) cho hệ thống thiết kế của bạn. Cấu trúc thư mục và danh sách token là linh hoạt và tùy biến cho từng dự án dựa trên yêu cầu thiết kế.`]}),`
`,c.jsx(t.h2,{id:`1-cấu-trúc-thư-mục`,children:`1. Cấu trúc thư mục`}),`
`,c.jsx(t.p,{children:`Ví dụ về cấu trúc cơ bản:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`src/media/
├── icons/                   # Các biểu tượng SVG của dự án
│   └── *.svg
├── tokens/                  # Các tệp JSON chứa design token (màu sắc, lưới, khoảng cách, v.v.)
│   └── *.json
└── properties.json          # Tệp cấu hình chính cho toàn bộ token toàn cầu
`})}),`
`,c.jsx(t.h2,{id:`2-cấu-hình-token-propertiesjson`,children:`2. Cấu hình Token (properties.json)`}),`
`,c.jsxs(t.p,{children:[`Tệp `,c.jsx(t.code,{children:`src/media/properties.json`}),` liên kết các token của dự án lại với nhau, phân loại theo danh mục và điều khiển cách biên dịch chúng:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "ref": {
    "value": {
      "file|ref": "tokens/ref.json"
    },
    "_type": "var",
    "_category": "root"
  },
  "sys": {
    "value": {
      "file|sys": "tokens/sys.json"
    },
    "_type": "var",
    "_category": "root"
  },
  "color": {
    "value": {
      "file|color": "tokens/color.json"
    },
    "_category": "class"
  },
  "dark": {
    "value": {
      "file|dark": "tokens/dark.json"
    },
    "_category": "theme"
  }
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"file|<tên>": "duong_dan.json"`}),` — nhập tệp JSON token bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_type": "var"`}),` — xuất các token thành biến CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "root"`}),` — các biến hệ thống gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "class"`}),` — các nhóm kiểu dáng có thể tái sử dụng cho các thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "theme"`}),` — các token ghi đè chủ đề (ví dụ: chế độ tối).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`3-thêm-biểu-tượng-icons`,children:`3. Thêm biểu tượng (icons)`}),`
`,c.jsx(t.p,{children:`Để thêm biểu tượng mới:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Đặt các tệp `,c.jsx(t.code,{children:`.svg`}),` vào thư mục `,c.jsx(t.code,{children:`src/media/icons/`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Khởi chạy trình tạo mã:`,`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Tệp lệnh sẽ tự động tìm kiếm tất cả biểu tượng, tạo import bất đồng bộ và đăng ký qua `,c.jsx(t.code,{children:`Icons`}),`. Sau đó biểu tượng có thể được sử dụng theo tên tệp trong mọi thành phần:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<d1-button icon="my-icon">Nút bấm</d1-button>
`})}),`
`,c.jsx(t.h2,{id:`4-đồng-bộ-hóa`,children:`4. Đồng bộ hóa`}),`
`,c.jsx(t.p,{children:`Sau khi chỉnh sửa token hoặc thêm biểu tượng mới, hãy chạy:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(t.p,{children:[`Lệnh này sẽ biên dịch lại các mixin SCSS, cập nhật `,c.jsx(t.code,{children:`ui-properties.scss`}),`, kết nối biểu tượng và đồng bộ hóa các kiểu TypeScript.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};