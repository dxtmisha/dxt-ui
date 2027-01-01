import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesImport - Bộ phân giải Token bên ngoài`}),`
`,c.jsx(t.h1,{id:`lớp-propertiesimport`,children:`Lớp PropertiesImport`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesImport`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesImport`}),` là một trình quản lý chuyên biệt để phân giải và tích hợp các tham chiếu tệp bên ngoài trong các cụm token thiết kế. Nó cho phép các nhà phát triển mô-đun hóa các định nghĩa thuộc tính trên nhiều tệp hoặc thư mục, cung cấp các cơ chế mạnh mẽ để liên kết sâu (deep-linking) vào các cấu trúc dữ liệu cụ thể và hợp nhất đệ quy các tập hợp token độc lập vào một cấu hình thống nhất duy nhất.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải mô-đun`}),` — Bao gồm các tệp `,c.jsx(t.code,{children:`.json`}),` bên ngoài hoặc toàn bộ thư mục vào cây thuộc tính một cách minh bạch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Liên kết sâu (Deep-linking)`}),` — Hỗ trợ các định danh phân đoạn (ví dụ: `,c.jsx(t.code,{children:`#path.to.node`}),`) để chỉ nhập các tập hợp con cụ thể của một tệp bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhập thư mục đệ quy`}),` — Tự động ánh xạ cấu trúc thư mục tới các không gian tên thuộc tính khi một thư mục được tham chiếu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải nhận biết ngữ cảnh`}),` — Theo dõi cấp độ thư mục hiện tại để phân giải chính xác các đường dẫn tệp tương đối trong quá trình duyệt sâu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất chuẩn hóa`}),` — Đảm bảo rằng dữ liệu đã nhập được truyền qua `,c.jsx(t.code,{children:`PropertiesStandard`}),` trước khi được hợp nhất vào cây cha.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`PropertiesImport(properties, root)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — danh sách thuộc tính ban đầu (cây token) cần xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`root: string[]`}),` — các phân đoạn đường dẫn cơ sở để phân giải các tham chiếu tệp tương đối.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Chuẩn bị dữ liệu thô và ngữ cảnh đường dẫn
const initialProperties = { 
  button: { type: 'file', value: 'components/button.json' } 
}
const rootPath = ['src', 'tokens']

// 2. Tạo thực thể importer
const importer = new PropertiesImport(initialProperties, rootPath)

// 3. Kích hoạt việc phân giải các tham chiếu bên ngoài
const resolvedData = importer.to()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(properties, root): PropertyList`}),` — phân giải và hợp nhất tất cả các tham chiếu tệp bên ngoài trong cụm thuộc tính.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`luồng-phân-giải-bên-ngoài-the-external-resolution-flow`,children:`Luồng phân giải bên ngoài (The External Resolution Flow)`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesImport`}),` quản lý một quy trình phân giải nhiều giai đoạn:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện`}),`: Khi duyệt cây, nó nhắm mục tiêu cụ thể vào các mục có `,c.jsx(t.code,{children:`value`}),` là một chuỗi và siêu dữ liệu loại khớp với `,c.jsx(t.code,{children:`PropertyType.file`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích cú pháp liên kết`}),`: Nó tách chuỗi tham chiếu (ví dụ: `,c.jsx(t.code,{children:`theme/colors.json#primary`}),`) thành `,c.jsx(t.code,{children:`path`}),` tệp vật lý và một phân đoạn `,c.jsx(t.code,{children:`link`}),` nội bộ tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi IO`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tệp đơn`}),`: Đọc tệp mục tiêu thông qua `,c.jsx(t.code,{children:`PropertiesCache`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thư mục`}),`: Ánh xạ tất cả các tệp `,c.jsx(t.code,{children:`.json`}),` trong thư mục tới các thuộc tính con được đặt tên theo tên tệp.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất sâu`}),`: Nếu có định danh phân đoạn (`,c.jsx(t.code,{children:`#`}),`), nó sẽ điều hướng qua đối tượng đã đọc để chỉ trả về đường dẫn phụ được yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa & Đệ quy`}),`: Dữ liệu được trích xuất được truyền cho `,c.jsx(t.code,{children:`PropertiesStandard`}),` để chuẩn hóa và sau đó được truyền đệ quy trở lại `,c.jsx(t.code,{children:`to()`}),` để phân giải bất kỳ lượt nhập `,c.jsx(t.em,{children:`lồng nhau`}),` nào bên trong tệp vừa được bao gồm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất`}),`: Dữ liệu cuối cùng được hợp nhất đệ quy vào cấu trúc cha bằng `,c.jsx(t.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};