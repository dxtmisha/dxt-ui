import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToAbstract - Lớp chuyển đổi cơ sở`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestoabstract`,children:`Lớp PropertiesToAbstract`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` đóng vai trò là nền tảng cho tất cả các quy trình chuyển đổi thuộc tính (token) trong hệ thống. Nó xác định một vòng đời chuyển đổi chung, từ khởi tạo dữ liệu đến duy trì bộ nhớ đệm (cache).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêu chuẩn hóa vòng đời`}),` — đảm bảo thứ tự thực hiện nhất quán (`,c.jsx(t.code,{children:`init`}),` -> `,c.jsx(t.code,{children:`write`}),`) trên tất cả các lớp con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp PropertiesItems`}),` — cung cấp khả năng quản lý tập trung các mục thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý bộ nhớ đệm`}),` — tự động hóa quá trình ghi các kết quả trung gian vào một tệp được chỉ định.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Vì đây là một lớp trừu tượng (abstract class), nó không thể được khởi tạo trực tiếp. Nó được thiết kế để được kế thừa bởi các lớp chuyển đổi cụ thể (ví dụ: để tạo SCSS hoặc JSON).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ về triển khai lớp con:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`class MyPropertiesTransformer extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'my-cache-file.json'

  protected init(): void {
    // Logic khởi tạo và chuyển đổi
    console.log('Transforming data...')
  }
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsx(t.p,{children:`Thực hiện chu kỳ chuyển đổi đầy đủ. Phương thức này là điểm vào công khai (public entry point) và đảm bảo một trình tự hành động nghiêm ngặt: khởi tạo dữ liệu và sau đó là ghi dữ liệu.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new MyPropertiesTransformer(items);
transformer.to(); // Bắt đầu quy trình
`})}),`
`,c.jsxs(t.h3,{id:`init-trừu-tượng`,children:[c.jsx(t.code,{children:`init`}),` (trừu tượng)`]}),`
`,c.jsx(t.p,{children:`Một phương thức trừu tượng được bảo vệ (protected) phải được triển khai bởi các lớp con. Logic xử lý dữ liệu chính nên được tập trung trong phương thức này.`}),`
`,c.jsxs(t.h3,{id:`write-được-bảo-vệ`,children:[c.jsx(t.code,{children:`write`}),` (được bảo vệ)`]}),`
`,c.jsxs(t.p,{children:[`Ghi trạng thái hiện tại của các mục thuộc tính (`,c.jsx(t.code,{children:`PropertiesItems`}),`) vào một tệp được xác định bởi đường dẫn `,c.jsx(t.code,{children:`FILE_CACHE`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`các-thuộc-tính`,children:`Các thuộc tính`}),`
`,c.jsxs(t.h3,{id:`file_cache-trừu-tượng`,children:[c.jsx(t.code,{children:`FILE_CACHE`}),` (trừu tượng)`]}),`
`,c.jsx(t.p,{children:`Một thuộc tính trừu tượng xác định đường dẫn tệp nơi lưu kết quả chuyển đổi. Nó phải được ghi đè (overridden) trong mọi lớp con cụ thể.`}),`
`,c.jsx(t.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(t.h3,{id:`tạo-một-bộ-chuyển-đổi-tùy-chỉnh-custom-transformer`,children:`Tạo một bộ chuyển đổi tùy chỉnh (Custom Transformer)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`export class PropertiesToCustom extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'custom-tokens.json'

  protected init(): void {
    // Ví dụ về sửa đổi dữ liệu trước khi ghi
    forEach(this.items, (item) => {
      item.myData = 'processed'
    })
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};