import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/1. Chuẩn bị dự án`}),`
`,c.jsx(n.h1,{id:`chuẩn-bị-dự-án`,children:`Chuẩn bị dự án`}),`
`,c.jsx(n.p,{children:`Trước khi bạn bắt đầu thiết kế các thành phần, bạn cần chuẩn bị môi trường làm việc và cấu hình các tệp tin dự án. Hệ thống yêu cầu các gói cốt lõi trong hệ sinh thái và các cài đặt trình biên dịch cụ thể.`}),`
`,c.jsx(n.h2,{id:`1-cài-đặt-các-thành-phần-phụ-thuộc`,children:`1. Cài đặt các thành phần phụ thuộc`}),`
`,c.jsxs(n.p,{children:[`Cài đặt đầy đủ các gói `,c.jsx(n.code,{children:`@dxtmisha`}),` cần thiết bằng cách sử dụng trình quản lý gói của bạn:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/configuration @dxtmisha/constructor @dxtmisha/functional @dxtmisha/functional-basic @dxtmisha/media @dxtmisha/styles @dxtmisha/scripts @dxtmisha/test @dxtmisha/wiki
`})}),`
`,c.jsx(n.h2,{id:`2-cấu-hình-dự-án-designconfigjson`,children:`2. Cấu hình dự án (design.config.json)`}),`
`,c.jsxs(n.p,{children:[`Tạo một tệp `,c.jsx(n.code,{children:`design.config.json`}),` trong thư mục gốc của dự án. Tệp này xác định các tham số toàn cầu cho hệ thống thiết kế của bạn, như tên dự án và ngôn ngữ tài liệu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "project": "Ui",
  "name": "my-design",
  "wikiLanguage": "vi"
}
`})}),`
`,c.jsx(n.p,{children:c.jsxs(n.em,{children:[`Lưu ý: Bạn có thể sử dụng thuộc tính `,c.jsx(n.code,{children:`"extends"`}),` để kế thừa cấu hình từ các gói khác.`]})}),`
`,c.jsx(n.h2,{id:`3-cấu-hình-vite-viteconfigts`,children:`3. Cấu hình Vite (vite.config.ts)`}),`
`,c.jsxs(n.p,{children:[`Để xây dựng đúng cách, khuyến nghị sử dụng đối tượng `,c.jsx(n.code,{children:`viteComponents`}),` đã được định nghĩa sẵn từ gói `,c.jsx(n.code,{children:`@dxtmisha/configuration`}),`. Nó chứa tất cả các plugin và cài đặt cần thiết để làm việc với các thành phần và tài liệu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { viteComponents } from '@dxtmisha/configuration/viteComponents'

// https://vite.dev/config/
export default viteComponents
`})}),`
`,c.jsx(n.h2,{id:`4-cấu-hình-typescript-tsconfigappjson`,children:`4. Cấu hình TypeScript (tsconfig.app.json)`}),`
`,c.jsxs(n.p,{children:[`Thêm hỗ trợ loại tệp MDX vào cấu hình TypeScript của bạn. Để thực hiện việc này, hãy thêm `,c.jsx(n.code,{children:`@types/mdx`}),` vào mảng `,c.jsx(n.code,{children:`types`}),` trong phần `,c.jsx(n.code,{children:`compilerOptions`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "compilerOptions": {
    "types": [
      "@types/mdx"
    ]
  }
}
`})}),`
`,c.jsx(n.h2,{id:`5-thêm-các-lệnh-thực-thi-packagejson`,children:`5. Thêm các lệnh thực thi (package.json)`}),`
`,c.jsxs(n.p,{children:[`Thêm các mã lệnh sau vào tệp `,c.jsx(n.code,{children:`package.json`}),` của bạn để tự động hóa quá trình tạo mã, tài liệu và định kiểu:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "ui": "dxt-ui",
    "wiki-storm": "dxt-wiki-storm",
    "types": "npm run ui && npm run build && npm run wiki-storm && dxt-types",
    "screenshot": "dxt-screenshot",
    "prepublishOnly": "npm run ui && npm run build && npm run wiki-storm && dxt-types-save"
  }
}
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ui`}),`: Khởi chạy chu kỳ tạo thành phần giao diện người dùng (UI) chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`wiki-storm`}),`: Tạo và cập nhật các tệp cho Wiki/Storybook.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`types`}),`: Chạy toàn bộ chu kỳ xây dựng và cập nhật các kiểu dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`screenshot`}),`: Khởi chạy kiểm thử hồi quy trực quan và tạo ảnh chụp màn hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`prepublishOnly`}),`: Thực hiện xây dựng hoàn chỉnh, tạo tài liệu và lưu ảnh chụp kiểu dữ liệu trước khi xuất bản gói.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};