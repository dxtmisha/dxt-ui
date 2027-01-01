import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/3. Tạo và quản lý thành phần`}),`
`,c.jsx(n.h1,{id:`tạo-và-quản-lý-thành-phần`,children:`Tạo và quản lý thành phần`}),`
`,c.jsxs(n.p,{children:[`Quy trình phát triển trong hệ thống `,c.jsx(n.strong,{children:`DXT UI`}),` được tự động hóa tối đa bằng các mã lệnh tạo mã. Ý tưởng cốt lõi là nhà phát triển mô tả siêu dữ liệu của thành phần, và hệ thống sẽ tự động tạo và cập nhật các tệp cần thiết (props, styles, templates).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
npm run ui [ComponentName]
`})}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`npm run ui`}),` là công cụ chính để làm việc với các thành phần. Nó tự động quét các thư mục, tìm các thư mục mới hoặc bị thay đổi và đồng bộ hóa tất cả các tệp liên quan (`,c.jsx(n.code,{children:`props.ts`}),`, `,c.jsx(n.code,{children:`styleToken.scss`}),`, `,c.jsx(n.code,{children:`.vue`}),`) dựa trên dữ liệu trong `,c.jsx(n.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Để tạo hoặc cập nhật một thành phần cụ thể, chỉ cần chạy lệnh sau khi thực hiện thay đổi đối với thư mục của nó.`}),`
`,c.jsx(n.li,{children:`Để xây dựng lại hoàn toàn thư viện và cập nhật tất cả các xuất bản (exports), hãy chạy lệnh mà không có tham số.`}),`
`]}),`
`,c.jsx(n.h2,{id:`tạo-một-thành-phần-mới`,children:`Tạo một thành phần mới`}),`
`,c.jsx(n.p,{children:`Để tạo một thành phần mới từ đầu, hãy làm theo các bước sau:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo thư mục`}),`: Trong thư mục `,c.jsx(n.code,{children:`src/components/Ui/`}),` (hoặc trong dự án của bạn), hãy tạo một thư mục mới với tên của thành phần (ví dụ: `,c.jsx(n.code,{children:`MyButton`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo thành phần`}),`: Thực thi lệnh `,c.jsx(n.code,{children:`ui`}),` (hoặc `,c.jsx(n.code,{children:`npm run ui`}),`). Mã lệnh sẽ tự động phát hiện thư mục mới và tạo các tệp cần thiết bên trong đó.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(n.p,{children:[`Hệ thống sẽ tạo tệp `,c.jsx(n.code,{children:`properties.json`}),` với cấu trúc cơ bản, cùng với tất cả các tệp hỗ trợ (props, styles, vue).`]}),`
`,c.jsxs(n.ol,{start:`3`,children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điền các thuộc tính`}),`: Chỉnh sửa tệp `,c.jsx(n.code,{children:`properties.json`}),` đã tạo bằng cách thêm các bộ sửa đổi và token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa các thay đổi`}),`: Chạy lại lệnh `,c.jsx(n.code,{children:`ui`}),` để cập nhật tất cả các tệp liên quan dựa trên các thay đổi của bạn.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsx(n.h3,{id:`kết-quả-tạo-mã`,children:`Kết quả tạo mã`}),`
`,c.jsx(n.p,{children:`Hệ thống sẽ tự động tạo các tệp sau dựa trên siêu dữ liệu của bạn và constructor đã chọn:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — các thuộc tính được định kiểu mở rộng từ constructor và xác định các giá trị mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleToken.scss`}),` — các SCSS token và mixin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignComponent.vue`}),` — thành phần Vue chính với logic khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),`, `,c.jsx(n.code,{children:`wiki.ts`}),`, `,c.jsx(n.code,{children:`stories.ts`}),` — các tệp xuất bản, tài liệu và câu chuyện (stories).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-phụ-thuộc-trong-vue`,children:`Cấu hình phụ thuộc trong Vue`}),`
`,c.jsxs(n.p,{children:[`Trong tệp `,c.jsx(n.code,{children:`.vue`}),` được tạo, khi khởi tạo lớp `,c.jsx(n.code,{children:`Design`}),` (ví dụ: `,c.jsx(n.code,{children:`BarsDesign`}),`), bạn có thể truyền một đối tượng `,c.jsx(n.code,{children:`components`}),`. Điều này cho phép bạn kết nối các thành phần con cần thiết để thành phần hiện tại hoạt động (ví dụ: các biểu tượng hoặc chỉ báo tiến trình).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Chỉ kết nối các thành phần thực sự được sử dụng. Nếu một thành phần phụ thuộc (ví dụ: `,c.jsx(n.code,{children:`ripple`}),`) không cần thiết trong việc triển khai của bạn, nó có thể được bỏ qua khỏi đối tượng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Để quản lý các thuộc tính của thành phần con, hãy sử dụng tham số `,c.jsx(n.code,{children:`compMod`}),`. Điều này cho phép bạn truyền các giá trị mặc định cho các pro của các phần tử bên trong (ví dụ: đặt kích thước hoặc kiểu nút bên trong một bảng điều khiển điều hướng).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const design = new BarsDesign('my.bars', props, {
  emits,
  classes: classesToken,
  components: {
    button: MyButton
  },
  compMod: {
    button: {
      text: true,
      size: 'xs',
      inverse: true
    }
  }
})
`})}),`
`,c.jsx(n.h3,{id:`làm-việc-với-props-và-các-giá-trị-mặc-định`,children:`Làm việc với Props và các giá trị mặc định`}),`
`,c.jsxs(n.p,{children:[`Tệp `,c.jsx(n.code,{children:`props.ts`}),` chứa một đối tượng `,c.jsx(n.code,{children:`defaults`}),` kết hợp các giá trị tiêu chuẩn từ constructor với các cài đặt cụ thể cho thành phần của bạn.`]}),`
`,c.jsxs(n.p,{children:[`Ví dụ trong tệp `,c.jsx(n.code,{children:`props.ts`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`export const defaults: object = {
  ...defaultsBars,
  iconBack: 'arrow_back',
  paddingByIndent: true
}
`})}),`
`,c.jsx(n.h2,{id:`cập-nhật-một-thành-phần`,children:`Cập nhật một thành phần`}),`
`,c.jsxs(n.p,{children:[`Nếu bạn cần thay đổi các thuộc tính của thành phần (thêm một bộ sửa đổi, thay đổi một token hoặc giá trị CSS), hãy tuân theo quy tắc `,c.jsx(n.strong,{children:`"Nguồn dữ liệu duy nhất" (Source of Truth)`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Chỉnh sửa tệp `,c.jsx(n.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Chạy lại lệnh:`,`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui MyButton
`})}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Mã lệnh sẽ tự động cập nhật `,c.jsx(n.code,{children:`props.ts`}),` (thêm các kiểu mới), `,c.jsx(n.code,{children:`styleToken.scss`}),` (cập nhật biến) và các bản mẫu trong khi vẫn duy trì tính toàn vẹn của kiến trúc.`]}),`
`,c.jsx(n.h2,{id:`xây-dựng-lại-toàn-bộ-thư-viện`,children:`Xây dựng lại toàn bộ thư viện`}),`
`,c.jsxs(n.p,{children:[`Khi làm việc đồng thời trên nhiều thành phần hoặc nếu bạn muốn cập nhật các xuất bản thư viện toàn cầu (media, plugin, type), hãy sử dụng lệnh `,c.jsx(n.code,{children:`ui`}),` mà không cần đối số:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};