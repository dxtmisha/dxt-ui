import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/1. Chuẩn bị dự án`}),`
`,c.jsx(t.h1,{id:`chuẩn-bị-dự-án`,children:`Chuẩn bị dự án`}),`
`,c.jsx(t.p,{children:`Trước khi bạn bắt đầu thiết kế các thành phần, bạn cần chuẩn bị môi trường làm việc và cấu hình các tệp tin dự án. Hệ thống yêu cầu các gói cốt lõi trong hệ sinh thái và các cài đặt trình biên dịch cụ thể.`}),`
`,c.jsx(t.h2,{id:`1-cài-đặt-các-thành-phần-phụ-thuộc`,children:`1. Cài đặt các thành phần phụ thuộc`}),`
`,c.jsxs(t.p,{children:[`Cài đặt đầy đủ các gói `,c.jsx(t.code,{children:`@dxtmisha`}),` cần thiết bằng cách sử dụng trình quản lý gói của bạn:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @dxtmisha/configuration @dxtmisha/constructor @dxtmisha/functional @dxtmisha/functional-basic @dxtmisha/media @dxtmisha/styles @dxtmisha/scripts @dxtmisha/test @dxtmisha/wiki
`})}),`
`,c.jsx(t.h2,{id:`2-cấu-hình-dự-án-designconfigjson`,children:`2. Cấu hình dự án (design.config.json)`}),`
`,c.jsxs(t.p,{children:[`Tạo một tệp `,c.jsx(t.code,{children:`design.config.json`}),` trong thư mục gốc của dự án. Tệp này xác định các tham số toàn cầu cho hệ thống thiết kế của bạn, như tên dự án và ngôn ngữ tài liệu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "project": "Ui",
  "name": "my-design",
  "wikiLanguage": "vi"
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.em,{children:[`Lưu ý: Bạn có thể sử dụng thuộc tính `,c.jsx(t.code,{children:`"extends"`}),` để kế thừa cấu hình từ các gói khác.`]})}),`
`,c.jsx(t.h2,{id:`3-cấu-hình-vite-viteconfigts`,children:`3. Cấu hình Vite (vite.config.ts)`}),`
`,c.jsxs(t.p,{children:[`Để xây dựng đúng cách, khuyến nghị sử dụng đối tượng `,c.jsx(t.code,{children:`viteComponents`}),` đã được định nghĩa sẵn từ gói `,c.jsx(t.code,{children:`@dxtmisha/configuration`}),`. Nó chứa tất cả các plugin và cài đặt cần thiết để làm việc với các thành phần và tài liệu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { viteComponents } from '@dxtmisha/configuration/viteComponents'

// https://vite.dev/config/
export default viteComponents
`})}),`
`,c.jsx(t.h2,{id:`4-cấu-hình-typescript-tsconfigappjson`,children:`4. Cấu hình TypeScript (tsconfig.app.json)`}),`
`,c.jsxs(t.p,{children:[`Thêm hỗ trợ loại tệp MDX vào cấu hình TypeScript của bạn. Để thực hiện việc này, hãy thêm `,c.jsx(t.code,{children:`@types/mdx`}),` vào mảng `,c.jsx(t.code,{children:`types`}),` trong phần `,c.jsx(t.code,{children:`compilerOptions`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "compilerOptions": {
    "types": [
      "@types/mdx"
    ]
  }
}
`})}),`
`,c.jsx(t.h2,{id:`5-thêm-các-lệnh-thực-thi-packagejson`,children:`5. Thêm các lệnh thực thi (package.json)`}),`
`,c.jsxs(t.p,{children:[`Thêm các mã lệnh sau vào tệp `,c.jsx(t.code,{children:`package.json`}),` của bạn để tự động hóa quá trình tạo mã, tài liệu và định kiểu:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "ui": "dxt-ui",
    "wiki-storm": "dxt-wiki-storm",
    "types": "npm run ui && npm run build && npm run wiki-storm && dxt-types",
    "screenshot": "dxt-screenshot",
    "prepublishOnly": "npm run ui && npm run build && npm run wiki-storm && dxt-types-save"
  }
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ui`}),`: Khởi chạy chu kỳ tạo thành phần giao diện người dùng (UI) chính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`wiki-storm`}),`: Tạo và cập nhật các tệp cho Wiki/Storybook.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`types`}),`: Chạy toàn bộ chu kỳ xây dựng và cập nhật các kiểu dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`screenshot`}),`: Khởi chạy kiểm thử hồi quy trực quan và tạo ảnh chụp màn hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`prepublishOnly`}),`: Thực hiện xây dựng hoàn chỉnh, tạo tài liệu và lưu ảnh chụp kiểu dữ liệu trước khi xuất bản gói.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};