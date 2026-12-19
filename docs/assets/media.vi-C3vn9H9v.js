import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/2. Token toàn cầu và Media`}),`
`,c.jsx(n.h1,{id:`token-toàn-cầu-và-media-srcmedia`,children:`Token toàn cầu và Media (src/media)`}),`
`,c.jsxs(n.p,{children:[`Thư mục `,c.jsx(n.code,{children:`src/media`}),` dùng để lưu trữ các design token toàn cầu và tài nguyên phương tiện (như biểu tượng) cho hệ thống thiết kế của bạn. Cấu trúc thư mục và danh sách token là linh hoạt và tùy biến cho từng dự án dựa trên yêu cầu thiết kế.`]}),`
`,c.jsx(n.h2,{id:`1-cấu-trúc-thư-mục`,children:`1. Cấu trúc thư mục`}),`
`,c.jsx(n.p,{children:`Ví dụ về cấu trúc cơ bản:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{children:`src/media/
├── icons/                   # Các biểu tượng SVG của dự án
│   └── *.svg
├── tokens/                  # Các tệp JSON chứa design token (màu sắc, lưới, khoảng cách, v.v.)
│   └── *.json
└── properties.json          # Tệp cấu hình chính cho toàn bộ token toàn cầu
`})}),`
`,c.jsx(n.h2,{id:`2-cấu-hình-token-propertiesjson`,children:`2. Cấu hình Token (properties.json)`}),`
`,c.jsxs(n.p,{children:[`Tệp `,c.jsx(n.code,{children:`src/media/properties.json`}),` liên kết các token của dự án lại với nhau, phân loại theo danh mục và điều khiển cách biên dịch chúng:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"file|<tên>": "duong_dan.json"`}),` — nhập tệp JSON token bên ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_type": "var"`}),` — xuất các token thành biến CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "root"`}),` — các biến hệ thống gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "class"`}),` — các nhóm kiểu dáng có thể tái sử dụng cho các thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "theme"`}),` — các token ghi đè chủ đề (ví dụ: chế độ tối).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`3-thêm-biểu-tượng-icons`,children:`3. Thêm biểu tượng (icons)`}),`
`,c.jsx(n.p,{children:`Để thêm biểu tượng mới:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Đặt các tệp `,c.jsx(n.code,{children:`.svg`}),` vào thư mục `,c.jsx(n.code,{children:`src/media/icons/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khởi chạy trình tạo mã:`,`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Tệp lệnh sẽ tự động tìm kiếm tất cả biểu tượng, tạo import bất đồng bộ và đăng ký qua `,c.jsx(n.code,{children:`Icons`}),`. Sau đó biểu tượng có thể được sử dụng theo tên tệp trong mọi thành phần:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<d1-button icon="my-icon">Nút bấm</d1-button>
`})}),`
`,c.jsx(n.h2,{id:`4-đồng-bộ-hóa`,children:`4. Đồng bộ hóa`}),`
`,c.jsx(n.p,{children:`Sau khi chỉnh sửa token hoặc thêm biểu tượng mới, hãy chạy:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(n.p,{children:[`Lệnh này sẽ biên dịch lại các mixin SCSS, cập nhật `,c.jsx(n.code,{children:`ui-properties.scss`}),`, kết nối biểu tượng và đồng bộ hóa các kiểu TypeScript.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};