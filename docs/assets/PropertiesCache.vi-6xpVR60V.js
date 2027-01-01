import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesCache - Bộ điều phối bộ nhớ đệm vĩnh viễn`}),`
`,c.jsx(t.h1,{id:`lớp-propertiescache`,children:`Lớp PropertiesCache`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesCache`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesCache`}),` là một tiện ích tĩnh hiệu suất cao được thiết kế để quản lý việc lưu trữ bộ nhớ đệm (caching) dựa trên tệp vĩnh viễn cho bộ công cụ hệ thống thiết kế. Nó đảm bảo rằng các biến đổi token phức tạp chỉ được thực hiện khi cần thiết, giúp giảm đáng kể thời gian xây dựng cho các dự án quy mô lớn bằng cách theo dõi các phụ thuộc tệp và duy trì một cấu trúc phân cấp bộ nhớ đệm chặt chẽ.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theo dõi phụ thuộc`}),` — Tự động giám sát các thay đổi của tệp nguồn và vô hiệu hóa bộ nhớ đệm nếu bất kỳ phụ thuộc nào bị sửa đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ phân cấp`}),` — Tổ chức dữ liệu đã lưu vào thư mục ẩn `,c.jsx(t.code,{children:`.cache`}),` với các thư mục con chuyên biệt cho các bước xử lý khác nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xây dựng tăng dần`}),` — Cho phép tính toán lại một phần bằng cách lưu trữ kết quả biến đổi trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính toàn vẹn hệ thống`}),` — Duy trì sổ đăng ký `,c.jsx(t.code,{children:`system.json`}),` để theo dõi dấu thời gian của bộ nhớ đệm và siêu dữ liệu tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ Generic`}),` — Cung cấp hỗ trợ TypeScript đầy đủ để truy xuất các cấu trúc dữ liệu đã lưu một cách an toàn về kiểu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Là một lớp tĩnh, `,c.jsx(t.code,{children:`PropertiesCache`}),` không yêu cầu khởi tạo instance. Các phương thức của nó được truy cập trực tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Truy xuất dữ liệu với quản lý bộ nhớ đệm tự động
const data = PropertiesCache.get(
  ['tokens', 'color'], 
  'palette-cache', 
  () => transformPaletteLogic()
)

// Xóa tất cả dữ liệu đã lưu
PropertiesCache.clear()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-thao-tác-bộ-nhớ-đệm`,children:`Các thao tác bộ nhớ đệm`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(path, name, callback, extension): T`}),` — Truy xuất dữ liệu từ bộ nhớ đệm hoặc tạo lại dữ liệu đó thông qua hàm callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read<R>(path): R | undefined`}),` — Đọc một tệp và đăng ký nó như một phụ thuộc của bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write<T>(name, value): void`}),` — Lưu kết quả xử lý trung gian vào bộ nhớ đệm tạm thời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): void`}),` — Xóa đệ quy toàn bộ thư mục bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`luồng-đồng-bộ-hóa-bộ-nhớ-đệm-the-cache-synchronization-flow`,children:`Luồng đồng bộ hóa bộ nhớ đệm (The Cache Synchronization Flow)`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesCache`}),` hoạt động thông qua một vòng đời nội bộ tinh vi để đảm bảo tính nhất quán của dữ liệu:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Yêu cầu (`,c.jsx(t.code,{children:`get`}),`)`]}),`: Khi dữ liệu được yêu cầu, lớp trước tiên sẽ kiểm tra sự tồn tại của tệp bộ nhớ đệm vật lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực hệ thống`}),`: Nó tham khảo sổ đăng ký `,c.jsx(t.code,{children:`system`}),` nội bộ để so sánh dấu thời gian tạo của bộ nhớ đệm với thời gian sửa đổi của tất cả các tệp phụ thuộc đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo lại`}),`: Nếu tệp bị thiếu hoặc lỗi thời:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nó đẩy `,c.jsx(t.code,{children:`name`}),` bộ nhớ đệm hiện tại vào một ngăn xếp `,c.jsx(t.code,{children:`listenerName`}),` nội bộ.`]}),`
`,c.jsxs(t.li,{children:[`Bất kỳ lần đọc tệp tiếp theo nào thông qua `,c.jsx(t.code,{children:`PropertiesCache.read()`}),` trong khi thực thi callback sẽ tự động được ghi lại như một phụ thuộc cho mục bộ nhớ đệm cụ thể này.`]}),`
`,c.jsx(t.li,{children:`Kết quả callback được ghi vào đĩa.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoàn tất`}),`: Sau khi callback hoàn tất, nó cập nhật `,c.jsx(t.code,{children:`system.json`}),` với dấu thời gian và danh sách phụ thuộc mới, đảm bảo yêu cầu tiếp theo vẫn hợp lệ trừ khi tệp nguồn thay đổi.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};